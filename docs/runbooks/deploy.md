# Runbook - Deploy

Each app is its own project/pipeline (Vercel or Docker) so cashier deploy never touches admin.

1. CI green on `main`.
2. Deploy the changed app(s) only (Turborepo tells you which changed).
3. Set env vars from `apps/<role>/.env.example` in the platform dashboard.
4. Smoke test: login -> main screen -> one realtime event.
5. Domains: `cashier.foodfusion.in`, `admin.foodfusion.in`, wildcard `*.foodfusion.in` -> customer.

## Rollback
Re-deploy the previous successful build of that app from the platform dashboard.
Service worker note: bump the SW revision if a bad build was cached by PWA clients.
