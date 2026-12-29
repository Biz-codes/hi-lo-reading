import { defineConfig, devices } from "@playwright/test";

// A port of its own, so e2e tests never talk to a `pnpm dev` server on 3000.
const PORT = 3100;
const isCI = Boolean(process.env.CI);

export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: true,
  // Fail the CI run if a `test.only` was left in by accident.
  forbidOnly: isCI,
  retries: isCI ? 2 : 0,
  // In CI: annotations on the PR plus an HTML report to upload.
  // Locally: a readable list in the terminal plus the HTML report.
  reporter: isCI
    ? [["github"], ["html", { open: "never" }]]
    : [["list"], ["html", { open: "never" }]],
  use: {
    baseURL: `http://localhost:${PORT}`,
    // Record a trace (DOM snapshots, network, console) when a test is retried.
    trace: "on-first-retry",
  },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
  webServer: {
    // Test the production build, as users get it, not the dev server.
    command: `pnpm build && pnpm start --port ${PORT}`,
    url: `http://localhost:${PORT}`,
    // Locally, reuse a server you already started on this port. CI always starts fresh.
    reuseExistingServer: !isCI,
    // Building takes a while, so allow more than the 60-second default.
    timeout: 180_000,
  },
});
