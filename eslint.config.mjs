import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "public/mockServiceWorker.js",
    "next-env.d.ts",
    "jest.config.js",
    "jest.environment.js",
    "jest.setup.js",
    "jest.polyfills.js",
  ]),
]);

export default eslintConfig;
