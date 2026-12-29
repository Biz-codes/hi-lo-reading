import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

export default defineConfig({
  // Settings shared by every test project below.
  plugins: [react()],
  resolve: {
    // Resolve the "@/*" import alias from tsconfig.json.
    tsconfigPaths: true,
  },
  test: {
    // Only collected when run with `--coverage` (see `pnpm test:coverage`).
    coverage: {
      provider: "v8",
      // Measure every source file, including ones no test imports yet, so
      // untested code shows up as 0% instead of being left out.
      include: ["src/**/*.{ts,tsx}"],
      // The root layout can't be imported in Vitest: its Geist fonts use
      // next/font/local, which only works inside Next's build. Playwright
      // covers it. Nested layouts without fonts stay measured.
      exclude: ["src/app/layout.tsx"],
      // text: table in the terminal. html: browsable report in coverage/.
      reporter: ["text", "html"],
      // The run fails if total coverage drops below any of these (percent).
      thresholds: {
        lines: 80,
        statements: 80,
        functions: 80,
        branches: 80,
      },
    },
    projects: [
      {
        // Inherit the whole root config above. This is Vitest's default;
        // it is written out so it's visible. `false` would start from scratch.
        extends: true,
        test: {
          name: "unit",
          // Unit/component tests sit next to the code they test.
          include: ["src/**/*.test.{ts,tsx}"],
          // A simulated browser DOM, so React components can render.
          environment: "jsdom",
          setupFiles: ["./vitest.setup.ts"],
        },
      },
      {
        extends: true,
        test: {
          name: "integration",
          // Integration tests get their own folder: they exercise server code
          // (route handlers, server actions, and later the local Supabase
          // database) rather than one file in isolation.
          include: ["tests/integration/**/*.test.ts"],
          // Plain Node.js, like the server. No DOM.
          environment: "node",
        },
      },
    ],
  },
});
