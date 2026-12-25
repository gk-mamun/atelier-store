function required(name: string, value: string | undefined): string {
  if (!value) {
    throw new Error(
      `Missing environment variable ${name}. Copy .env.example to .env.local and set it.`,
    );
  }
  return value;
}

/**
 * Better Auth only warns about weak secrets, and a guessed one lets an attacker
 * forge its tokens. Unset is fine: auth stays off.
 */
function authSecret(value: string | undefined): string | undefined {
  // Better Auth reads this one itself and would use it instead of the checked secret.
  if (process.env.BETTER_AUTH_SECRETS) {
    throw new Error("BETTER_AUTH_SECRETS is not supported. Use BETTER_AUTH_SECRET.");
  }
  if (!value) return undefined;
  if (!/^[0-9a-f]{64}$/i.test(value)) {
    throw new Error(
      "BETTER_AUTH_SECRET must be 64 hex characters. Generate one with: openssl rand -hex 32",
    );
  }
  return value;
}

/** Server-only environment variables. Do not import from client components. */
export const env = {
  DATABASE_URL: required("DATABASE_URL", process.env.DATABASE_URL),
  /** Optional: auth stays off until both of these are set. */
  BETTER_AUTH_SECRET: authSecret(process.env.BETTER_AUTH_SECRET),
  BETTER_AUTH_URL: process.env.BETTER_AUTH_URL,
};
