# Project Manager API

API REST desenvolvida em **NestJS** com **MongoDB** e **Docker** para gerenciamento de usuários e tarefas em um quadro Kanban (`To Do`, `In Progress`, `Done`).

## Tecnologias

- Node.js
- NestJS
- MongoDB (Mongoose)
- Docker e Docker Compose
- `class-validator` / `class-transformer`

## Como executar

Suba os containers da API e do MongoDB com:

```bash
docker compose up --build -d
```

A API ficará disponível em `http://localhost:3000`.

Para parar os containers:

```bash
docker compose down
```

---

## Endpoints

### Usuários (`/users`)

#### Criar usuário — `POST /users`
```json
{
  "firstName": "John",
  "lastName": "Doe",
  "username": "johnDoe",
  "email": "john.doe@example.com",
  "avatar": "https://example.com/avatar.png",
  "title": "Project Manager",
  "social": {
    "twitter": "TheJohnDoe",
    "instagram": "TheJohnDoe",
    "linkedin": "TheJohnDoe"
  },
  "communication": {
    "newTasks": true,
    "newTeamMembers": false,
    "weeklyReports": false
  }
}
```

#### Listar usuários — `GET /users`
Retorna todos os usuários cadastrados.

#### Consultar usuário — `GET /users/:id`
Retorna os dados de um usuário específico pelo ID.

#### Atualizar usuário — `PATCH /users/:id`
```json
{
  "title": "Tech Lead"
}
```

---

### Tarefas (`/tasks`)

#### Criar tarefa — `POST /tasks`
```json
{
  "title": "Configurar API",
  "description": "Criar endpoints de usuários e tarefas",
  "status": "To Do",
  "priority": "High",
  "progress": 0,
  "createdBy": "<USER_ID>",
  "participants": ["<USER_ID>"],
  "startDate": "2026-12-22T10:00:00.000Z",
  "endDate": "2026-12-30T18:00:00.000Z"
}
```

#### Listar tarefas — `GET /tasks`
Retorna todas as tarefas cadastradas com `createdBy` e `participants` populados.

#### Consultar tarefa — `GET /tasks/:id`
Retorna os dados de uma tarefa específica pelo ID.

#### Atualizar tarefa — `PATCH /tasks/:id`
```json
{
  "title": "Configurar API REST",
  "priority": "Mid"
}
```

#### Alterar status (coluna Kanban) — `PATCH /tasks/:id/status`
Valores aceitos: `"To Do"`, `"In Progress"`, `"Done"`.
```json
{
  "status": "In Progress"
}
```

#### Atualizar progresso (%) — `PATCH /tasks/:id/progress`
Valores aceitos: inteiro de `0` a `100`.
```json
{
  "progress": 50
}
```

#### Associar participantes — `PATCH /tasks/:id/participants`
```json
{
  "participants": ["<USER_ID_1>", "<USER_ID_2>"]
}
```

#### Remover tarefa — `DELETE /tasks/:id`
Remove a tarefa pelo ID.

