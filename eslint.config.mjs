// eslint.config.mjs (root)
// Root config only lints repo-level scripts/config. Each app and package has its own
// eslint.config.mjs that extends @ff/eslint-config (base / next / react presets).
import { base } from "@ff/eslint-config/base";

export default [
  ...base,
  { ignores: ["apps/**", "packages/**", "docs/**"] },
];
