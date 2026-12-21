// @ff/eslint-config/base - rules for every TypeScript file in the repo.
import js from "@eslint/js";
import tseslint from "typescript-eslint";

export const base = [
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    ignores: [".next/**", "node_modules/**", "dist/**", "coverage/**", "next-env.d.ts", "public/sw.js"],
  },
  {
    rules: {
      // Definition of Done: "no any".
      "@typescript-eslint/no-explicit-any": "error",
      // Leftover console.log is not allowed (warn/error are fine).
      "no-console": ["warn", { allow: ["warn", "error"] }],
    },
  },
];
