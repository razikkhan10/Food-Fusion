/**
 * apps.ts - app name -> dev port. Keep in sync with each app's package.json scripts.
 * Every app has a different port so all can run together with `npm run dev:all`.
 */
export const APP_PORTS = {
  "super-admin": 3001,
  admin: 3002,
  manager: 3003,
  cashier: 3004,
  kitchen: 3005,
  waiter: 3006,
  inventory: 3007,
  customer: 3008,
} as const;

export type AppName = keyof typeof APP_PORTS;
