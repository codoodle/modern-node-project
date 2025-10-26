import { defineConfig, globalIgnores } from "eslint/config";
import globals from "globals";

import eslintJs from "@eslint/js";
import eslintPrettier from "eslint-plugin-prettier/recommended";
import eslintTs from "typescript-eslint";

export default defineConfig([
  {
    files: ["**/*.{js,ts}"],
    plugins: {
      js: eslintJs,
      ts: eslintTs.plugin,
    },
    extends: [
      eslintJs.configs.recommended,
      eslintTs.configs.recommended,
      eslintPrettier,
    ],
    languageOptions: {
      globals: {
        ...globals.node,
      },
    },
    rules: {
      "no-console": "warn",
    },
  },
  globalIgnores([
    "**/node_modules/**",
    "**/dist/**",
    "**/out/**",
    "**/coverage/**",
  ]),
]);
