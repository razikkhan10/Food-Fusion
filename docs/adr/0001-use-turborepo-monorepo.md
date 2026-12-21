# ADR 0001 - Use a Turborepo monorepo
- Status: Accepted
- Context: 8 roles with separate dashboards, shared billing/permissions/UI.
- Decision: Turborepo + npm workspaces, one Next.js app per role, shared `@ff/*` packages.
- Consequences: more setup up-front; versions must stay aligned; shared-package changes need tests.
- Alternative rejected: single Next.js app with `APP_ROLE` env (bundles not separated).
