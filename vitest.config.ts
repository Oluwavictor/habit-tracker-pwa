// // import { defineConfig } from "vitest/config";
// // import react from "@vitejs/plugin-react";
// // import path from "path";

// // export default defineConfig({
// //   plugins: [react()],
// //   test: {
// //     environment: "jsdom",
// //     globals: true,
// //     setupFiles: ["./tests/setup.ts"],
// //     exclude: ["tests/e2e/**", "node_modules/**"],
// //     coverage: {
// //       provider: "v8",
// //       include: ["src/lib/**"],
// //       reporter: ["text", "lcov", "html"],
// //       thresholds: {
// //         lines: 80,
// //       },
// //     },
// //   },
// //   resolve: {
// //     alias: {
// //       "@": path.resolve(__dirname, "./src"),
// //     },
// //   },
// // });
// import { defineConfig } from "vitest/config";
// import react from "@vitejs/plugin-react";
// import path from "path";

// export default defineConfig({
//   plugins: [react()],
//   test: {
//     environment: "jsdom",
//     globals: true,
//     setupFiles: ["./tests/setup.ts"],
//     exclude: ["tests/e2e/**", "node_modules/**"],
//     testTimeout: 60000,
//     hookTimeout: 60000,
//     coverage: {
//       provider: "v8",
//       include: ["src/lib/**"],
//       exclude: ["node_modules/**", "tests/**"],
//       reporter: ["text", "lcov", "html"],
//       thresholds: {
//         lines: 80,
//       },
//     },
//   },
//   resolve: {
//     alias: {
//       "@": path.resolve(__dirname, "./src"),
//     },
//   },
// });

import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import path from "path";

export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: ["./tests/setup.ts"],
    exclude: ["tests/e2e/**", "node_modules/**"],
    testTimeout: 60000,
    hookTimeout: 60000,
    fileParallelism: false,
    coverage: {
      provider: "v8",
      include: ["src/lib/**"],
      exclude: ["node_modules/**", "tests/**"],
      reporter: ["text", "lcov", "html"],
      thresholds: {
        lines: 80,
      },
    },
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});