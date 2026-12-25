import { toNextJsHandler } from "better-auth/next-js";

import { auth } from "@/lib/auth";

const notConfigured = async () =>
  Response.json({ error: "Auth is not configured." }, { status: 503 });

export const { GET, POST } = toNextJsHandler(auth ?? notConfigured);
