# NestJS Enterprise Template

## Features
- NestJS + TypeScript
- Prisma + PostgreSQL
- Redis
- JWT Auth
- RBAC DB Design
- Swagger Docs
- Docker Compose

## Run with Docker
```bash
docker compose up -d --build
```

## Local Dev
```bash
docker compose up -d postgres redis
npm install
npx prisma generate
npx prisma migrate dev
npm run seed
npm run start:dev
```

Swagger:
http://localhost:3000/docs

Login:
POST /auth/login
{
  "username": "admin",
  "password": "admin123"
}
