# ADR 0002 - Backend JWT in httpOnly cookie
- Status: Accepted
- Decision: Backend handles login (Email+Password+OTP, Role ID+Password), OTP, tenant logic.
  Frontend only verifies the cookie in `proxy.ts`.
- Rejected: Auth.js (maintenance mode), localStorage tokens (XSS risk).
- Open: Option A (per-app login) vs Option B (shared `.foodfusion.in` cookie). Default: A.
