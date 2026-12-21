// @ff/eslint-config/react - base + React hooks rules (for packages that contain components).
import reactHooks from "eslint-plugin-react-hooks";
import { base } from "./base.mjs";

export const react = [
  ...base,
  {
    plugins: { "react-hooks": reactHooks },
    rules: {
      "react-hooks/rules-of-hooks": "error",
      "react-hooks/exhaustive-deps": "warn",
    },
  },
];
