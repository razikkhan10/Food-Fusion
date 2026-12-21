# Food Fusion

Restaurant Management SaaS - Turborepo monorepo.
**8 role-wise Next.js apps + shared `@ff/*` packages.**

| App | Package | Port | Device |
| --- | --- | --- | --- |
| Super Admin | `@ff/super-admin` | 3001 | Desktop |
| Admin | `@ff/admin` | 3002 | Desktop / Phone |
| Manager | `@ff/manager` | 3003 | Desktop / Tablet |
| Cashier | `@ff/cashier` | 3004 | Desktop / Tablet (PWA) |
| Kitchen (KDS) | `@ff/kitchen` | 3005 | TV / Tablet |
| Waiter | `@ff/waiter` | 3006 | Phone |
| Inventory | `@ff/inventory` | 3007 | Desktop / Tablet |
| Customer QR | `@ff/customer` | 3008 | Customer phone (PWA) |

## Setup
1. `nvm use` (Node 22, see `.nvmrc`)
2. `npm install` (once, at the root - installs every app and package)
3. In each app you work on: `cp .env.example .env.local`
4. `npm run dev:cashier` (or `dev:admin`, `dev:kitchen`, ... or `dev:all`)
5. Open the app's port, e.g. http://localhost:3004
6. Write code + its test file, run `npm run test`
7. Before commit: `npm run lint && npm run type-check`

## Commands
Run all of these from the repo root.

| Command | What it does |
| --- | --- |
| `npm run dev:<role>` | Run one app only |
| `npm run dev:all` | Run all apps |
| `npm run build:<role>` | Production build of one app |
| `npm run start:<role>` | Build + run in production mode |
| `npm run test` | Unit/component tests (Vitest) in all workspaces |
| `npm run test:e2e` | Playwright end-to-end tests |
| `npx turbo run dev --filter=@ff/cashier --filter=@ff/kitchen` | Run 2-3 chosen apps |

**Run apps (development)**
```bash
npm run dev:cashier        # http://localhost:3004
npm run dev:admin          # http://localhost:3002
npm run dev:super-admin    # http://localhost:3001
npm run dev:manager        # http://localhost:3003
npm run dev:kitchen        # http://localhost:3005
npm run dev:waiter         # http://localhost:3006
npm run dev:inventory      # http://localhost:3007
npm run dev:customer       # http://localhost:3008
npm run dev:all            # all 8 apps together
```

**Checks and production**
```bash
npm run test               # unit tests
npm run lint
npm run type-check
npm run build:cashier      # production build
npm run start:cashier      # build, then run in production mode
```

## Structure
```
apps/       8 deployable apps (one per role)
packages/   shared code (ui, features, api-client, auth-client, realtime, offline,
            config, types, utils, test-utils, eslint-config, tsconfig)
docs/       architecture, ADRs, runbooks
scripts/    one-off scripts
```
Dependency direction: `apps -> features -> ui/api-client/realtime/offline -> config/types/utils`.
Apps never import other apps. See `docs/architecture.md` and `CONTRIBUTING.md`.

## Folder structure (deep explanation)

### 1. Root level
```
food-fusion/
|-- .github/
|   |-- workflows/
|   |   |-- ci.yml                 # every PR: lint + type-check + test + build
|   |   `-- e2e.yml                # Playwright browser tests (nightly / before release)
|   `-- pull_request_template.md   # PR checklist (what changed, tests, screenshots, role impact)
|-- .husky/
|   |-- pre-commit                 # runs lint-staged on changed files only
|   `-- commit-msg                 # runs commitlint (Conventional Commits)
|-- apps/                          # 8 deployable apps, one per role
|-- packages/                      # shared code used by the apps
|-- docs/
|   |-- architecture.md            # layers, data flow, auth, multi-tenant, Definition of Done
|   |-- adr/                       # Architecture Decision Records (why we chose X)
|   |-- runbooks/                  # deploy / rollback steps
|   `-- folder-structure.txt       # full generated tree of the repo
|-- scripts/                       # one-off helper scripts (seed data, icon generation)
|-- .env.example                   # reference list of all env variables
|-- .gitignore                     # keeps secrets, node_modules, build output out of git
|-- .nvmrc                         # Node version lock (22)
|-- .npmrc                         # npm install behaviour
|-- .prettierrc                    # code formatting rules (+ Tailwind class sorting)
|-- eslint.config.mjs              # root ESLint (repo-level files only)
|-- commitlint.config.mjs          # commit message rules
|-- package.json                   # workspaces + root scripts (dev:*, build:*, test, lint)
|-- turbo.json                     # Turborepo task pipeline + caching
|-- tsconfig.base.json             # strict TypeScript settings every package extends
|-- CONTRIBUTING.md                # team rules and workflow
`-- README.md                      # this file
```

| File | Why it exists |
| --- | --- |
| `package.json` | `"workspaces": ["apps/*", "packages/*"]` makes one `npm install` set up everything. Holds the `dev:cashier`, `build:cashier` style scripts. |
| `turbo.json` | `build` depends on `^build` (packages first). `dev` and `start` are never cached. Turborepo only rebuilds what changed. |
| `tsconfig.base.json` | One strict config (`strict`, `noUncheckedIndexedAccess`) so every app and package follows the same type rules. |
| `.husky/*` | Bad code or bad commit messages are stopped on the developer's machine before they reach CI. |

### 2. Inside one app (example: `apps/cashier`)
Every app has the same layout. Only the routes in `src/app/` and the screens in `src/modules/` change by role.
```
apps/cashier/
|-- public/
|   |-- manifest.webmanifest       # PWA manifest (makes the POS installable)
|   |-- icons/                     # icon-192.png, icon-512.png
|   `-- sounds/                    # new-order.mp3 goes here (played on new orders)
|-- src/
|   |-- app/                       # ROUTING + LAYOUTS ONLY (no business logic)
|   |   |-- layout.tsx             # root layout: loads tenant branding, sets CSS variables, mounts Providers
|   |   |-- providers.tsx          # TanStack Query + next-themes + Toaster
|   |   |-- globals.css            # Tailwind + shared theme tokens + @source for shared packages
|   |   |-- page.tsx               # "/" redirects to the main screen (/pos)
|   |   |-- login/page.tsx         # Role ID + password form (posts to backend)
|   |   |-- forbidden/page.tsx     # shown when the logged-in role does not belong to this app
|   |   |-- suspended/page.tsx     # shown when the restaurant subscription is suspended
|   |   |-- error.tsx              # catches runtime errors, offers Retry
|   |   |-- not-found.tsx          # 404 page
|   |   `-- (app)/                 # route group = everything AFTER login (not part of the URL)
|   |       |-- layout.tsx         # sidebar + topbar + mobile nav (AppShell)
|   |       |-- pos/page.tsx
|   |       |-- tables/page.tsx
|   |       |-- orders/page.tsx
|   |       |-- billing/[orderId]/page.tsx   # dynamic route: one bill per order
|   |       |-- reservations/page.tsx
|   |       `-- qr-alerts/page.tsx
|   |-- modules/                   # SCREEN COMPOSITION for this role
|   |   |-- pos/PosScreen.tsx
|   |   |-- tables/TablesScreen.tsx
|   |   |-- orders/OrdersScreen.tsx
|   |   |-- billing/BillScreen.tsx
|   |   |-- reservations/ReservationsScreen.tsx
|   |   `-- qr-alerts/QrAlertsScreen.tsx
|   |-- proxy.ts                   # runs before every request: session + role + tenant check
|   |-- sw.ts                      # service worker (offline POS), Serwist
|   `-- env.ts                     # validates env variables with Zod at startup
|-- tests/e2e/smoke.spec.ts        # Playwright end-to-end test
|-- .env.example                   # env variables for this app
|-- eslint.config.mjs              # extends @ff/eslint-config/next
|-- next.config.ts                 # transpilePackages for @ff/* + PWA notes
|-- package.json                   # name @ff/cashier, port 3004, dependencies
|-- playwright.config.ts           # e2e config (starts the dev server)
|-- postcss.config.mjs             # Tailwind v4 PostCSS plugin
|-- tsconfig.json                  # extends @ff/tsconfig/nextjs.json
|-- tsconfig.sw.json               # separate TS settings for the service worker
`-- vitest.config.ts               # unit test config
```

| Folder / file | Rule |
| --- | --- |
| `src/app/` | Routing and layouts only. A `page.tsx` just renders a screen from `modules/`. |
| `src/app/(app)/` | Brackets make a route group: it shares a layout but does not appear in the URL. |
| `src/modules/` | Layout and wiring of this role's screens. Reusable business logic must go to `packages/features`, not here. |
| `src/proxy.ts` | Next.js 16 name for `middleware.ts`. Verifies the JWT cookie (`jose`), allows only this app's role, sets the `x-tenant` request header. It is only the first wall; the backend checks permissions again. |
| `src/sw.ts` | Only in PWA apps (cashier, kitchen, waiter, customer). Only works in a production build. |
| `[orderId]` | Square brackets mean a dynamic URL segment (`/billing/123`). |

**What differs per app**

| App | Routes in `src/app/` |
| --- | --- |
| super-admin | dashboard, restaurants, onboarding, subscriptions, branch-requests, modules, payments, audit-logs |
| admin | dashboard, profit-loss, reports, branches, managers, menu, expenses, branding, subscription |
| manager | staff, attendance, shifts, floors, reservations, menu-stock, order-void |
| cashier | pos, tables, orders, billing/[orderId], reservations, qr-alerts |
| kitchen | board, stations, history |
| waiter | tables, ready-orders, service-requests, take-order |
| inventory | dashboard, materials, recipes, suppliers, purchase-orders, stock-in, wastage, audit |
| customer | t/[token], cart, track/[orderId], bill/[orderId], feedback/[orderId] |

**The customer app is different:** it has no login, no `(app)` group, no `forbidden` page and no `JWT_SECRET`. Its `proxy.ts` only works out the restaurant from the hostname (`spicegarden.foodfusion.in`). It adds `invalid-session/page.tsx` (expired QR), `modules/bill/PayButton.tsx` (Razorpay) and `messages/en.json` + `hi.json` (translations).

### 3. Shared packages
```
packages/
|-- ui/            # design system
|-- features/      # business logic, domain by domain
|-- api-client/    # the only way to call the backend
|-- auth-client/   # session + role helpers
|-- realtime/      # Socket.IO connection + event hooks
|-- offline/       # IndexedDB queue + sync
|-- config/        # roles, permissions, status colours, routes, ports
|-- types/         # shared TypeScript types
|-- utils/         # money, date, id helpers
|-- test-utils/    # test helpers, MSW handlers, fixtures
|-- eslint-config/ # shared ESLint presets
`-- tsconfig/      # shared tsconfig presets
```

Packages ship **TypeScript source with no build step**. Each `package.json` has `"exports": { ".": "./src/index.ts" }`, and each app compiles them through `transpilePackages` in `next.config.ts`.

**Dependency direction (strict)**
```
apps/*  ->  features  ->  ui, api-client, realtime, offline, auth-client
                      ->  config, types, utils     (bottom layer)
```
Not allowed: app to app, package to app, or `config` / `types` / `utils` importing anything above them. ESLint blocks these with `no-restricted-imports`.

#### 3.1 `packages/features` (the biggest package)
Every domain has the same internal shape, so anyone can find a file quickly.
```
packages/features/src/billing/
|-- api/billing.api.ts                  # typed backend endpoints (uses @ff/api-client)
|-- components/BillingPanel.tsx         # UI pieces for this domain
|-- hooks/useBilling.ts                 # TanStack Query hooks
|-- schemas/
|   |-- billing.schema.ts               # Zod schema (validation + TS type)
|   |-- payment.schema.ts               # split payment validation
|   `-- *.test.ts                       # tests next to the code
|-- utils/
|   |-- calculate-bill.ts               # GST, discount, service charge, round-off (integer paise)
|   |-- calculate-bill.test.ts
|   |-- split-bill.ts                   # equal split without losing a paisa
|   `-- split-bill.test.ts
|-- types.ts                            # domain types
`-- index.ts                            # PUBLIC entry: the only file apps may import from
```
Import rule: `import { calculateBill } from "@ff/features/billing"`. Never import a deep file like `@ff/features/billing/utils/calculate-bill`.

| Domain | What it covers |
| --- | --- |
| `billing` | Bill calculation, GST, split payment, settle payment |
| `orders` | Order list, status flow (`canTransition`), create-order schema, mark ready |
| `kot`, `kds` | KOT build and print, kitchen cards, timers, station routing |
| `tables`, `table-qr` | Table map, 8-colour `TableStatusBadge`, QR generation |
| `reservations` | Reservation form, double-booking check, 2hr / 30min reminder stage |
| `menu`, `cart`, `voice-order` | Dishes and stock toggle, Zustand cart store, speech and order-text parser |
| `service-requests` | The 7 service bells |
| `customers`, `loyalty`, `feedback` | Lookup by mobile, points and rewards, rating and Google review |
| `staff`, `attendance` | Staff form, Role ID validation, punch in/out |
| `inventory/*` | `materials` (low-stock logic), `recipes`, `suppliers`, `purchase-orders`, `stock-in`, `wastage`, `audit` |
| `reports`, `profit-loss` | Sales, payment and category reports, P&L and export |
| `subscriptions`, `branches`, `branding` | Plans and expiry, branches, logo and theme colours |
| `notifications` | Bell, toast, sound alerts |
| `permissions` | `can()`, `<Can />`, role matrix |

#### 3.2 `packages/ui`
```
packages/ui/src/
|-- components/
|   |-- primitives/   # Button, Input (shadcn style)
|   |-- data/         # DataTable (TanStack Table wrapper, sorting)
|   |-- feedback/     # EmptyState, ErrorState, Loader, Toaster
|   |-- layout/       # AppShell, Sidebar, Topbar, MobileNav, PageHeader
|   `-- domain/       # PriceTag, OrderTypeChip, StatusDot
|-- styles/
|   |-- theme.css     # Tailwind v4 tokens: --brand-primary, --brand-accent, --brand-background
|   `-- print.css     # 80mm thermal print layout (KOT + invoice)
|-- lib/cn.ts         # merges Tailwind classes safely (clsx + tailwind-merge)
`-- index.ts          # public exports
```
Tenant colours work like this: the root layout sets `--brand-*` CSS variables from the restaurant's branding, and components use `bg-brand`. One codebase shows every restaurant in its own colours.

#### 3.3 The smaller packages
| Package | Files | Purpose |
| --- | --- | --- |
| `config` | `roles.ts`, `permissions.ts`, `table-status.ts`, `order-status.ts`, `service-requests.ts`, `routes.ts`, `apps.ts` | Constants that must be identical in every app (role matrix, 8 table colours, order status flow, ports) |
| `types` | `roles.ts`, `tenant.ts`, `order.ts`, `table.ts`, `staff.ts`, `api.ts` | Shared TypeScript types. Imports nothing from other packages. |
| `utils` | `money.ts`, `date.ts`, `id.ts` | `formatINR`, `rupeesToPaise`, date ranges, idempotency key |
| `api-client` | `api.ts`, `errors.ts`, `tenant.ts` | `fetch` wrapper that sends the httpOnly cookie and throws `ApiError`, plus `getTenantBranding` |
| `auth-client` | `session.ts`, `guards.ts` | `getSession()`, `logout()`, `hasRole()`, `requireRole()` |
| `realtime` | `socket.ts`, `events.ts`, `useOrderRealtime.ts`, `useServiceRequests.ts`, `useWakeLock.ts` | One shared socket, event name constants, hooks that refresh the query cache, keep-screen-awake for KDS and waiter |
| `offline` | `db.ts`, `queue-order.ts`, `sync.ts`, `useOnlineStatus.ts` | Dexie database, save orders while offline, sync with an `Idempotency-Key` |
| `test-utils` | `render.tsx`, `handlers.ts`, `fixtures.ts`, `server.ts` | `renderWithProviders`, MSW fake backend, sample data |
| `eslint-config` | `base.mjs`, `react.mjs`, `next.mjs` | Shared lint rules plus the import guard rails |
| `tsconfig` | `base.json`, `nextjs.json`, `library.json` | Shared TypeScript presets (apps use `nextjs`, packages use `library`) |

### 4. How one request travels through the folders
Example: the cashier sends an order.
1. `apps/cashier/src/proxy.ts` checks the cookie, the role and the tenant.
2. `src/app/(app)/pos/page.tsx` renders `modules/pos/PosScreen.tsx`.
3. The screen uses `useCart` from `@ff/features/cart` and the `createOrderSchema` from `@ff/features/orders`.
4. The request goes through `@ff/api-client`, or into `@ff/offline` if the internet is down.
5. The backend emits `order.created`. `@ff/realtime` receives it in the kitchen app and refreshes the KDS board.

### 5. Where should my new code go?
| I am writing... | Put it in |
| --- | --- |
| A new page or URL | `apps/<role>/src/app/...` (routing only) |
| Layout of a role's screen | `apps/<role>/src/modules/<screen>/` |
| Logic or a component needed by 2+ apps | `packages/features/src/<domain>/` |
| A generic UI piece (button, table, loader) | `packages/ui/src/components/` |
| A constant shared by all apps (role, status, route) | `packages/config/src/` |
| A shared TypeScript type | `packages/types/src/` |
| A pure helper (money, date) | `packages/utils/src/` |
| A backend call | `packages/features/src/<domain>/api/` using `@ff/api-client` |
| A test | Next to the file, same name plus `.test.ts` |

## Environment variables
Copy `.env.example` to `.env.local` inside each app. Never commit `.env.local`.
Values starting with `NEXT_PUBLIC_` are visible in the browser, so never put secrets there.

| Variable | Used by | Public? | Purpose |
| --- | --- | --- | --- |
| `NEXT_PUBLIC_API_URL` | all apps | Yes | Backend base URL |
| `NEXT_PUBLIC_SOCKET_URL` | cashier, kitchen, waiter, manager, customer | Yes | Realtime (Socket.IO) server |
| `NEXT_PUBLIC_ROOT_DOMAIN` | all apps | Yes | `foodfusion.in` (subdomain parsing) |
| `NEXT_PUBLIC_RAZORPAY_KEY_ID` | customer, cashier, super-admin | Yes | Razorpay key id only, never the secret |
| `NEXT_PUBLIC_SENTRY_DSN` | all apps | Yes | Error tracking |
| `NEXT_PUBLIC_POSTHOG_KEY` | customer, admin | Yes | Analytics |
| `JWT_SECRET` | all apps except customer (server only) | No | `proxy.ts` verifies the session cookie |
| `DEV_TENANT` | customer (local dev only) | No | Fake tenant on localhost, e.g. `spicegarden` |
| `SENTRY_AUTH_TOKEN` | CI only | No | Source map upload |
| `E2E_PASSWORD` | CI / local | No | Playwright login |

## Tech stack
| Area | Library |
| --- | --- |
| Monorepo | Turborepo + npm workspaces |
| Framework | Next.js 16 (App Router), React, TypeScript (strict) |
| Styling / UI | Tailwind CSS v4, shadcn/ui + Radix, cva, lucide-react, sonner |
| Server state / tables | TanStack Query, TanStack Table |
| Client state / forms | Zustand, React Hook Form + Zod |
| Auth | Backend JWT in httpOnly cookie, verified with `jose` in `proxy.ts` |
| Realtime / offline | socket.io-client, Serwist + Dexie |
| Payments / QR / print | Razorpay, qrcode, react-to-print |
| Charts / export | Recharts, SheetJS, jsPDF |
| Testing | Vitest, React Testing Library, MSW, Playwright |
| Quality / CI | ESLint, Prettier, Husky, lint-staged, commitlint, GitHub Actions |

## Build roadmap
1. **Foundation** - monorepo, ui package, api-client, `proxy.ts`, login, RBAC
2. **Platform + Owner** - Super Admin onboarding, plans, Admin branding and menu
3. **Manager** - staff (auto Role ID), attendance, floors, tables, QR, reservations
4. **Core order flow** - menu, POS, KOT, KDS, waiter, billing + payment
5. **Customer QR** - session, menu, cart, tracker, service bells, bill + pay, feedback
6. **Inventory** - materials, recipes, suppliers, PO, stock-in, wastage
7. **Offline + PWA** - service worker, offline queue, sync
8. **Advanced** - split bill, loyalty, WhatsApp bill, Google review
9. **Hardening** - reports, P&L export, security review, E2E, Sentry

## Team rules (short)
- Shared code goes in `packages/`. No copy-paste between apps.
- Every code file has a test file next to it.
- Money is integer paise, never floats.
- Tokens only in httpOnly cookies. Secrets never in `NEXT_PUBLIC_*`.
- Backend must enforce permissions too; `proxy.ts` is only the first wall.
- Conventional Commits, e.g. `feat(billing): add split payment`.

## Version notes (Dec 2026)
- Next.js 16: `middleware.ts` is now `proxy.ts`; `next lint` removed (we run `eslint .`).
- Tailwind v4: config lives in CSS (`packages/ui/src/styles/theme.css`).
- PWA: Serwist (not next-pwa). Auth.js is in maintenance mode - we use backend JWT in an httpOnly cookie.
- Re-check library versions against official docs when installing.

## Troubleshooting
| Problem | Fix |
| --- | --- |
| App redirects to `/login` | Expected. No session cookie exists until the backend sets one. |
| Customer app redirects to `/invalid-session` | Set `DEV_TENANT=spicegarden` in `apps/customer/.env.local`. |
| `JWT_SECRET` validation error | Use a value of at least 32 characters in `.env.local`. |
| Port already in use | Stop the other process, or run only the app you need (`dev:<role>`). |
| Tailwind classes from shared packages missing | Check the `@source` lines in the app's `globals.css`. |
| Service worker not updating | PWA only works in production: `npm run build:<role> && npm run start:<role>`. |
| Commit rejected | Message must follow Conventional Commits (`feat(scope): message`). |##   F o o d - F u s i o n  
 