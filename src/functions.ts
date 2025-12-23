import { onCall, HttpsError } from "firebase-functions/v2/https";
import * as admin from "firebase-admin";
import { TaskData, TaskStatus } from "./types";

if (admin.apps.length === 0) {
  admin.initializeApp();
}

const db = admin.firestore();

export const createTask = onCall(async (request) => {
  if (!request.auth) {
    throw new HttpsError("unauthenticated",
      "User must be logged in.");
  }
  const { title, description } = request.data;

  const newTask: TaskData = {
    title,
    description,
    status: TaskStatus.TODO,
    userId: request.auth.uid,
    createdAt: admin.firestore.FieldValue.serverTimestamp(),
  };
  try {
    const docRef = await db.collection("tasks").add(newTask);
    return { taskId: docRef.id, ...newTask };
  } catch (error: any) {
    throw new HttpsError("internal", error.message);
  }
});


export const getUserTasks = onCall(async (request) => {
  if (!request.auth) {
    throw new HttpsError("unauthenticated",
      "Auth required.");
  }

  const snapshot = await db.collection("tasks")
    .where("userId", "==", request.auth.uid)
    .orderBy("createdAt", "desc")
    .get();
  try {
    return snapshot.docs.map((doc) => ({
      taskId: doc.id,
      ...doc.data(),
    })) as TaskData[];

  } catch (error: any) {
    throw new HttpsError("internal", error.message);
  }
});

export const changeTaskStatus = onCall(async (request) => {
  if (!request.auth) {
    throw new HttpsError("unauthenticated",
      "Auth required.");
  }

  const { taskId, status } = request.data as {
    taskId: string;
    status: TaskStatus
  };
  const taskRef = db.collection("tasks").doc(taskId);
  const taskDoc = await taskRef.get();

  if (!taskDoc.exists || taskDoc.data()?.userId !== request.auth.uid) {
    throw new HttpsError("permission-denied",
      "You do not own this task.");
  }
  try {
    await taskRef.update({ status });
    return { success: true };
  } catch (error: any) {
    throw new HttpsError("internal", error.message);
  }
});
