# Atelier Store

Next.js (App Router), TypeScript, Tailwind CSS, Better Auth, Drizzle ORM and Neon Postgres.

## Setup

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev
```

## Scripts

| Script | Purpose |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Production build (needs the environment variables) |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Run TypeScript |
| `npm run db:generate` | Generate migrations from the schema |
| `npm run db:migrate` | Apply migrations |
| `npm run db:studio` | Open Drizzle Studio |

## Structure

```
src/app/                      Routes and layout
src/app/api/auth/[...all]/    Better Auth handler
src/db/                       Drizzle client and schema
src/lib/                      Env, auth server and auth client
drizzle.config.ts             Drizzle Kit config
```
