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
