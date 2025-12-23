Links

Projeto FlutterFlow: https://app.flutterflow.io/project/personal-tasks-cqfhdt

Deployment Web: https://personal-tasks-cqfhdt.flutterflow.app/

Repositório: https://github.com/vgobbi8/personal-tasks-cloud-functions

Resumo da Arquitetura
Aplicação Serverless com FlutterFlow no front-end e Firebase Cloud Functions v2 no backend. 
A lógica de negócio é centralizada no servidor para validação de dados garantir a integridade de acesso dos documentos.

Como Rodar / Testar
Firebase: Vincular o projeto no FlutterFlow, gerar os arquivos de configuração.

Functions: Fazer o deploy das CloudFunctions via FlutterFlow.

Índices: Certifique-se de que o índice composto para tasks (campos userId e createdAt) esteja ativo no Firestore.
Isso pois ele usa o filtro pelo userId + ordenação por data. Tem que rodar primeiro e aguardar a criação dos índices ou criar manual.

Ao logar, criar a conta, não é obrigatório verificar o email, mas ele envia e fica marcando para verificar
Você pode adicionar novas tarefas
Alterar seu status
E ao final deletar

Próximos Passos
Melhoria de layout, como navegação mais intuitiva, animações, cores
Melhor tratamento de mensagens de erro
Melhorar a navegação, adicionar gerenciamento de perfil do usuário
Adicionar novas funcionalidades como prazos, horarios e notificações
Login com redes sociais (Google, Apple, Facebook, etc)
Melhoria nas regras do Firestore para permitir apenas que o Cloud Functions crie e edite tarefas.
Integração com meio de pagamento para subscriptions premium


