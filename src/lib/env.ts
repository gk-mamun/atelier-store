function required(name: string, value: string | undefined): string {
  if (!value) {
    throw new Error(
      `Missing environment variable ${name}. Copy .env.example to .env.local and set it.`,
    );
  }
  return value;
}

/** Server-only environment variables. Do not import from client components. */
export const env = {
  DATABASE_URL: required("DATABASE_URL", process.env.DATABASE_URL),
  /** Optional: auth stays off until both of these are set. */
  BETTER_AUTH_SECRET: process.env.BETTER_AUTH_SECRET,
  BETTER_AUTH_URL: process.env.BETTER_AUTH_URL,
};
