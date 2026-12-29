import { connection } from "next/server";

// GET /api/health: a simple "is the app up?" check for monitoring and tests.
export async function GET() {
  // Answer every request live. Without this, Cache Components would
  // prerender the response once at build time.
  await connection();

  return Response.json({ status: "ok" });
}
