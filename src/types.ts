import * as admin from "firebase-admin";

export enum TaskStatus {
    TODO = "todo",
    IN_PROGRESS = "in-progress",
    DONE = "done"
}

export interface TaskData {
    taskId?: string;
    title: string;
    description: string;
    status: TaskStatus;
    userId: string;
    createdAt: admin.firestore.FieldValue | admin.firestore.Timestamp;
}
