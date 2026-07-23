# Portfolio Backend

Production-ready Clean Architecture API for the developer portfolio.

## Stack

Node.js · Express · TypeScript · MongoDB · Redis · JWT · Cloudinary · Nodemailer · Docker · Swagger · Winston · Zod · Jest

## Architecture

```
src/
├── config/          # env, db, redis, mail, cloudinary, logger
├── constants/       # roles, cache keys, HTTP codes
├── controllers/     # HTTP adapters
├── docs/            # Swagger
├── interfaces/      # domain contracts
├── jobs/            # background aggregation
├── middlewares/     # auth, validation, rate limit, upload, errors
├── models/          # Mongoose schemas
├── repositories/    # data access
├── routes/          # public + admin routers
├── services/        # business logic
├── types/
├── utils/
├── validators/      # Zod schemas
├── app.ts
└── server.ts
```

## Quick start

```bash
cp .env.example .env
# start Mongo + Redis (or use docker compose)
npm install
npm run dev
```

- API: http://localhost:3001/api/v1
- Swagger: http://localhost:3001/api/docs
- Default admin: `ADMIN_EMAIL` / `ADMIN_PASSWORD` from `.env`

```bash
npm run seed          # sample content
npm test              # Jest + Supertest
npm run docker:up     # API + Mongo + Redis
```

## Database collections

| Collection | Purpose |
|---|---|
| users | Admin accounts, refresh tokens, password reset |
| projects | Portfolio projects (CRUD, featured, order, search) |
| experiences | Work history |
| skills | Skill categories + percentages |
| achievements | Animated counters |
| blogs | Markdown posts, SEO, draft/publish |
| messages | Contact form inbox |
| analyticevents | Raw page-view events |
| dailystats | Aggregated daily analytics |
| resumes | Versioned resume uploads + download counts |
| media | Cloudinary assets |

## API map

### Auth (`/api/v1/auth`)
| Method | Path | Access |
|---|---|---|
| POST | `/login` | Public |
| POST | `/refresh` | Public |
| POST | `/logout` | Auth |
| POST | `/forgot-password` | Public |
| POST | `/reset-password` | Public |
| GET | `/me` | Auth |

### Public
| Method | Path |
|---|---|
| GET | `/health` |
| GET | `/projects` |
| GET | `/projects/:id` |
| GET | `/projects/slug/:slug` |
| GET | `/experiences` |
| GET | `/skills` |
| GET | `/achievements` |
| GET | `/blogs` |
| GET | `/blogs/slug/:slug` |
| POST | `/contact` |
| POST | `/analytics/track` |
| GET | `/resume` |
| POST | `/resume/download` |

### Admin (`/api/v1/admin` — Bearer JWT)
| Method | Path |
|---|---|
| GET | `/dashboard` |
| GET | `/analytics` |
| CRUD | `/projects` `/experiences` `/skills` `/achievements` `/blogs` |
| GET/PATCH/DELETE | `/messages` |
| GET/POST/DELETE | `/resumes` `/media` |

## Security

- Helmet, CORS, compression, request IDs
- Zod validation on all mutating routes
- Mongo operator sanitization
- Global + auth + contact rate limiters
- bcrypt password hashing (12 rounds)
- Access + refresh JWT rotation
- Role-based access (`admin`, `editor`)
- Contact honeypot + keyword spam filter

## Performance

- Redis caching for public lists
- Mongo indexes + text search
- Aggregation pipelines for analytics
- Pagination everywhere lists are returned
- Response compression

## Environment

See `.env.example` for all variables (JWT secrets, Mongo, Redis, Cloudinary, SMTP).
