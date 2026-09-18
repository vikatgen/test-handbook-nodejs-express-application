import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "node",
    globals: false,
    fileParallelism: false,
    include: ["tests/**/*.test.ts"],
    exclude: ["node_modules/**", "dist/**", "solutions/**"],
    setupFiles: ["./tests/setup.ts"],
    coverage: { provider: "v8", include: ["src/**/*.ts"], reportsDirectory: "coverage" },
  },
});
