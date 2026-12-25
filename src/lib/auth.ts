import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";

import { db } from "@/db";
import * as schema from "@/db/schema";
import { env } from "@/lib/env";

// No sign-in methods are enabled yet, and the auth tables still need to be
// added to src/db/schema.ts.
function createAuth(baseURL: string, secret: string) {
  return betterAuth({
    baseURL,
    secret,
    database: drizzleAdapter(db, { provider: "pg", schema }),
  });
}

/** Null until BETTER_AUTH_SECRET and BETTER_AUTH_URL are both set. */
export const auth =
  env.BETTER_AUTH_SECRET && env.BETTER_AUTH_URL
    ? createAuth(env.BETTER_AUTH_URL, env.BETTER_AUTH_SECRET)
    : null;
