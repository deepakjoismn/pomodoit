# Pomodoit

Backend API for Pomodoit — a task management service built with Node.js, Express, TypeScript, Prisma, and PostgreSQL.

## Prerequisites

- Node.js 20+
- PostgreSQL

## Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Configure environment variables in `.env`:

   ```env
   PORT=3002
   DATABASE_URL="postgresql://user:password@localhost:5432/pomodoit"
   API_KEY=your-api-key
   ```

3. Run database migrations:

   ```bash
   npx prisma migrate deploy
   ```

4. Generate the Prisma client (also runs automatically on `npm install`):

   ```bash
   npx prisma generate
   ```

## Scripts

| Script        | Description                          |
|---------------|--------------------------------------|
| `npm run dev` | Start dev server with hot reload     |
| `npm run build` | Compile TypeScript to `dist/`      |
| `npm start`   | Run compiled production server       |
| `npm run typecheck` | Type-check without emitting      |
| `npm run lint` | Run ESLint                          |
| `npm run format` | Format code with Prettier         |

## API Endpoints

| Method   | Path           | Description        |
|----------|----------------|--------------------|
| `GET`    | `/tasks`       | List all tasks     |
| `POST`   | `/tasks`       | Create a task      |
| `PUT`    | `/tasks/:id`   | Update a task      |
| `DELETE` | `/tasks/:id`   | Delete a task      |

### Request / response examples

**Create task**

```json
POST /tasks
{ "desc": "Write tests", "completed": false }
```

**Update task**

```json
PUT /tasks/:id
{ "desc": "Write unit tests", "completed": true }
```

**Error response**

```json
{
  "error": {
    "code": "NOT_FOUND",
    "message": "Task not found."
  }
}
```

## Project structure

```
src/
├── config/         Environment configuration
├── controllers/    HTTP request handlers
├── services/       Business logic
├── repositories/   Database access (Prisma)
├── routes/         Express routers
├── middleware/     Error handling and async wrappers
├── models/         Domain TypeScript interfaces
├── lib/            Shared libraries (Prisma client)
├── utils/          Helpers
└── server.ts       Application entry point
```
