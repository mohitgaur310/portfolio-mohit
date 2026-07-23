# Mohit Gaur — Portfolio

Interactive developer portfolio with a React frontend and a production Clean Architecture backend.

## Structure

```
portfolio-mohit/
├── frontend/   # React + TypeScript + Tailwind + Framer Motion + R3F + Lenis
├── backend/    # Express + MongoDB + Redis + JWT + Swagger + Docker
└── .github/workflows/backend-ci.yml
```

## Frontend

```bash
cd frontend
npm install
npm run dev
```

http://localhost:5173

## Backend

```bash
cd backend
cp .env.example .env
npm install
# MongoDB + Redis required (or: npm run docker:up)
npm run dev
npm run seed
```

- API: http://localhost:3001/api/v1
- Swagger: http://localhost:3001/api/docs
- Admin defaults: see `backend/.env` (`ADMIN_EMAIL` / `ADMIN_PASSWORD`)

Full backend docs: [backend/README.md](backend/README.md)

## Tests

```bash
cd backend && npm test
```
# portfolio-mohit
