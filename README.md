# Lotus Packers & Movers — Full-Stack Monorepo

Separated frontend and backend architecture for **Lotus Packers & Movers**.

## Directory Structure

- `frontend/` — Next.js 16 (App Router, React 19, TypeScript, Tailwind CSS) public website & admin UI
- `backend/` — Node.js + Express + TypeScript REST API, Prisma (SQLite for local dev/test), and Supabase PostgreSQL integration

## Quick Commands

```bash
# Frontend
npm run dev:frontend
npm run build:frontend
npm run lint:frontend

# Backend (available once Phase 3 configures Express)
npm run dev:backend
npm run build:backend
npm run test:backend
```

## Security Notes

- Never place `SUPABASE_SECRET_KEY` or SQLite database files inside `frontend/`.
- Keep `frontend/.env.local` and `backend/.env` untracked (ignored by `.gitignore`).
