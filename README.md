# Todo App

A full-stack todo application built with NestJS, React, and PostgreSQL.

## Tech Stack

- **Backend:** NestJS 10, Prisma 6, PostgreSQL 16
- **Frontend:** React 19, TypeScript, Vite 7
- **Infrastructure:** Docker, Docker Compose, Nginx

## Project Structure

```
todo-app/
├── api/          # NestJS backend
│   ├── src/
│   │   ├── health/    # Health check endpoint
│   │   ├── todos/     # Todos CRUD module
│   │   └── prisma/    # Database service
│   └── prisma/        # Schema & migrations
├── web/          # React frontend
│   └── src/
└── docker-compose.yml
```

## Getting Started

### With Docker (recommended)

```bash
docker compose up --build
```

This starts all three services:

| Service | URL |
|---------|-----|
| Web | http://localhost:8080 |
| API | http://localhost:3000 |
| PostgreSQL | localhost:5432 |

### Local Development

**Prerequisites:** Node.js 24+, PostgreSQL

**API:**

```bash
cd api
npm install
npx prisma migrate dev
npm run start:dev
```

The API runs at http://localhost:3000.

**Web:**

```bash
cd web
npm install
npm run dev
```

The frontend runs at http://localhost:5173.

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /health | Health check |
| GET | /todos | List all todos |
| GET | /todos/:id | Get a todo |
| POST | /todos | Create a todo |
| PATCH | /todos/:id | Update a todo |
| DELETE | /todos/:id | Delete a todo |

## Database Schema

```prisma
model Todo {
  id        Int      @id @default(autoincrement())
  title     String
  completed Boolean  @default(false)
  createdAt DateTime @default(now())
}
```

## Scripts

**API:**

```bash
npm run start:dev    # Dev server with hot reload
npm run build        # Compile TypeScript
npm run start:prod   # Production server
npm test             # Run tests
npm run test:cov     # Test coverage
npm run lint         # Lint & fix
```

**Web:**

```bash
npm run dev          # Vite dev server
npm run build        # Production build
npm run preview      # Preview production build
npm run lint         # Lint
```
