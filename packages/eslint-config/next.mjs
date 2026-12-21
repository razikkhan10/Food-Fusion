// @ff/eslint-config/next - for the 8 apps: base + Next.js rules + architecture guard rails.
import nextVitals from "eslint-config-next/core-web-vitals";
import { base } from "./base.mjs";

export const next = [
  ...base,
  ...nextVitals,
  {
    rules: {
      // Architecture rule: apps may only use the PUBLIC entry of packages, never another app
      // and never a package's internal src/ files.
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            { group: ["**/apps/**", "@ff/cashier*", "@ff/admin*", "@ff/kitchen*", "@ff/waiter*", "@ff/manager*", "@ff/inventory*", "@ff/customer*", "@ff/super-admin*"], message: "Apps must not import other apps. Move shared code to packages/." },
            { group: ["@ff/*/src/*"], message: "Import from the package public entry, not its internal files." },
            { group: ["@ff/features/*/*"], message: "Import a domain only via its index (e.g. @ff/features/billing)." },
          ],
        },
      ],
    },
  },
];
