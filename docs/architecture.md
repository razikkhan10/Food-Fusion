# Food Fusion - Architecture

## Why a monorepo?
Eight roles, each with its own dashboard, but shared billing, permissions, UI and types.
One repo gives: run only one app, role-wise bundles (cashier bundle has no admin code),
independent deploys, no duplication.

## Layers
```
apps/*  ->  packages/features  ->  packages/ui, api-client, realtime, offline, auth-client
                               ->  packages/config, types, utils  (bottom, import nothing above)
```
Forbidden: app->app, package->app, config/types/utils -> higher packages. Enforced by ESLint `no-restricted-imports`.

## Data layer
- Server state: TanStack Query. Client/draft state: Zustand (cart, POS draft). Forms: React Hook Form + Zod.
- Realtime: Socket.IO events invalidate TanStack Query caches.
- Offline: Serwist (cache app shell) + Dexie (queue orders, sync with Idempotency-Key).

## Auth
Backend issues a JWT in an httpOnly secure cookie. `src/proxy.ts` in each app verifies it (jose),
checks the role and sets the `x-tenant` request header. Backend re-checks permissions.

## Multi-tenant
Wildcard `*.foodfusion.in` -> customer app; proxy extracts tenant from hostname.
Tenant brand colours are CSS variables set on `<html>` in the root layout.

## Definition of Done
- [ ] Acceptance criteria incl. loading / error / empty / offline states
- [ ] Strict types, no `any`
- [ ] Test file written and passing
- [ ] lint + type-check + build green
- [ ] Role restriction case tested; tenant separation verified
- [ ] Checked on target device (mobile / tablet / TV)
- [ ] Accessibility basics (keyboard, contrast, labels)
- [ ] No secrets / console.log
- [ ] PR description + screenshot, reviewer approved
