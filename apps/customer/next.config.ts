/**
 * next.config.ts - customer app.
 * transpilePackages: our shared @ff/* packages ship TypeScript source (no build step),
 * so Next.js must compile them. Add every @ff package this app imports.
 */
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["@ff/ui", "@ff/features", "@ff/config", "@ff/types", "@ff/utils", "@ff/api-client", "@ff/auth-client", "@ff/realtime", "@ff/offline"],
};

// PWA (Serwist): enable for installable/offline apps AFTER following the Serwist docs for your
// Next.js bundler (Turbopack vs webpack). The service worker source is src/sw.ts.
// Test the service worker only in a production build (npm run build && npm run start).
//   import withSerwistInit from "@serwist/next";
//   const withSerwist = withSerwistInit({ swSrc: "src/sw.ts", swDest: "public/sw.js" });
//   export default withSerwist(nextConfig);

export default nextConfig;
