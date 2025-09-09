Mini Task Tracker

Простое SPA-приложение для управления задачами.

- Backend: Node.js + Express (`backend/`)
- Frontend: Angular + PrimeNG (`client/`)

Установка
```bash
# Backend
cd backend
npm install

# Frontend
cd ../client
npm install
```

Примечания
Устанавливайте зависимости отдельно в `backend/` и `client/`.
- Хранилище задач — в памяти процесса (in-memory). Данные сбрасываются при перезапуске сервера.

Запуск
В двух терминалах:
```bash
# Терминал 1 — Backend
cd backend
npm run dev   # http://localhost:3000

# Терминал 2 — Frontend
cd client
npm start     # http://localhost:4200
```
Frontend обращается к backend через proxy на `/api` → `http://localhost:3000`.

API
Базовый URL: `http://localhost:3000/api`

- GET `/tasks`
  - Ответ: `Task[]`
- POST `/tasks`
  - Тело: `{ "title": string, "completed": boolean }`
  - Ответ: `Task`
- PATCH `/tasks/:id`
  - Тело: частичное `{ "title"?: string, "completed"?: boolean }`
  - Ответ: `Task`
- DELETE `/tasks/:id`
  - Ответ: 204 No Content

Модель `Task`
```json
{
  "id": "string",
  "title": "string",
  "completed": false
}
```

Структура
```
backend/
  src/server.js
  package.json
client/
  src/
    app/
      app.component.*
      task.service.ts
    styles.scss
  angular.json
  package.json
```

