import { defineConfig } from "vitest/config";
import base from "./vitest.config.js";

export default defineConfig({
  ...base,
  test: {
    ...base.test,
    include: ["solutions/tests/**/*.test.ts"],
    exclude: ["node_modules/**", "dist/**", "tests/**"],
    testTimeout: 15000,
    hookTimeout: 15000,
  },
});
