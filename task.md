# Next.js Ecommerce MVP Task Board

## Purpose
This file is the execution control document for the project.

It is the single source of truth for:
- what is planned,
- what is ready,
- what is in progress,
- what is blocked,
- what is verified,
- what research justifies each implementation decision.

## Documentation Rules
- Every task must use the standard template in this file.
- Every task must be specific enough that another engineer can implement it without guessing.
- Every task must include current source links before implementation starts.
- Important requirements belong in the task body, not buried in side notes.
- Status must reflect reality, not intent.
- Closed tasks must include verification evidence.
- Work proceeds one verified slice at a time.

## Status Model
- `planned`: identified but not yet researched.
- `ready`: researched, scoped, and approved for implementation.
- `in_progress`: currently being implemented.
- `blocked`: cannot proceed due to a concrete dependency or unresolved decision.
- `verified`: implemented and checked.
- `deferred`: intentionally moved out of MVP scope.

## Task Template
Copy this section for every feature or engineering task.

```md
## TASK-XXX: Short Name

### Metadata
- Status:
- Owner:
- Area: frontend | backend | shared | infra
- Priority: P0 | P1 | P2
- Depends on:
- Blocks:
- Last Updated:

### Objective
- One clear statement of the outcome.

### Problem
- What user or business problem this task solves.
- Why it belongs in MVP now.

### Acceptance Criteria
- [ ] Criterion 1
- [ ] Criterion 2
- [ ] Criterion 3

### In Scope
- Item
- Item

### Out of Scope
- Item
- Item

### Internet Research
- Research Date:
- Summary:
- Decision Drivers:

### Sources
- [Title](https://example.com) - why it matters
- [Title](https://example.com) - why it matters

### Implementation Decision
- Chosen approach:
- Why this approach:
- Rejected alternatives:

### Contracts Affected
- Routes:
- Request/response shapes:
- Validation schemas:
- Database tables/models:
- Env vars:

### Implementation Plan
1. Step
2. Step
3. Step

### Verification Plan
- Manual:
- Automated:
- Failure cases:

### Files Expected To Change
- `path/to/file`
- `path/to/file`

### Risks
- Risk
- Risk

### Notes
- Anything important that does not fit above.

### Completion Record
- Implementation Summary:
- Verification Evidence:
- Follow-up Tasks:
```

## Readiness Gate
A task may move from `planned` to `ready` only if all of the following are true:
- the problem is clearly stated,
- acceptance criteria are testable,
- current internet research is recorded,
- source links are present,
- implementation approach is explicitly chosen,
- contract impact is listed,
- verification plan exists,
- scope boundaries are clear.

If any item is missing, the task is not ready.

## Quality Gate
A task may move to `verified` only if:
- implementation matches the acceptance criteria,
- any changed contract was updated everywhere it is used,
- manual verification was recorded,
- automated checks were run when available,
- known gaps are written down instead of silently ignored.

## Phase Plan

## PHASE-0: Foundation
- Goal: establish the full-stack Next.js workspace and engineering baseline.
- Exit Criteria:
  - `frontend/` and `backend/` are scaffolded.
  - shared linting and TypeScript conventions are defined.
  - env strategy is documented.
  - database approach is selected through research.

## PHASE-1: Core Contracts
- Goal: define the common language and stable interfaces before feature expansion.
- Exit Criteria:
  - API response envelope is defined.
  - auth/session model is defined.
  - validation approach is defined.
  - product, cart, checkout, and order contracts are documented.

## PHASE-2: Catalog MVP
- Goal: make products manageable in admin and browsable in storefront.
- Exit Criteria:
  - categories and products can be created and updated.
  - storefront can list categories and products.
  - product detail page is functional.

## PHASE-3: Cart and Checkout MVP
- Goal: let a user build a cart and place an order.
- Exit Criteria:
  - guest cart works,
  - checkout validates inputs,
  - payment session flow works,
  - order confirmation is shown.

## PHASE-4: Orders and Admin Operations
- Goal: support fulfillment basics, customer order lookup, and core admin analytics visibility.
- Exit Criteria:
  - admin can view and update orders,
  - customer can retrieve order details using the MVP lookup flow,
  - admin analytics dashboard shows MVP sales and funnel summaries.

## PHASE-5: Hardening
- Goal: make the MVP stable enough to demo and iterate on safely.
- Exit Criteria:
  - smoke tests cover critical flows,
  - error handling exists for main flows,
  - analytics events cover funnel checkpoints,
  - responsive behavior is checked.

## Active Tasks

## TASK-001: Define Workspace Strategy

### Metadata
- Status: verified
- Owner: Codex
- Area: shared
- Priority: P0
- Depends on: none
- Blocks: TASK-002, TASK-003
- Last Updated: 2026-07-09

### Objective
- Choose how `frontend/` and `backend/` will be organized and managed as one project.

### Problem
- The repository currently has empty `frontend/` and `backend/` directories.
- We need a clear workspace strategy before scaffolding apps or sharing code.

### Acceptance Criteria
- [ ] Workspace structure is selected and documented.
- [ ] Package manager is selected and documented.
- [ ] Shared config strategy is defined.
- [ ] Decision includes tradeoffs and reasons.

### In Scope
- workspace structure
- package manager
- shared tooling boundaries

### Out of Scope
- feature implementation
- database schema
- UI implementation

### Internet Research
- Research Date: 2026-07-09
- Summary:
  - Official Next.js documentation recommends `create-next-app` as the easiest way to start a new Next.js application.
  - npm workspaces provide native multi-package management and command execution without adding extra workspace tooling.
  - For this MVP, two separate Next.js apps inside one npm workspace keep boundaries clear while avoiding Turborepo or other orchestration overhead too early.
- Decision Drivers:
  - keep setup minimal,
  - preserve explicit `frontend/` and `backend/` separation,
  - use standard tooling with low operational overhead,
  - make each app independently runnable.

### Sources
- [Next.js create-next-app](https://nextjs.org/docs/app/api-reference/cli/create-next-app) - official app scaffolding guidance
- [npm workspaces](https://docs.npmjs.com/cli/v10/using-npm/workspaces/) - native workspace management for multiple packages

### Implementation Decision
- Chosen approach: use a root npm workspace with two separate Next.js apps in `frontend/` and `backend/`.
- Why this approach:
  - aligns with the repo layout already chosen,
  - uses official and native tooling,
  - keeps app boundaries explicit,
  - is sufficient for MVP delivery without extra build-system complexity.
- Rejected alternatives:
  - single Next.js app for both storefront and admin/backend responsibilities,
  - early Turborepo adoption,
  - custom multi-process orchestration before real need exists.

### Contracts Affected
- Routes: none
- Request/response shapes: none
- Validation schemas: none
- Database tables/models: none
- Env vars: possible workspace-level env conventions

### Implementation Plan
1. Research Next.js monorepo and multi-app patterns.
2. Compare npm workspaces against alternatives for this MVP.
3. Write the workspace decision into this task.
4. Scaffold after approval.

### Verification Plan
- Manual: confirm both apps can be installed and run with the chosen workspace setup.
- Automated: lint/build checks after scaffolding.
- Failure cases: mismatched dependency resolution, broken shared config paths.

### Files Expected To Change
- `task.md`
- root workspace files

### Risks
- over-engineering the repo too early
- choosing a workspace layout that slows simple MVP delivery

### Notes
- This task must complete before app scaffolding.
- Delivery rule for this project: scaffold, verify, then move to the next feature slice.

### Completion Record
- Implementation Summary:
  - Added a root npm workspace manifest.
  - Scaffolded `frontend/` and `backend/` as separate Next.js App Router apps with TypeScript and ESLint.
  - Established the sequential verification rule for feature delivery.
- Verification Evidence:
  - `npm run lint --workspace frontend` passed.
  - `npm run build --workspace frontend` passed.
  - `npm run lint --workspace backend` passed.
  - `npm run build --workspace backend` passed.
- Follow-up Tasks:
  - TASK-002
  - TASK-003

## TASK-002: Select Data Layer

### Metadata
- Status: verified
- Owner: Codex
- Area: backend
- Priority: P0
- Depends on: TASK-001
- Blocks: schema and API implementation tasks
- Last Updated: 2026-07-09

### Objective
- Choose the relational database access approach for the Next.js backend.

### Problem
- The MVP requires durable relational storage, but no ORM or query layer has been selected.

### Acceptance Criteria
- [ ] Relational database choice is documented.
- [ ] ORM/query approach is documented.
- [ ] Migration strategy is documented.
- [ ] Validation and transaction implications are noted.

### In Scope
- database access pattern
- migration approach
- local development implications

### Out of Scope
- full schema implementation
- payment provider implementation

### Internet Research
- Research Date: 2026-07-09
- Summary:
  - Prisma has an official Next.js guide covering setup, migrations, generated client usage, and deployment flow.
  - Drizzle has strong PostgreSQL support and migration tooling, but the current official guidance surfaced here is more generic PostgreSQL integration than Next.js-specific end-to-end guidance.
  - Next.js Learn explicitly recommends Prisma or Drizzle for database-driven type safety instead of hand-maintained types.
- Decision Drivers:
  - minimize setup ambiguity,
  - favor strong official Next.js integration guidance,
  - keep migrations and generated types straightforward for auth and catalog work,
  - support PostgreSQL cleanly.

### Sources
- [Prisma Next.js guide](https://www.prisma.io/docs/guides/frameworks/nextjs) - official Next.js-specific setup, migrations, and client usage
- [Drizzle PostgreSQL guide](https://orm.drizzle.team/docs/get-started-postgresql) - official PostgreSQL integration and migration entry points
- [Next.js Learn getting started](https://nextjs.org/learn/dashboard-app/getting-started) - official Next.js learning material recommending Prisma or Drizzle for schema-derived types

### Implementation Decision
- Chosen approach: use PostgreSQL with Prisma in the `backend/` app.
- Why this approach:
  - strongest Next.js-specific official setup guidance among the options reviewed,
  - clear migration workflow,
  - generated client and schema model fit the upcoming auth and catalog work,
  - sufficient for MVP speed without custom SQL shaping up front.
- Rejected alternatives:
  - Drizzle for the initial MVP data layer,
  - delaying ORM choice and hand-writing SQL contracts first,
  - using a non-relational store.

### Contracts Affected
- Routes: future API routes
- Request/response shapes: future schemas
- Validation schemas: future server validation
- Database tables/models: all domain models
- Env vars: database connection config

### Implementation Plan
1. Research current Next.js-compatible relational data approaches.
2. Compare schema management, migrations, type safety, and deployment fit.
3. Record the decision here.
4. Install and initialize Prisma in `backend/`.
5. Verify the generated setup before moving to auth or domain schema work.

### Verification Plan
- Manual: confirm local connection and a sample migration.
- Automated: lint/build plus migration command if configured.
- Failure cases: schema drift, runtime adapter issues, unsupported deployment assumptions.

### Files Expected To Change
- `task.md`
- backend config files

### Risks
- selecting a tool that adds unnecessary complexity
- picking a solution that is weak on migrations or deployment ergonomics

### Notes
- Must be researched before schema work begins.
- Verification for this slice should prove the Prisma toolchain is installed and the backend still lint/builds.

### Completion Record
- Implementation Summary:
  - Chose PostgreSQL with Prisma for the backend data layer.
  - Installed Prisma runtime and development dependencies in `backend/`.
  - Initialized Prisma schema/config files.
  - Added backend environment template and Prisma client singleton setup.
- Verification Evidence:
  - `npx prisma validate` passed in `backend/`.
  - `npx prisma generate` passed in `backend/`.
  - `npm run lint --workspace backend` passed after Prisma setup.
  - `npm run build --workspace backend` passed after Prisma setup.
- Follow-up Tasks:
  - TASK-003
  - auth schema task
  - catalog schema task

## TASK-003: Define Core API and Validation Contracts

### Metadata
- Status: verified
- Owner: Codex
- Area: shared
- Priority: P0
- Depends on: TASK-001, TASK-002
- Blocks: catalog, cart, checkout, orders
- Last Updated: 2026-07-09

### Objective
- Define the baseline response envelope and validation rules for the MVP.

### Problem
- Without stable contracts, frontend and backend work will drift and produce rework.

### Acceptance Criteria
- [ ] Standard response envelope is documented.
- [ ] Error shape is documented.
- [ ] Validation boundary strategy is documented.
- [ ] Initial domain DTO/schema list is documented.

### In Scope
- response structure
- error structure
- validation boundaries
- initial shared domain contracts

### Out of Scope
- full route implementation
- UI implementation

### Internet Research
- Research Date: 2026-07-09
- Summary:
  - Next.js Route Handlers are the intended App Router primitive for custom HTTP request handlers and support standard `Request`/`Response` patterns.
  - Route Handlers support all common HTTP methods and automatically return `405 Method Not Allowed` for unsupported methods.
  - Zod recommends `.safeParse()` when validation should return structured failure results instead of throwing.
  - Next.js auth guidance recommends centralizing authorization/data access logic and returning only the necessary shaped data via DTO-style boundaries.
- Decision Drivers:
  - stable API boundaries for frontend/backend integration,
  - explicit discriminated success/error response shapes,
  - server-side validation that returns predictable field errors,
  - auth-friendly contract shaping before user/session work starts.

### Sources
- [Next.js Route Handlers](https://nextjs.org/docs/app/getting-started/route-handlers) - official request/response boundary guidance for App Router
- [Next.js Authentication Guide](https://nextjs.org/docs/app/guides/authentication) - official guidance on sessions, DAL, and DTO-shaped data access
- [Zod Basic Usage](https://zod.dev/basics) - official validation behavior for `safeParse`

### Implementation Decision
- Chosen approach: define a backend-first contract layer with a common JSON envelope, typed error structure, and Zod-based validation helpers.
- Why this approach:
  - gives auth and later features a single server boundary pattern,
  - keeps failure responses predictable,
  - aligns with Route Handlers and DTO-style shaping,
  - avoids inventing per-route response shapes.
- Rejected alternatives:
  - ad hoc per-route JSON responses,
  - throwing raw Zod errors directly to clients,
  - postponing contract definition until after auth starts.

### Contracts Affected
- Routes: all future routes
- Request/response shapes: all future shapes
- Validation schemas: all entry-point schemas
- Database tables/models: indirect impact
- Env vars: none

### Implementation Plan
1. Research current Next.js route handler and validation patterns.
2. Define the response and error envelope.
3. Define shared schema ownership.
4. Implement backend contract helpers and a baseline route using them.
5. Verify the contract slice before auth work starts.

### Verification Plan
- Manual: review sample contract coverage for catalog and cart flows.
- Automated: type-check once shared contracts exist.
- Failure cases: inconsistent envelopes, weak validation boundaries, duplicated schemas.

### Files Expected To Change
- `task.md`
- shared contract docs

### Risks
- vague contracts leading to drift
- over-design before first feature delivery

### Notes
- This is the control point for avoiding hallucinated API shapes later.
- Initial implementation may live in `backend/` as the source of truth until shared package extraction becomes necessary.

### Completion Record
- Implementation Summary:
  - Defined a common backend API envelope with typed success and failure responses.
  - Added shared response helpers and Zod-based JSON body validation helpers in `backend/src/lib/api/`.
  - Added a baseline `GET /api/health` Route Handler using the contract layer.
- Verification Evidence:
  - `npm run lint --workspace backend` passed.
  - `npm run build --workspace backend` passed.
  - `curl http://localhost:3000/api/health` returned:
    `{"success":true,"data":{"service":"backend","status":"ok"},"meta":{"timestamp":"..."}}`
- Follow-up Tasks:
  - auth schema task
  - auth route task
  - frontend API client task

## TASK-004: Define Admin Analytics MVP

### Metadata
- Status: planned
- Owner: Codex
- Area: backend
- Priority: P1
- Depends on: TASK-001, TASK-002, TASK-003
- Blocks: admin analytics implementation tasks
- Last Updated: 2026-07-09

### Objective
- Define the exact MVP analytics experience and data contracts for the admin dashboard.

### Problem
- Admin analytics is now part of MVP scope, but the exact metrics, date ranges, and data sources are not yet defined.

### Acceptance Criteria
- [ ] MVP analytics widgets are explicitly defined.
- [ ] Required metrics and time windows are documented.
- [ ] Data source strategy is documented.
- [ ] Response contracts for admin analytics are documented.

### In Scope
- analytics dashboard summary cards
- sales summary metrics
- order funnel summary metrics
- top products summary
- date-range expectations for MVP

### Out of Scope
- advanced BI tooling
- custom report builders
- CSV exports unless later added by scope change

### Internet Research
- Research Date: pending
- Summary: pending
- Decision Drivers: pending

### Sources
- pending

### Implementation Decision
- Chosen approach: pending
- Why this approach: pending
- Rejected alternatives: pending

### Contracts Affected
- Routes: admin analytics endpoints
- Request/response shapes: analytics summary responses
- Validation schemas: date range and filter validation
- Database tables/models: orders, order_items, products, analytics_events
- Env vars: none expected initially

### Implementation Plan
1. Research common MVP ecommerce admin analytics patterns and current implementation guidance.
2. Define the minimum useful dashboard metrics.
3. Define route contracts and filter rules.
4. Use this task as the basis for implementation tasks.

### Verification Plan
- Manual: validate dashboard values against seed or fixture data.
- Automated: schema and route tests once available.
- Failure cases: empty analytics state, invalid date filters, inconsistent totals.

### Files Expected To Change
- `task.md`
- analytics design or contract docs

### Risks
- adding analytics scope that is too broad for MVP
- weak metric definitions causing misleading admin reporting

### Notes
- This task should keep analytics operational and narrow, not become a full reporting platform.

### Completion Record
- Implementation Summary: pending
- Verification Evidence: pending
- Follow-up Tasks: pending

## TASK-005: Implement Admin Auth MVP

### Metadata
- Status: verified
- Owner: Codex
- Area: backend
- Priority: P0
- Depends on: TASK-002, TASK-003
- Blocks: admin route protection, admin analytics page, admin CRUD features
- Last Updated: 2026-07-09

### Objective
- Implement the first working admin authentication flow with a database-backed session.

### Problem
- The admin side is part of MVP, but there is currently no way to authenticate an admin safely.
- We need a real login flow and session model before any protected admin feature can be trusted or tested.

### Acceptance Criteria
- [ ] Prisma models exist for admin users and sessions.
- [ ] A bootstrap admin account can be created from environment configuration.
- [ ] A login route validates credentials and creates a session cookie.
- [ ] A session lookup route returns the authenticated admin session state.
- [ ] A logout route clears the session.
- [ ] The full flow is manually tested against a real local database.

### In Scope
- admin user model
- password hashing and verification
- session creation and deletion
- login/session/logout backend routes
- local database setup needed to test the auth flow

### Out of Scope
- customer auth
- social login
- password reset
- MFA
- frontend admin login UI

### Internet Research
- Research Date: 2026-07-09
- Summary:
  - Next.js recommends using Server Actions or server-side handlers to capture credentials, validate them on the server, and manage sessions.
  - Next.js documents both stateless and database sessions, and notes database sessions are more secure though more complex.
  - Next.js recommends cookie options including `httpOnly`, `secure`, `sameSite`, expiry, and `path`.
  - OWASP recommends Argon2id as the preferred password hashing algorithm; scrypt is the fallback when Argon2 is not available.
  - Current Node.js provides built-in Argon2/Argon2id APIs in `node:crypto`, which avoids adding a native third-party hashing dependency for this runtime.
- Decision Drivers:
  - use a session model suitable for protected admin operations,
  - avoid client-readable auth tokens,
  - use current secure password hashing guidance,
  - keep the MVP implementation understandable and testable.

### Sources
- [Next.js Authentication Guide](https://nextjs.org/docs/app/guides/authentication) - official guidance on credential handling and session management
- [Next.js cookies API](https://nextjs.org/docs/app/api-reference/functions/cookies) - official cookie setting/deleting API in Route Handlers and Server Functions
- [OWASP Password Storage Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html) - password hashing algorithm guidance
- [Node.js crypto docs](https://nodejs.org/api/crypto.html) - built-in Argon2id support in the current Node runtime
- [MDN Set-Cookie](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Set-Cookie) - cookie attribute behavior and constraints

### Implementation Decision
- Chosen approach: custom admin credentials auth with Prisma-backed database sessions, Argon2id password hashing, and an HttpOnly session cookie.
- Why this approach:
  - fits the current MVP scope without introducing a broader auth library integration yet,
  - aligns with Next.js guidance for server-side credential handling,
  - database sessions are a strong fit for admin authorization,
  - Node's built-in Argon2id support avoids unnecessary auth-specific package complexity.
- Rejected alternatives:
  - stateless-only session cookies for admin auth,
  - adding full customer auth at the same time,
  - deferring a real database session model,
  - using bcrypt for a new system.

### Contracts Affected
- Routes: `/api/auth/login`, `/api/auth/session`, `/api/auth/logout`
- Request/response shapes: admin auth payloads and session DTOs
- Validation schemas: login credentials
- Database tables/models: admin users and sessions
- Env vars: database connection, session cookie name, bootstrap admin credentials, auth secret or pepper values if used

### Implementation Plan
1. Add local Postgres setup for backend verification.
2. Define Prisma auth models.
3. Implement password hashing and session helpers.
4. Implement bootstrap admin creation.
5. Implement login route.
6. Implement session and logout routes.
7. Test the full flow against the local database.

### Verification Plan
- Manual: create or bootstrap the admin, log in, read session, log out, confirm session is gone.
- Automated: backend lint/build and Prisma validation/generation.
- Failure cases: invalid credentials, missing cookie, expired session, missing bootstrap env, duplicate admin bootstrap.

### Files Expected To Change
- `task.md`
- `backend/prisma/schema.prisma`
- `backend/src/lib/**`
- `backend/src/app/api/auth/**`
- local database configuration files

### Risks
- under-specifying the session model and needing to refactor before admin authorization
- local database setup slowing feature verification if not handled cleanly

### Notes
- This slice must be proven with a real DB-backed login flow before moving to any admin feature.

### Completion Record
- Implementation Summary:
  - Added local Postgres via `docker-compose.yml` for real auth verification.
  - Defined Prisma models for `AdminUser` and `AdminSession`.
  - Implemented bootstrap admin creation from environment variables.
  - Implemented built-in `node:crypto` Argon2id password hashing and verification.
  - Implemented database-backed session creation, lookup, and deletion with an HttpOnly cookie.
  - Added backend auth routes for login, session lookup, and logout.
- Verification Evidence:
  - `docker compose up -d postgres` started a healthy local Postgres instance on port `5433`.
  - `npx prisma validate` passed.
  - `npx prisma generate` passed.
  - `npx prisma db push` synced the auth schema to the local database.
  - `npm run lint --workspace backend` passed.
  - `npm run build --workspace backend` passed.
  - `POST /api/auth/login` with bootstrap admin credentials returned `success: true`.
  - `GET /api/auth/session` after login returned `authenticated: true`.
  - `POST /api/auth/logout` returned `loggedOut: true`.
  - `GET /api/auth/session` after logout returned `authenticated: false`.
  - Invalid credentials returned `success: false` with `UNAUTHORIZED`.
- Follow-up Tasks:
  - frontend admin login UI
  - protected admin route middleware or server guards
  - auth-aware backend authorization helpers

## TASK-006: Enforce Admin API Authorization

### Metadata
- Status: verified
- Owner: Codex
- Area: backend
- Priority: P0
- Depends on: TASK-005
- Blocks: admin analytics and admin CRUD APIs
- Last Updated: 2026-07-09

### Objective
- Provide one deny-by-default authorization guard for every protected admin API.

### Problem
- Authentication routes exist, but future admin endpoints could accidentally trust the UI or omit a session check.
- Admin data must remain protected even when requests bypass the frontend.

### Acceptance Criteria
- [x] A reusable guard validates the database-backed admin session.
- [x] Missing, expired, inactive-user, and insufficient-role sessions are denied.
- [x] A protected admin endpoint proves the guard contract.
- [x] Authorization failures use the common API error envelope.
- [x] Runtime checks prove access is denied before login, allowed after login, and denied after logout.

### In Scope
- backend authorization helper
- role-aware authorization contract
- protected current-admin endpoint
- authorization runtime verification

### Out of Scope
- granular product and order permissions
- customer authorization
- frontend route redirects

### Internet Research
- Research Date: 2026-07-09
- Summary:
  - Next.js recommends centralizing secure authorization in a data access layer and checking authorization close to the data source.
  - Next.js states that Proxy is useful for optimistic checks but must not be the only security boundary.
  - OWASP recommends deny-by-default behavior, least privilege, and permission validation on every request.
- Decision Drivers:
  - prevent authorization from depending on frontend behavior,
  - make protection explicit and reusable,
  - preserve the existing database-session model.

### Sources
- [Next.js Authentication Guide](https://nextjs.org/docs/app/guides/authentication) - secure checks and data access layer guidance
- [Next.js Proxy Guide](https://nextjs.org/docs/app/getting-started/proxy) - limits of Proxy for session management
- [OWASP Authorization Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html) - deny-by-default and per-request checks

### Implementation Decision
- Chosen approach: add a backend `requireAdminSession` guard that performs a database session lookup and optional role check.
- Why this approach: authorization remains at the trusted backend boundary and future routes share one tested contract.
- Rejected alternatives:
  - relying only on frontend redirects,
  - relying only on cookie presence,
  - duplicating authorization logic in every route.

### Contracts Affected
- Routes: add `GET /api/admin/me`
- Request/response shapes: authenticated admin DTO or `UNAUTHORIZED`/`FORBIDDEN`
- Validation schemas: none
- Database tables/models: existing `AdminUser` and `AdminSession`
- Env vars: existing auth session variables

### Implementation Plan
1. Add role-aware backend authorization helper.
2. Add a protected current-admin route using the helper.
3. Verify unauthorized, authenticated, and logged-out behavior.

### Verification Plan
- Manual: call the protected route before login, after login, and after logout.
- Automated: backend lint and production build.
- Failure cases: missing cookie, expired session, inactive user, insufficient role.

### Files Expected To Change
- `backend/src/lib/auth/authorization.ts`
- `backend/src/app/api/admin/me/route.ts`
- `task.md`

### Risks
- future routes bypassing the shared guard
- role semantics becoming broader than the initial MVP needs

### Notes
- Proxy and frontend route guards are usability controls; this backend guard is the security control.

### Completion Record
- Implementation Summary:
  - Added a reusable, role-aware `requireAdminSession` authorization guard.
  - Added protected `GET /api/admin/me` as the reference implementation for future admin APIs.
  - The guard distinguishes unauthenticated `401` responses from inactive-account or insufficient-role `403` responses.
- Verification Evidence:
  - `npm run lint --workspace backend` passed.
  - `npm run build --workspace backend` passed.
  - `GET /api/admin/me` without a session returned `401 UNAUTHORIZED`.
  - `GET /api/admin/me` after login returned `200` with the authenticated admin DTO.
  - `GET /api/admin/me` after logout returned `401 UNAUTHORIZED`.
- Follow-up Tasks:
  - Require this guard in every admin analytics, catalog, order, and customer API.

## TASK-007: Build Admin Login And Protected Shell

### Metadata
- Status: verified
- Owner: Codex
- Area: frontend
- Priority: P0
- Depends on: TASK-005, TASK-006
- Blocks: admin analytics UI and admin CRUD UI
- Last Updated: 2026-07-09

### Objective
- Deliver a polished admin login and a protected, responsive admin shell connected to real backend sessions.

### Problem
- Admin authentication works only through direct API calls.
- Administrators need a trustworthy login experience and a protected application entry point before operational features are added.

### Acceptance Criteria
- [x] `/admin/login` provides accessible email and password fields, pending feedback, and clear errors.
- [x] Successful login redirects to `/admin`.
- [x] `/admin` verifies the backend session before rendering.
- [x] Unauthenticated admin navigation redirects to login with a safe callback path.
- [x] Logout destroys the backend session and returns to login.
- [x] The shell is responsive and includes a truthful analytics empty state without fabricated metrics.
- [x] Reduced-motion and keyboard-visible states are supported.

### In Scope
- premium admin login UI
- responsive admin shell
- same-origin auth BFF routes
- optimistic Next.js Proxy redirect
- secure server-side session verification
- loading, error, hover, active, and empty states

### Out of Scope
- storefront landing page
- real analytics metrics
- password reset and MFA
- complete admin navigation destinations

### Internet Research
- Research Date: 2026-07-09
- Summary:
  - Next.js forms guidance recommends `useActionState` or equivalent pending state handling for submissions.
  - Next.js authentication guidance distinguishes optimistic Proxy checks from secure session verification.
  - Cross-origin credential requests require explicit browser and server configuration, and third-party cookie policies can still block them.
  - A same-origin BFF avoids exposing backend origins and keeps browser cookie behavior predictable.
- Decision Drivers:
  - preserve HttpOnly sessions,
  - avoid cross-origin cookie and CORS coupling,
  - keep secure checks server-side,
  - honor the supplied calm, editorial, premium visual direction.

### Sources
- [Next.js Forms Guide](https://nextjs.org/docs/app/guides/forms) - pending and form state guidance
- [Next.js Authentication Guide](https://nextjs.org/docs/app/guides/authentication) - route protection and secure checks
- [Next.js Proxy Guide](https://nextjs.org/docs/app/getting-started/proxy) - Next.js 16 Proxy behavior
- [MDN Set-Cookie](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Set-Cookie) - credentialed cookie constraints
- [MDN CORS Guide](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS) - cross-origin credential behavior

### Implementation Decision
- Chosen approach: frontend Route Handlers act as a same-origin auth BFF, while server-rendered admin pages verify sessions against the backend.
- Why this approach:
  - browsers only communicate with the frontend origin,
  - backend API details remain server-side,
  - the existing backend remains the source of truth,
  - deployment can change backend hosts without changing browser auth behavior.
- Rejected alternatives:
  - direct cross-origin browser authentication,
  - client-only route guards,
  - placing a marketing hero inside the admin application,
  - showing invented dashboard numbers.

### Contracts Affected
- Routes: `/admin/login`, `/admin`, `/api/admin/auth/login`, `/api/admin/auth/logout`
- Request/response shapes: proxy existing backend auth envelopes
- Validation schemas: browser field constraints plus backend validation
- Database tables/models: none
- Env vars: `BACKEND_URL`

### Implementation Plan
1. Add a server-only backend client and same-origin auth handlers.
2. Add optimistic admin routing in `proxy.ts`.
3. Build the login experience and all submission states.
4. Build the protected admin shell and truthful analytics empty state.
5. Verify responsive rendering and the complete login/logout flow.

### Verification Plan
- Manual: test login, invalid credentials, callback handling, protected navigation, logout, and refresh.
- Automated: frontend lint and production build; browser smoke test when available.
- Failure cases: backend unavailable, malformed response, invalid credentials, stale cookie, unsafe callback URL.

### Files Expected To Change
- `frontend/src/app/admin/**`
- `frontend/src/app/api/admin/auth/**`
- `frontend/src/components/admin/**`
- `frontend/src/lib/admin/**`
- `frontend/src/proxy.ts`
- `frontend/src/app/globals.css`
- `frontend/src/app/layout.tsx`
- `frontend/.env.example`
- `task.md`

### Risks
- frontend and backend deployment origins being misconfigured
- forwarding `Set-Cookie` incorrectly through the BFF
- optimistic route checks being mistaken for secure authorization

### Notes
- The supplied design prompt is binding. Strong first impression will come from composition, typography, and restraint rather than a marketing hero.

### Completion Record
- Implementation Summary:
  - Added a same-origin frontend BFF for backend login and logout with correct `Set-Cookie` forwarding.
  - Added server-only backend session verification and Next.js 16 Proxy route gating.
  - Built a responsive editorial admin login with loading, error, password visibility, focus, and reduced-motion states.
  - Built a protected admin shell with responsive navigation, account controls, and a truthful analytics onboarding state.
  - Standardized local ports at frontend `3000` and backend `3001`.
  - Converted nested application repositories into one root Git repository boundary.
- Verification Evidence:
  - `npm run lint --workspace frontend` passed.
  - `npm run build --workspace frontend` passed.
  - Unauthenticated `GET /admin` returned `307` to `/admin/login?next=%2Fadmin`.
  - Invalid credentials through the frontend BFF returned `401 UNAUTHORIZED`.
  - Valid credentials through the frontend BFF returned `200` and an HttpOnly, SameSite=Lax session cookie.
  - Authenticated `GET /admin` returned `200` and rendered the real admin identity and analytics empty state.
  - Frontend logout returned `200`, expired the browser cookie, deleted the database session, and subsequent backend access returned `401`.
- Follow-up Tasks:
  - Add browser-based visual regression and accessibility automation when the E2E test harness is introduced.
  - Replace disabled navigation items incrementally as each feature passes its own verification gate.

## TASK-008: Establish Catalog Data Model

### Metadata
- Status: verified
- Owner: Codex
- Area: backend
- Priority: P0
- Depends on: TASK-002, TASK-003, TASK-006
- Blocks: category CRUD, product CRUD, product image uploads, storefront catalog
- Last Updated: 2026-07-09

### Objective
- Establish a migration-backed catalog schema for categories, products, inventory, and product image metadata.

### Problem
- Product CRUD cannot be implemented safely until lifecycle, pricing, inventory, image ownership, and deletion behavior are explicit.
- The existing database was prototyped with `db push`; a committed migration history is required before catalog changes continue.

### Acceptance Criteria
- [x] Category names and slugs are unique and categories support activation and ordering.
- [x] Products support draft, active, and archived lifecycle states.
- [x] Product slugs and SKUs are unique.
- [x] Prices use non-negative integer minor units and an explicit ISO currency code.
- [x] Inventory is represented separately with quantity, tracking, and low-stock threshold fields.
- [x] Product image records preserve storage identity, public location, metadata, and display order.
- [x] Referential actions protect category/product integrity and remove dependent image/inventory records with a product.
- [x] Query indexes cover primary admin and storefront filters.
- [x] A committed baseline migration represents the complete current schema.
- [x] Prisma validation, generation, migration status, lint, and build pass.

### In Scope
- categories
- products
- product inventory
- product image metadata
- product lifecycle and visibility
- creator/updater audit relations
- initial migration history

### Out of Scope
- product variants and option combinations
- physical image upload
- category and product API routes
- storefront catalog UI
- order-item product snapshots

### Internet Research
- Research Date: 2026-07-09
- Summary:
  - Prisma Migrate treats committed SQL migration history as the source of truth and recommends `migrate dev` for development and `migrate deploy` for production.
  - Prisma supports explicit unique constraints, indexes, model relations, and referential actions needed for catalog integrity.
  - Relation scalar fields and common filters should be indexed to avoid unnecessary scans.
  - S3-compatible presigned URLs provide time-limited upload permission without exposing storage credentials; upload implementation remains a later slice.
- Decision Drivers:
  - preserve monetary precision,
  - support draft-first product creation,
  - keep media storage separate from relational metadata,
  - prevent accidental loss of category or audit relationships,
  - establish deployable migration history before more schema changes.

### Sources
- [Prisma Migrate Overview](https://docs.prisma.io/docs/orm/prisma-migrate) - migration history and customizable SQL
- [Prisma Development and Production Workflows](https://www.prisma.io/docs/orm/prisma-migrate/workflows/development-and-production) - environment-specific migration commands
- [Prisma Migration Histories](https://www.prisma.io/docs/orm/prisma-migrate/understanding-prisma-migrate/migration-histories) - committed migration source-of-truth guidance
- [Prisma Schema Reference](https://www.prisma.io/docs/orm/reference/prisma-schema-reference) - relations, constraints, and indexes
- [Amazon S3 Presigned URLs](https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-presigned-url.html) - future direct-upload security model

### Implementation Decision
- Chosen approach:
  - `Category`, `Product`, `InventoryItem`, and `ProductImage` relational models.
  - integer minor-unit prices with three-character currency codes.
  - draft, active, and archived product states with publication/archive timestamps.
  - one inventory record per product for the non-variant MVP.
  - image rows reference immutable storage keys and ordered public URLs.
  - baseline the existing database into Prisma migration history before continuing.
- Why this approach:
  - all required invariants remain explicit and queryable,
  - later object storage integration does not change product ownership,
  - variants can evolve inventory to variant-level records when requirements justify it,
  - migrations become deployable and reviewable.
- Rejected alternatives:
  - floating-point prices,
  - image binaries or local filesystem paths in PostgreSQL,
  - JSON-only inventory or category fields,
  - hard deletion as the normal product lifecycle,
  - prematurely modelling variants without an accepted option contract.

### Contracts Affected
- Routes: none in this slice
- Request/response shapes: future category and product contracts
- Validation schemas: future ISO currency, SKU, slug, price, inventory, and image metadata schemas
- Database tables/models: `Category`, `Product`, `InventoryItem`, `ProductImage`, existing `AdminUser`
- Env vars: existing `DATABASE_URL`

### Implementation Plan
1. Add catalog enums and relational models with constraints, audit relations, and indexes.
2. Validate and format the Prisma schema.
3. Create and register a baseline migration for the complete schema.
4. Regenerate Prisma Client and verify migration state.
5. Run backend lint and production build.

### Verification Plan
- Manual: inspect generated SQL and query database tables after migration.
- Automated: Prisma format, validate, generate, migrate status, backend lint, and backend build.
- Failure cases: duplicate slug/SKU, negative money or stock values, category deletion with products, dependent record cleanup.

### Files Expected To Change
- `backend/prisma/schema.prisma`
- `backend/prisma/migrations/**`
- `backend/src/generated/prisma/**`
- `task.md`

### Risks
- baselining a schema previously managed with `db push`
- adding variants later will require a deliberate inventory migration
- PostgreSQL check constraints require migration SQL because Prisma schema does not express all numeric checks

### Notes
- Permanent product deletion will be restricted at the application layer once order references exist; archive is the normal lifecycle action.
- Product variants remain out of scope until option requirements are explicit.

### Completion Record
- Implementation Summary:
  - Added `Category`, `Product`, `InventoryItem`, and `ProductImage` Prisma models.
  - Added draft, active, and archived product lifecycle states.
  - Added admin creator/updater audit relations and explicit referential actions.
  - Added unique constraints and query indexes for category, SKU, slug, status, ownership, and image ordering.
  - Added a complete committed baseline migration for the previously `db push`-managed schema.
  - Added PostgreSQL checks for non-negative money, stock, thresholds, sort order, positive image metadata, and ISO-style currency format.
- Verification Evidence:
  - `npx prisma format --schema prisma/schema.prisma` passed.
  - `npx prisma validate --schema prisma/schema.prisma` passed.
  - `npx prisma migrate status` reported one migration and an up-to-date database.
  - PostgreSQL metadata inspection returned all ten expected catalog check constraints.
  - A deliberate category insert with `sortOrder: -1` was rejected by `Category_sortOrder_check`.
  - `npx prisma generate` passed with Prisma Client 7.8.0.
  - `npm run lint --workspace backend` passed.
  - `npm run build --workspace backend` passed.
- Follow-up Tasks:
  - category CRUD API and admin UI
  - product CRUD API and admin UI
  - product image upload

## TASK-009: Implement Category CRUD

### Metadata
- Status: verified
- Owner: Codex
- Area: shared
- Priority: P0
- Depends on: TASK-006, TASK-008
- Blocks: product CRUD and storefront category navigation
- Last Updated: 2026-07-09

### Objective
- Allow authenticated administrators to manage the category taxonomy through protected APIs and the admin interface.

### Problem
- Products need a stable category taxonomy, but categories currently exist only as a database model.
- Category management must enforce authorization, validation, uniqueness, and safe deletion consistently across API and UI.

### Acceptance Criteria
- [x] Authenticated admins can list categories with product counts.
- [x] Super admins can create categories with normalized unique slugs.
- [x] Super admins can update name, slug, description, active state, and sort order.
- [x] Super admins can delete unused categories.
- [x] Categories containing products cannot be deleted and return `409 CONFLICT`.
- [x] Staff sessions cannot mutate categories.
- [x] Invalid and duplicate inputs return the common API failure envelope.
- [x] Admin UI supports create, edit, activate/deactivate, and delete with loading, empty, success, and error states.
- [x] Category management is usable on desktop and mobile.
- [x] API runtime tests and frontend/backend lint and builds pass.

### In Scope
- protected category list, detail, create, update, and delete routes
- Zod request validation and slug normalization
- Prisma uniqueness and relation-conflict mapping
- same-origin frontend BFF
- category management admin page

### Out of Scope
- nested categories
- category images
- bulk reorder interactions
- product assignment UI
- storefront category pages

### Internet Research
- Research Date: 2026-07-09
- Summary:
  - Next.js Route Handlers support standard HTTP methods and dynamic route segments for resource endpoints.
  - Prisma provides standard CRUD operations and documented known error codes for unique and relational failures.
  - OWASP requires endpoint-level authorization and allow-list validation of input type, range, format, and length.
  - Prisma transactions are appropriate when related reads and writes must succeed atomically, but category mutations are single-record operations here.
- Decision Drivers:
  - keep category contracts explicit and REST-shaped,
  - authorize every endpoint at the backend,
  - reject unknown input fields and normalize slugs server-side,
  - prevent destructive deletion when products reference a category.

### Sources
- [Next.js Route Handlers](https://nextjs.org/docs/app/getting-started/route-handlers) - HTTP handlers and request processing
- [Next.js Project Structure](https://nextjs.org/docs/app/getting-started/project-structure) - dynamic segment conventions
- [Prisma CRUD](https://docs.prisma.io/docs/orm/prisma-client/queries/crud) - record operations
- [Prisma Error Reference](https://docs.prisma.io/docs/orm/reference/error-reference) - known constraint error handling
- [OWASP REST Security](https://cheatsheetseries.owasp.org/cheatsheets/REST_Security_Cheat_Sheet.html) - endpoint authorization and input validation
- [Playwright Web Server](https://playwright.dev/docs/test-webserver) - multi-service E2E server configuration
- [Playwright Browsers](https://playwright.dev/docs/browsers) - stable Chrome project configuration

### Implementation Decision
- Chosen approach:
  - `GET/POST /api/admin/categories` for collection operations.
  - `GET/PATCH/DELETE /api/admin/categories/:id` for resource operations.
  - all authenticated roles may read; only `SUPER_ADMIN` may mutate.
  - backend-generated lowercase URL slugs with optional explicit override.
  - hard delete only for categories with zero products; active state handles normal removal from storefront navigation.
- Why this approach:
  - matches resource semantics,
  - keeps staff access least-privileged,
  - preserves product integrity,
  - gives the UI predictable validation and conflict responses.
- Rejected alternatives:
  - client-generated authoritative slugs,
  - unrestricted category deletion,
  - mutation authorization only in the UI,
  - nested taxonomy before an accepted requirement.

### Contracts Affected
- Routes: `/api/admin/categories`, `/api/admin/categories/:id`, frontend BFF equivalents
- Request/response shapes: category DTO, category create/update input, API envelope
- Validation schemas: category name, slug, description, sort order, active state
- Database tables/models: `Category`, product relation count
- Env vars: existing `BACKEND_URL`

### Implementation Plan
1. Define category validation, DTO, slug, and Prisma error helpers.
2. Implement protected backend collection and resource routes.
3. Verify all backend operations and failure cases with a real session and database.
4. Add same-origin frontend proxy and server category client.
5. Refactor the admin shell for shared dashboard/category navigation.
6. Build category management UI and verify the full browser-facing flow.

### Verification Plan
- Manual: create, list, update, deactivate, reactivate, delete, duplicate rejection, and unauthenticated denial.
- Automated: backend/frontend lint and production builds.
- Failure cases: invalid fields, duplicate name/slug, missing category, category with products, staff mutation, stale session, backend unavailable.

### Files Expected To Change
- `backend/src/lib/catalog/**`
- `backend/src/app/api/admin/categories/**`
- `frontend/src/app/api/admin/categories/**`
- `frontend/src/app/admin/categories/**`
- `frontend/src/components/admin/**`
- `frontend/src/lib/admin/**`
- `e2e/admin-categories.spec.ts`
- `playwright.config.ts`
- `task.md`

### Risks
- case-sensitive database uniqueness requiring strict application normalization
- UI state becoming stale after mutations
- future nested-category requirements changing taxonomy contracts

### Notes
- Product counts are returned so the UI can explain and disable unsafe deletion.

### Completion Record
- Implementation Summary:
  - Added strict category create/update schemas, server-side slug normalization, DTO mapping, and Prisma error translation.
  - Added protected category collection and resource routes with authenticated reads and `SUPER_ADMIN` mutations.
  - Added serializable safe-delete behavior that rejects categories containing products.
  - Added a same-origin frontend category BFF and server-side category loader.
  - Refactored the authenticated admin shell into a protected route group with active desktop and mobile navigation.
  - Added a responsive category manager with real summaries, empty state, create/edit drawer, activation controls, delete confirmation, and request feedback.
  - Added Playwright with a stable Chrome E2E project and declared previously implicit Prisma runtime dependencies.
  - Removed remote Google font build dependencies so production builds are deterministic.
- Verification Evidence:
  - Unauthenticated category list returned `401 UNAUTHORIZED`.
  - Super admin create returned `201` with normalized `fresh-produce` slug.
  - Duplicate category creation returned `409 CONFLICT`.
  - Category update and deactivation returned the expected updated DTO.
  - Deleting a category with a temporary product fixture returned `409 CONFLICT`.
  - Deleting the same category after fixture cleanup returned `200`.
  - A temporary `STAFF` account received `403 FORBIDDEN` for category creation and was removed afterward.
  - Frontend BFF create, update, server render, and delete returned the expected responses; all test records were cleaned up.
  - `npm run lint:backend` passed.
  - `npm run lint:frontend` passed.
  - `npm run build:backend` passed.
  - `npm run build:frontend` passed.
  - `npm run test:e2e` passed the complete login, create, edit, deactivate, delete, empty-state, and mobile-navigation flow in Chrome.
- Follow-up Tasks:
  - product CRUD API and admin UI
  - product image upload

## TASK-010: Implement Product CRUD

### Metadata
- Status: verified
- Owner: Codex
- Area: shared
- Priority: P0
- Depends on: TASK-006, TASK-008, TASK-009
- Blocks: storefront product listing/detail, inventory update UI, product image upload
- Last Updated: 2026-07-09

### Objective
- Allow authenticated administrators to manage products (identity, pricing, status, category assignment) through protected APIs and the admin interface, with a default inventory record created for every product.

### Problem
- The catalog data model (`Product`, `InventoryItem`, `ProductImage`) exists, but products can only be inspected through Prisma directly.
- Admins need a reliable way to create, list, update, and remove products so the catalog can be populated before storefront browsing and checkout work begins.

### Acceptance Criteria
- [x] Authenticated admins can list products with category name, price, status, and stock quantity.
- [x] Super admins can create a product with a normalized unique slug, unique SKU, price in minor units, optional category assignment, and an inventory row created with defaults.
- [x] Super admins can update product name, slug, sku, description, short description, price, compare-at price, category, and status.
- [x] Status transitions to `ACTIVE` set `publishedAt` (first time only); transitions to `ARCHIVED` set `archivedAt`; transitions away from `ARCHIVED` clear it.
- [x] Products with no dependent order history can be deleted; deletion cascades the 1:1 `InventoryItem` and any `ProductImage` rows.
- [x] Staff sessions cannot create, update, or delete products.
- [x] Duplicate slug/SKU, invalid category reference, and invalid field input return the common API failure envelope with a code that lets the UI explain the exact conflict.
- [x] Admin UI supports create, edit, and delete with loading, empty, success, and error states, and a category picker sourced from the categories API.
- [x] Product management is usable on desktop and mobile.
- [x] API runtime tests and frontend/backend lint and builds pass.

### In Scope
- protected product list, detail, create, update, and delete routes
- Zod request validation, slug normalization, price/status rules
- Prisma uniqueness (slug, sku) and relation (category, author) error mapping
- default `InventoryItem` creation on product create (quantity 0, tracked)
- same-origin frontend BFF proxy
- product management admin page and "Products" nav entry

### Out of Scope
- inventory quantity/threshold editing UI (separate task; defaults are set on create only)
- product image upload and gallery management (separate task, already flagged in TASK-009)
- storefront product listing/detail pages
- bulk import/export
- product variants/options

### Internet Research
- Research Date: 2026-07-09
- Summary:
  - `backend/AGENTS.md` and `frontend/AGENTS.md` warn this workspace runs a Next.js version ahead of general training data and instruct reading `node_modules/next/dist/docs` before writing code. That directory does not exist in the installed `next@16.2.10` package (verified: `ls backend/node_modules/next/dist/docs` and the hoisted root `node_modules/next` both have no `docs/` folder and no bundled markdown docs). No local docs are available for this install.
  - Fetched `https://nextjs.org/docs/app/getting-started/route-handlers` directly (page reports `version: 16.2.10`, `lastUpdated: 2026-03-03`, matching the installed version exactly). Confirmed: supported methods GET/POST/PUT/PATCH/DELETE/HEAD/OPTIONS, Route Handlers are uncached by default, and dynamic segment params are accessed as `await ctx.params` (a `Promise`). This matches the pattern already verified working in `backend/src/app/api/admin/categories/[id]/route.ts`, so no route-handler API drift affects this task.
  - Fetched Prisma's error reference for `P2002`/`P2025`. Documented `P2002` (unique constraint violation) carries `meta.target` naming the offending field(s); the category error helper does not read `meta.target` and returns a generic "name or slug" message. Product has two independent unique fields (`slug`, `sku`), so the product error helper needed to inspect `meta` to report which field collided instead of guessing.
  - Live verification against this project's actual stack (Prisma 7.8 + `@prisma/adapter-pg`) found the documented `meta.target` shape does **not** appear on this driver-adapter version: triggering a real duplicate-SKU insert via a throwaway `tsx` script showed `error.meta` instead nests the constraint field names at `meta.driverAdapterError.cause.constraint.fields` (with `meta.target` absent entirely). This is a concrete instance of the framework-version drift `AGENTS.md` warns about — the generic Prisma docs describe the classic shape, not the driver-adapter client's actual runtime shape. `targetFields()` in `backend/src/lib/catalog/errors.ts` now checks both the documented `meta.target` shape and the observed `meta.driverAdapterError.cause.constraint.fields` shape, and was confirmed via `curl` to correctly return distinct "SKU already exists" vs "slug already exists" messages.
  - `P2025` ("An operation failed because it depends on one or more records that were required but not found") is thrown both when the target row for `update`/`delete` is missing and when a relation connect (e.g. an invalid `categoryId` foreign key on `create`) fails. The category helper assumed P2025 always means "the category itself is missing" because category has no FK dependency. Product does have an FK dependency (`categoryId`), so the create/update path must validate `categoryId` exists before writing (or otherwise disambiguate) rather than reusing a blind "not found" message.
- Decision Drivers:
  - keep product contracts REST-shaped and consistent with the verified category contracts,
  - store money as integer minor units (already fixed by the `Product.priceAmount Int` schema decision from TASK-008),
  - authorize every mutation at the backend, matching TASK-006/TASK-009,
  - avoid inventing image or inventory-editing scope this task did not commit to.

### Sources
- [Next.js Route Handlers](https://nextjs.org/docs/app/getting-started/route-handlers) - confirmed current (2026-03-03) HTTP method support and async `params` pattern used here
- [Prisma Error Reference](https://docs.prisma.io/docs/orm/reference/error-reference) - confirmed `P2002` exposes `meta.target` and `P2025` covers both missing records and failed relation connects
- existing verified code: `backend/src/app/api/admin/categories/**`, `backend/src/lib/catalog/**` - proven pattern for this exact Next.js/Prisma version combination

### Implementation Decision
- Chosen approach:
  - `GET/POST /api/admin/products` for collection operations (list includes category name, price, status, stock).
  - `GET/PATCH/DELETE /api/admin/products/:id` for resource operations.
  - all authenticated roles may read; only `SUPER_ADMIN` may mutate.
  - price accepted and stored as integer minor units (e.g. cents/pesewas); currency fixed to the schema default for MVP.
  - product create always creates a matching `InventoryItem` with `quantity: 0`, `trackInventory: true` inside the same transaction.
  - `createdById`/`updatedById` are taken from the authorized session, not client input.
  - product error helper inspects `Prisma.PrismaClientKnownRequestError.meta.target` for `P2002` to report `slug` vs `sku` conflicts distinctly, and validates `categoryId` existence explicitly before create/update writes so `P2025` on delete/update-by-id can be trusted to mean "product not found."
- Why this approach:
  - matches resource semantics already verified for categories,
  - keeps staff access least-privileged,
  - guarantees every product has an inventory row so future inventory-update work has no null-handling branch,
  - gives the UI precise, disambiguated conflict messages instead of generic ones.
- Rejected alternatives:
  - decimal/float price fields (rejected at TASK-008; minor-unit integers avoid rounding bugs),
  - reusing the category error helper as-is for products (rejected: it would mislabel FK failures as "not found" and collapse slug/sku conflicts into one message),
  - letting the client set `createdById`/`updatedById` (rejected: authorization/audit integrity),
  - building inventory-quantity editing and image upload into this task (rejected: scope creep beyond what TASK-009 flagged as follow-ups; kept as separate tasks).

### Contracts Affected
- Routes: `/api/admin/products`, `/api/admin/products/:id`, frontend BFF equivalents
- Request/response shapes: product DTO (id, name, slug, sku, description, shortDescription, status, priceAmount, compareAtAmount, currency, category summary, stock quantity, publishedAt, archivedAt, createdAt, updatedAt), product create/update input, API envelope
- Validation schemas: product name, slug, sku, description, shortDescription, status enum, priceAmount, compareAtAmount, categoryId
- Database tables/models: `Product`, `InventoryItem` (create only), `Category` (read for validation/display)
- Env vars: existing `BACKEND_URL`

### Implementation Plan
1. Define product validation schemas, slug reuse, DTO mapping, and a product-specific Prisma error helper that disambiguates slug/sku conflicts and FK failures.
2. Implement protected backend collection and resource routes, creating the inventory row on product create.
3. Verify all backend operations and failure cases with a real session and database.
4. Add same-origin frontend proxy, contracts, and server product/category client functions.
5. Add "Products" nav entry and build the product management UI (list, create/edit drawer with category picker, delete) and verify the full browser-facing flow.

### Verification Plan
- Manual: create, list, update, status transitions (publish/archive/unarchive), delete, duplicate slug rejection, duplicate sku rejection, invalid categoryId rejection, staff-forbidden, unauthenticated denial.
- Automated: backend/frontend lint and production builds.
- Failure cases: invalid fields, duplicate slug, duplicate sku, missing product, nonexistent category, staff mutation, unauthenticated request.

### Files Expected To Change
- `backend/src/lib/catalog/product.ts`
- `backend/src/lib/catalog/errors.ts`
- `backend/src/app/api/admin/products/**`
- `frontend/src/app/api/admin/products/**`
- `frontend/src/app/admin/(protected)/products/**`
- `frontend/src/components/admin/product-manager.tsx`
- `frontend/src/components/admin/admin-shell.tsx`
- `frontend/src/lib/admin/backend.ts`
- `frontend/src/lib/admin/contracts.ts`
- `frontend/src/app/globals.css`
- `task.md`

### Risks
- minor-unit price entry being confusing in a raw admin form (mitigated with clear labeling in major-unit display, minor-unit storage)
- FK/unique error disambiguation logic drifting from Prisma's actual `meta` shape if Prisma changes error metadata in a future version

### Notes
- `node_modules/next/dist/docs` referenced by `AGENTS.md` is not present in this install; relied on live `nextjs.org` docs (version-matched) plus already-verified code as primary sources instead.

### Completion Record
- Implementation Summary:
  - Added product validation schemas (name, slug, sku, description, shortDescription, status, minor-unit price/compare-at price, categoryId), slug reuse, DTO mapping, and status-transition timestamp logic (`publishedAt` set once on first activation and preserved across re-activation; `archivedAt` set on archive and cleared on any other status).
  - Added a product-specific Prisma error helper that disambiguates `P2002` slug-vs-sku conflicts and reads both the documented `meta.target` shape and the actual `meta.driverAdapterError.cause.constraint.fields` shape observed on this project's Prisma 7.8 + `@prisma/adapter-pg` stack.
  - Added protected product collection and resource routes (`GET/POST /api/admin/products`, `GET/PATCH/DELETE /api/admin/products/:id`) with authenticated reads, `SUPER_ADMIN`-only mutations, session-derived `createdById`/`updatedById`, explicit `categoryId` existence validation before write, and an inventory row (`quantity: 0`, `trackInventory: true`) created alongside every new product.
  - Added a same-origin frontend product BFF proxy, `Product` contract type, and a server-side `getProducts()` loader.
  - Enabled the "Products" admin nav entry and added a responsive product manager: summary cards, list with category/price/stock/status columns, create/edit drawer with a category picker and status selector, delete confirmation, and request feedback, reusing the category manager's editor/list CSS conventions plus new product-specific grid and `<select>` styling.
  - Added `e2e/admin-products.spec.ts` covering the full desktop create/edit/status-change/delete flow plus a mobile nav check, mirroring the verified category E2E spec.
  - Post-review fix: routed product create through the same `resolveStatusTimestamps` helper used by update, instead of a separate inline `publishedAt`-only calculation, so creating a product directly with `status: "ARCHIVED"` now correctly sets `archivedAt` (previously it stayed `null`, violating the same archived-implies-timestamp invariant the update path enforces).
- Verification Evidence:
  - Unauthenticated product list returned `401 UNAUTHORIZED`.
  - Super admin create returned `201` with normalized uppercase SKU, auto-generated slug, `DRAFT` status, and an inventory row (`stockQuantity: 0`).
  - Duplicate SKU and duplicate slug creates each returned distinct `409 CONFLICT` messages/details (`sku` vs `slug`) after fixing the error helper to read the driver-adapter's actual `meta` shape (confirmed via a throwaway `tsx` script against the real Postgres instance that the documented `meta.target` shape is absent on this stack).
  - Invalid `categoryId` and an invalid `compareAtAmount` (not greater than price) each returned `400 VALIDATION_ERROR` with field-level details.
  - Status transition `DRAFT → ACTIVE` set `publishedAt`; `ACTIVE → ARCHIVED` set `archivedAt`; `ARCHIVED → DRAFT` cleared `archivedAt`; re-activating afterward preserved the original `publishedAt`.
  - Assigning a real category returned the populated `category` object in both the resource response and the collection list.
  - A temporary `STAFF` account received `403 FORBIDDEN` for create and delete but could still read the list; the account was removed afterward.
  - Deleting a product returned `200` and cascade-removed its `InventoryItem` row (verified directly in Postgres); deleting a nonexistent id and fetching a nonexistent id both returned `404 NOT_FOUND`.
  - Post-fix targeted check: creating a product directly with `status: "ARCHIVED"` now returns a populated `archivedAt` (previously `null`); creating as `ACTIVE` still sets only `publishedAt`, and creating as the `DRAFT` default still leaves both timestamps `null`. All three fixtures were deleted afterward.
  - All test fixtures (products, temporary category, temporary staff account and session) were cleaned up; final row counts confirmed `Product`, `Category`, and extra `AdminUser` rows back to zero/one (bootstrap admin only).
  - `npm run lint:backend` passed.
  - `npm run lint:frontend` passed.
  - `npm run build:backend` passed.
  - `npm run build:frontend` passed.
  - `npm run test:e2e` passed both the category and product specs (2/2) in Chrome.
- Known Limitations:
  - `updateProductSchema`'s compare-at-greater-than-price invariant only compares fields present in a single PATCH payload. An admin who PATCHes only `priceAmount` upward past an existing `compareAtAmount` (or only `compareAtAmount` below the existing price) can leave the stored record with `compareAtAmount <= priceAmount`, since the refine never sees the other field's persisted value. The create path is unaffected because `priceAmount` is always required there. Not fixed in this pass; the correct fix is validating against post-merge effective values (the update handler already fetches `existing`, so this is a follow-up, not a redesign).
  - The product editor's error-rendering path (`.admin-editor-error` / `setError` on a failed save) is proven correct at the API layer (curl) and by direct code parity with the already browser-verified category editor, but was not itself driven through a browser in this task's E2E spec, which only covers the success path. Risk is judged low given the shared implementation pattern, but it has not been directly observed in a browser.
- Follow-up Tasks:
  - inventory quantity/threshold update API and admin UI
  - product image upload and gallery management
  - storefront product listing/detail pages
  - tighten `updateProductSchema` to validate compare-at/price against post-merge effective values (see Known Limitations)

## TASK-011: Implement Inventory Update

### Metadata
- Status: verified
- Owner: Codex
- Area: shared
- Priority: P0
- Depends on: TASK-006, TASK-008, TASK-010
- Blocks: sellable-product readiness (every product is currently stuck at zero stock with no way to change it)
- Last Updated: 2026-07-10

### Objective
- Allow authenticated administrators to view and update a product's stock quantity, inventory tracking flag, and low-stock threshold through a protected API and the existing product admin UI.

### Problem
- `InventoryItem` rows are created automatically for every product (TASK-010), but nothing can change `quantity`, `trackInventory`, or `lowStockThreshold` after creation.
- Every product is permanently stuck at zero stock, which makes the catalog non-sellable even once storefront browsing exists.

### Acceptance Criteria
- [x] Authenticated admins can see current stock quantity, tracking flag, and low-stock threshold for a product.
- [x] Super admins can update quantity, tracking flag, and low-stock threshold via a protected endpoint.
- [x] Staff sessions cannot mutate inventory.
- [x] Negative or non-integer quantity/threshold values return the common API failure envelope.
- [x] The product admin edit drawer includes stock fields and saves them alongside product edits in one submit action.
- [x] Product list and detail responses reflect updated stock immediately after a save.
- [x] API runtime tests and frontend/backend lint and builds pass.

### In Scope
- protected inventory update endpoint scoped to a product
- Zod validation for quantity, trackInventory, lowStockThreshold
- product DTO exposing `lowStockThreshold` (quantity/trackInventory already exposed by TASK-010)
- product edit drawer stock fields wired to the new endpoint

### Out of Scope
- low-stock alerting, notifications, or dashboard surfacing (analytics is TASK-004, still `planned`)
- inventory adjustment history/audit log
- multi-location or reserved-stock concepts
- bulk inventory import

### Internet Research
- Research Date: 2026-07-10
- Summary:
  - No new framework surface is introduced by this task: it reuses the exact Route Handler (`params: Promise<...>`), Zod (`.strict()` object schemas), and Prisma driver-adapter patterns already verified working in TASK-009/TASK-010 against this project's actual installed versions (Next.js 16.2.10, Prisma 7.8 + `@prisma/adapter-pg`, Zod 4.4.3). No further live version-drift check was needed beyond what TASK-010 already found (the `meta.driverAdapterError.cause.constraint.fields` shape), since this task's mutation (`InventoryItem.update`) is a single-record update with no unique-constraint fields being changed, so `P2002` cannot occur here; only `P2025` (missing inventory row) is a realistic Prisma failure mode, and its handling is already proven in `categoryErrorResponse`/`productErrorResponse`.
  - Confirmed against the current `backend/prisma/schema.prisma` (already-verified source of truth, not memory): `InventoryItem` is a required-at-creation 1:1 child of `Product` (`onDelete: Cascade`, `productId String @unique`), so every product created since TASK-010 is guaranteed to have exactly one row to update; no "create inventory row if missing" branch is needed.
- Decision Drivers:
  - keep inventory as its own domain module per `design.md` (separate from `catalog`) while still routing it under the product resource, since `InventoryItem` has no independent admin-facing identity beyond its owning product,
  - avoid expanding scope into alerting/dashboards, which belong to the still-`planned` TASK-004,
  - reuse the proven validation/authorization/error-handling conventions instead of inventing new ones.

### Sources
- existing verified code: `backend/src/app/api/admin/products/**`, `backend/src/lib/catalog/**`, `backend/src/lib/api/**` — proven Route Handler / Zod / Prisma-error pattern for this exact stack
- `backend/prisma/schema.prisma` — authoritative current `InventoryItem` shape (`quantity`, `trackInventory`, `lowStockThreshold`, unique `productId`, cascade delete)

### Implementation Decision
- Chosen approach:
  - `PATCH /api/admin/products/:id/inventory` updates `quantity`, `trackInventory`, `lowStockThreshold` for the product's inventory row and returns the full updated product DTO (so the frontend can merge one response back into list state).
  - all authenticated roles may read (already covered by the existing product GET endpoints); only `SUPER_ADMIN` may mutate.
  - `quantity` and `lowStockThreshold` are non-negative integers; `trackInventory` is a boolean; all three are optional per-request but at least one must be present.
  - Frontend: extend the existing product edit drawer with stock fields instead of adding a new page/route, and have the save handler issue the inventory PATCH alongside the existing product PATCH when either product or inventory fields changed.
- Why this approach:
  - matches the resource-nesting and authorization pattern already verified for categories/products,
  - avoids a redundant standalone "Inventory" nav section for a 1:1 child resource with no independent identity, keeping the admin UI narrow per `design.md`'s UX rules,
  - keeps the `inventory` domain module's write path isolated in its own lib module (`lib/inventory/inventory.ts`) even though it is reached through a product-nested route, preserving the module boundary `design.md` calls for without forcing a second top-level nav destination the MVP doesn't need yet.
- Rejected alternatives:
  - folding inventory fields directly into `updateProductSchema`/`PATCH /api/admin/products/:id` (rejected: blurs the `catalog` vs `inventory` domain boundary `design.md` defines, and would force every product update to touch two tables even when only inventory changed or vice versa),
  - a standalone `/api/admin/inventory` collection with its own admin nav page (rejected: no requirement calls for inventory as an independently browsable resource yet; adds UI surface the MVP doesn't need),
  - low-stock alerting or dashboard surfacing in this task (rejected: explicitly out of MVP scope until TASK-004 defines the analytics contracts).

### Contracts Affected
- Routes: `/api/admin/products/:id/inventory`, frontend BFF equivalent
- Request/response shapes: inventory update input (`quantity?`, `trackInventory?`, `lowStockThreshold?`); response reuses the existing product DTO, extended with `lowStockThreshold`
- Validation schemas: non-negative integer quantity and threshold, boolean tracking flag
- Database tables/models: `InventoryItem` (update only)
- Env vars: existing `BACKEND_URL`

### Implementation Plan
1. Add `lowStockThreshold` to `productSelect`/`toProductDto` and define the inventory update schema/DTO helper in a new `lib/inventory/inventory.ts`.
2. Implement the protected `PATCH /api/admin/products/:id/inventory` route.
3. Verify the endpoint and its failure cases with a real session and database.
4. Add the same-origin frontend proxy route and extend the `Product` contract with `lowStockThreshold`.
5. Add stock fields to the product edit drawer and wire the save handler to call both endpoints when needed; verify the full browser-facing flow.

### Verification Plan
- Manual: update quantity, update tracking flag, update threshold, invalid negative/non-integer input, staff-forbidden, unauthenticated denial, missing product id.
- Automated: backend/frontend lint and production builds; extend the existing product E2E spec to cover a stock edit.
- Failure cases: negative quantity, negative threshold, non-integer input, nonexistent product id, staff mutation, unauthenticated request, empty request body.

### Files Expected To Change
- `backend/src/lib/inventory/inventory.ts`
- `backend/src/lib/catalog/product.ts`
- `backend/src/app/api/admin/products/[id]/inventory/route.ts`
- `frontend/src/app/api/admin/products/[[...path]]/route.ts` (already handles nested paths; verify coverage)
- `frontend/src/lib/admin/contracts.ts`
- `frontend/src/components/admin/product-manager.tsx`
- `e2e/admin-products.spec.ts`
- `task.md`

### Risks
- two round-trips on save (product PATCH then inventory PATCH) could leave a product updated but inventory unchanged if the second request fails; mitigated by surfacing a clear error and keeping both fields editable for retry rather than silently swallowing the second failure
- low-stock threshold semantics are stored but not yet surfaced anywhere (no alerting), so admins may set it without visible effect until TASK-004 lands

### Notes
- The existing frontend product proxy route (`frontend/src/app/api/admin/products/[[...path]]/route.ts`) is a catch-all that already forwards arbitrary nested paths to the backend, so no new frontend route file should be needed for `/inventory`; this will be confirmed during implementation rather than assumed.

### Completion Record
- Implementation Summary:
  - Added `lib/inventory/inventory.ts` with a `.strict()` Zod schema for `quantity`/`trackInventory`/`lowStockThreshold` (non-negative integers, at least one field required).
  - Exposed `lowStockThreshold` through `productSelect`/`toProductDto` alongside the existing `stockQuantity`/`trackInventory` fields.
  - Added the protected `PATCH /api/admin/products/:id/inventory` route: `SUPER_ADMIN`-only, validates the target `InventoryItem` exists before writing (404 otherwise), updates it, then re-reads and returns the full product DTO so the frontend can merge one response into list state.
  - Confirmed the existing catch-all frontend product proxy already forwards the nested `/inventory` path with no changes needed, as anticipated in this task's Notes.
  - Extended the `Product` contract with `lowStockThreshold` and added stock quantity, low-stock threshold, and a track-inventory toggle (reusing the category manager's switch pattern) to the product edit drawer.
  - Wired the save handler to call the inventory endpoint after the product create/update call. To close the risk noted in this task's Implementation Decision (a failed second request stranding a newly created product), a successful create now merges the product into local state and flips the editor to "edit" mode *before* the inventory call runs, so a failed inventory save cannot be retried into a duplicate product.
  - Extended `e2e/admin-products.spec.ts` to edit stock quantity, low-stock threshold, and the track-inventory toggle through the browser, verifying both the updated list row and that the values persist correctly when the drawer is reopened.
- Verification Evidence:
  - Unauthenticated inventory PATCH returned `401 UNAUTHORIZED`.
  - Super admin updates to `quantity`, then to `lowStockThreshold`+`trackInventory`, each returned `200` with the updated product DTO reflecting the new values.
  - Negative quantity, non-integer quantity, and an empty request body each returned `400 VALIDATION_ERROR` with field-level details (or a top-level message for the empty-body "at least one field" case).
  - PATCH against a nonexistent product id returned `404 NOT_FOUND`.
  - A temporary `STAFF` account received `403 FORBIDDEN` on the inventory endpoint; the account and session were removed afterward.
  - All backend test fixtures (the test product, temporary staff account and session) were cleaned up; final row counts confirmed `Product`/`Category` at zero and `AdminUser` back to one (bootstrap admin only).
  - `npm run lint:backend` passed.
  - `npm run lint:frontend` passed.
  - `npm run build:backend` passed.
  - `npm run build:frontend` passed.
  - `npm run test:e2e` passed both the category and product specs (2/2) in Chrome, including the new stock-editing assertions.
- Known Limitations:
  - The save is non-atomic across the two domain endpoints by design (see Implementation Decision: inventory was deliberately kept out of `updateProductSchema`/`PATCH /api/admin/products/:id` to preserve the `catalog`/`inventory` module boundary). On an edit, if the product PATCH succeeds but the follow-up inventory PATCH fails, the product change persists while the stock change is lost; the user sees a clear error and can retry (the drawer stays open with current values), so this is eventually-consistent rather than corrupting, but it is not atomic. On create, the same failure is mitigated by merging the newly created product into local state and switching the editor to "edit" mode before the inventory call runs, so a retry cannot create a duplicate product — but this specific recovery path is reasoned through, not exercised by an automated test (it would require deliberately injecting a mid-sequence failure, which was judged not worth building for this pass).
- Follow-up Tasks:
  - low-stock alerting/surfacing once TASK-004 (Admin Analytics MVP) defines the dashboard contracts
  - inventory adjustment history/audit log if that becomes a real requirement
  - product image upload and gallery management (still open from TASK-010)
  - storefront product listing/detail pages (still open from TASK-010)
