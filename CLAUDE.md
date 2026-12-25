# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

Package manager is npm (`package-lock.json`). Run `npm install` first.

- `npm run dev` — dev server on http://localhost:3000
- `npm run build` — production build; requires `DATABASE_URL` (`src/lib/env.ts` throws at import time without it) and a reachable, migrated and seeded database
- `npm run start` — serve the production build
- `npm run lint` — ESLint (flat config in `eslint.config.mjs`, Next core-web-vitals + TypeScript rules)
- `npm run typecheck` — `next typegen && tsc --noEmit`
- `npm run db:generate` — generate SQL migrations from `src/db/schema.ts` into `drizzle/`
- `npm run db:migrate` — apply migrations to `DATABASE_URL`
- `npm run db:seed` — add the starting catalog to `DATABASE_URL`; existing rows are left alone
- `npm run db:studio` — Drizzle Studio

There is no test framework or test script yet, so there is no way to run a single test.

Environment: copy `.env.example` to `.env.local` and set `DATABASE_URL` (Neon). `BETTER_AUTH_SECRET` and `BETTER_AUTH_URL` are optional: until both are set, `auth` is null and `/api/auth/*` returns 503. A secret that is set must come from `openssl rand -hex 32`; anything else stops the app. `drizzle.config.ts` loads `.env.local` and `.env`.

## Architecture

Next.js 16 App Router with Cache Components enabled (`next.config.ts`: `cacheComponents`, `partialPrefetching`). The Next docs bundled in `node_modules/next/dist/docs/` are the reference for APIs here, not older training data.

Data and auth flow:

- **Database** — `src/db/index.ts` creates one Drizzle client over Neon's HTTP driver (`drizzle-orm/neon-http`), passing `src/db/schema.ts` as the schema.
- **Auth server** — `src/lib/auth.ts` builds `betterAuth` with the Drizzle adapter (`provider: "pg"`) on that same `db` and schema. No sign-in methods are enabled yet.
- **Auth HTTP surface** — `src/app/api/auth/[...all]/route.ts` mounts Better Auth's handler at `/api/auth/*`. Any new auth endpoints or providers go through `src/lib/auth.ts`.
- **Auth client** — `src/lib/auth-client.ts` exports a React `authClient` from `better-auth/react` for client components.
- **Env** — `src/lib/env.ts` is the single place that reads `process.env` for the server. Add new variables there, using `required` only for ones the whole app needs.

Coupling to know about:

- Better Auth's tables (`user`, `session`, `account`, `verification`) must exist in `src/db/schema.ts` before `/api/auth/*` works. Until then the endpoints return 500 with a `SCHEMA_MISMATCH` error. Generate them with `npx auth generate` (per the error's suggestion), then run `npm run db:generate` and `npm run db:migrate`.
- The Neon HTTP driver does not support interactive transactions. Use the WebSocket driver if a feature needs them.

## Database conventions

- Money is whole US cents everywhere, including `Product.price`. Convert only for display, with `formatPrice`.
- Stock is one count per product. `sizes` is descriptive only; per-size stock would need variants, which are deliberately left out for now.
- Sold-out products stay listed.
- Storefront reads go through the cached functions in `src/db/queries.ts`, not `db` directly. Database edits therefore take a minute or more to show.
- `src/db/seed-data.ts` is only for seeding, and its stock quantities are made up. Never import it in the storefront.
- Change the schema through `db:generate`, review the SQL, then `db:migrate`. Commit `drizzle/`.
