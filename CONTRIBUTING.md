# Contributing to Food Fusion

## Where does my code go?
- Needed by 2+ apps -> `packages/` (never copy-paste).
- Only one role's screen composition -> `apps/<role>/src/modules/`.
- `apps/<role>/src/app/` contains routing and layouts only.

## Rules
1. Apps never import other apps. Only `packages/*`.
2. Import a domain only through its public entry: `import { calculateBill } from "@ff/features/billing"`.
3. Every code file has a test file next to it (`calculate-bill.ts` + `calculate-bill.test.ts`).
4. Money is always integer **paise**. Never floats.
5. Tokens only in httpOnly cookies. Never localStorage. Secrets never in `NEXT_PUBLIC_*`.
6. Backend must enforce permissions too; `proxy.ts` is only the first wall.
7. Ask the team lead before adding a new third-party library.

## Workflow
- Branches: `feature/*`, `fix/*` -> PR into `develop`; `main` = production. No direct pushes to `main`.
- Commits: Conventional Commits, e.g. `feat(billing): add split payment`.
- PR needs 1 reviewer + green CI. Use the PR template.

## Naming
Components `PascalCase.tsx`, hooks `useThing.ts`, utils `kebab-case.ts`, tests `*.test.ts`,
zod `*.schema.ts`, API `*.api.ts`, socket events `domain.action`, query keys `["orders", branchId, status]`.

## Definition of Done
See the checklist in `docs/architecture.md`.
