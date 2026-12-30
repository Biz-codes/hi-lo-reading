import { describe, expect, it, vi } from "vitest";
import { GET } from "@/app/api/health/route";

// Next's request-time APIs (`connection()`, and later `cookies()` and
// `headers()`) only work inside a real Next.js request. Here the test calls
// the handler directly, so swap `connection` for a stand-in that does nothing.
// Everything else in "next/server" stays real.
vi.mock("next/server", async (importOriginal) => ({
  ...(await importOriginal<typeof import("next/server")>()),
  connection: vi.fn(async () => {}),
}));

describe("GET /api/health", () => {
  it("responds 200 with status ok", async () => {
    const response = await GET();

    expect(response.status).toBe(200);
    expect(response.headers.get("content-type")).toContain("application/json");
    expect(await response.json()).toEqual({ status: "ok" });
  });
});
