/**
 * sw.ts - service worker (Serwist) for the Kitchen (KDS) app.
 * Caches the app shell (pages, JS, CSS) so the app OPENS offline. Orders created offline are
 * queued in IndexedDB by @ff/offline and synced when the connection returns.
 * Only active in a production build. Follow the Serwist docs for your bundler (Turbopack/webpack).
 */
import { defaultCache } from "@serwist/next/worker";
import { Serwist, type PrecacheEntry, type SerwistGlobalConfig } from "serwist";

declare global {
  interface WorkerGlobalScope extends SerwistGlobalConfig {
    __SW_MANIFEST: (PrecacheEntry | string)[] | undefined;
  }
}
declare const self: ServiceWorkerGlobalScope;

const serwist = new Serwist({
  precacheEntries: self.__SW_MANIFEST,
  skipWaiting: true,
  clientsClaim: true,
  navigationPreload: true,
  runtimeCaching: defaultCache,
});

serwist.addEventListeners();
