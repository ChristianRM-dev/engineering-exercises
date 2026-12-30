import { defineConfig } from "vitest/config";
export default defineConfig({
  test: {
    environment: "jsdom",
    setupFiles: ["./src/setup.ts"],
    include: ["exercises/**/*.spec.ts", "src/**/*.spec.ts"],
    exclude: ["**/challenge.spec.ts"],
    maxWorkers: 4,
  },
});
