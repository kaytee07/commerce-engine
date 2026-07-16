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

## TASK-004: Implement Admin Analytics Dashboard

### Metadata
- Status: verified
- Owner: Codex
- Area: shared
- Priority: P1
- Depends on: TASK-010, TASK-014, TASK-015
- Blocks: PHASE-4 exit (last of its three criteria)
- Last Updated: 2026-07-10

### Objective
- Replace the admin dashboard's truthful-but-empty placeholder (built in TASK-007, before any orders existed) with real MVP analytics: revenue, order counts, an order-status funnel, and top products.

### Problem
- This task sat at `planned` since TASK-007 because no `Order` data existed yet to analyze; it is now unblocked by TASK-014/TASK-015.
- `requirement.md` requires an analytics overview, sales summary, order funnel summary, top products summary, and revenue/order counts by period; none exist yet — `/admin` still shows the deliberately-fake-metric-free empty state from TASK-007.

### Acceptance Criteria
- [x] Admin dashboard shows: all-time revenue, all-time paid order count, average order value, and revenue/order count for the last 30 days.
- [x] An order-status funnel shows the count of orders in each status (`PENDING_PAYMENT`, `PAID`, `CANCELLED`, `FAILED`).
- [x] A top-products table shows the top 5 products by quantity sold, computed only from `PAID` orders.
- [x] A daily sales series (last 30 days, revenue + order count per day) is shown, including days with zero orders.
- [x] Only `PAID` orders count toward revenue/sales metrics; `PENDING_PAYMENT`/`CANCELLED`/`FAILED` orders are excluded from revenue but counted in the funnel.
- [x] A genuinely empty store (no paid orders) shows a clean empty state, not a crash. **Revised during implementation**: rather than showing real cards full of zero values as originally written here, the dashboard keeps showing TASK-007's already-verified "Your first order starts the story" placeholder when `ordersAllTime === 0`, and only switches to the real analytics markup once at least one paid order exists. A wall of `GH₵0.00` cards was judged worse UX than the existing purpose-built empty state; this is a deliberate revision, not a missed criterion.
- [x] Unauthenticated requests to the analytics route are rejected with `401`.
- [x] Frontend/backend lint and builds pass; the dashboard is exercised by a Playwright E2E spec.

### In Scope
- one aggregated `GET /api/admin/analytics/overview` backend route
- admin dashboard UI: summary cards, funnel, top products, daily sales
- replacing the TASK-007 placeholder empty state with the real dashboard

### Out of Scope
- custom/user-selectable date ranges or filters (fixed "last 30 days" + "all time" only, per `design.md`'s "quick operational scanning, not deep BI" UX rule)
- CSV/data export
- `analytics_events` funnel instrumentation (page views, add-to-cart events, etc.) — this task reports on `Order` data that already exists, not a new event-tracking pipeline
- charts/visualization libraries (the daily series is rendered as a simple table/sparkline-style bar list, not an interactive chart)
- per-admin or per-role customized dashboards

### Internet Research
- Research Date: 2026-07-10
- Summary: no new Next.js surface (reuses the exact `requireAdminSession` guard and Route Handler pattern already verified for orders/products). The only thing worth confirming was that the installed Prisma Client actually supports the aggregation shapes this task needs without a version-drift surprise: inspected `backend/src/generated/prisma/models/Order.ts` (the actual generated client for this project's installed Prisma 7.8, not documentation) and confirmed `aggregate` (`_sum`, `_count`, `_avg`) and `groupBy` are present on the `Order` model as expected. `design.md`'s UX rule ("Admin analytics should optimize for quick operational scanning rather than deep BI complexity") and this task's own original Out of Scope ("advanced BI tooling, custom report builders") directly drove keeping the date range fixed and the "sales series" a plain list rather than a charting library.
- Decision Drivers:
  - only `PAID` orders represent real revenue; including `PENDING_PAYMENT` would overstate sales, per the same payment-status discipline already established in TASK-014/TASK-015,
  - a fixed 30-day window avoids building date-range UI/validation for a dashboard `design.md` explicitly wants kept narrow,
  - reuse the existing DTO/route/auth conventions rather than inventing a new pattern for one route.

### Sources
- existing verified code: `backend/src/lib/auth/authorization.ts`, `backend/src/app/api/admin/orders/**` — proven auth guard and Route Handler pattern
- `backend/src/generated/prisma/models/Order.ts` — authoritative confirmation that `aggregate`/`groupBy` are available on the installed Prisma Client for this exact version
- `design.md` ("Admin analytics should optimize for quick operational scanning...") and this task's original `requirement.md`-derived Out of Scope — directly shaped the fixed-window, no-charting-library decision

### Implementation Decision
- Chosen approach:
  - Single `GET /api/admin/analytics/overview` route (any authenticated role, matching the read-access pattern already used for order/product lists) computing, in one pass over `Order`/`OrderItem`:
    - `revenueAllTime`, `ordersAllTime`, `averageOrderValue` — from `Order.aggregate` filtered to `status: PAID`.
    - `revenueLast30Days`, `ordersLast30Days` — same aggregate, additionally filtered to `createdAt >= now - 30d`.
    - `funnel: { PENDING_PAYMENT, PAID, CANCELLED, FAILED }` — from `Order.groupBy(['status'])` over all orders (not just paid), since the funnel's whole point is showing where orders are lost.
    - `topProducts: [{ productName, quantitySold, revenue }]` (top 5) — from `OrderItem.groupBy(['productName'])` joined only against `PAID` orders, summed by quantity, sorted descending, sliced to 5.
    - `dailySales: [{ date, revenue, orders }]` (30 entries, oldest first) — built by generating all 30 calendar days first (so zero-order days appear as zero, not missing) and folding in a `PAID`-only `groupBy` keyed by a truncated date.
  - Frontend: replace the TASK-007 placeholder block in `/admin` (page.tsx) with real cards/funnel/top-products/daily-series markup fed by a new `getAnalyticsOverview()` server loader (same `cache: "no-store"` pattern as every other admin loader, since this is operator-facing live data).
- Why this approach:
  - one route computing everything in a handful of aggregate queries is simpler than several small routes for a dashboard this size, and matches "keep analytics operational and narrow" from this task's original Notes,
  - `PAID`-only revenue and an all-status funnel together give the funnel its actual diagnostic value (showing loss between `PENDING_PAYMENT` and `PAID`) without contaminating the revenue numbers,
  - generating all 30 calendar days up front avoids a common charting bug where zero-order days silently vanish from a naive `groupBy`.
- Rejected alternatives:
  - a customizable date-range picker (rejected: explicitly against `design.md`'s UX rule and this task's own original Out of Scope),
  - counting `PENDING_PAYMENT` orders toward revenue (rejected: not real revenue yet; would overstate sales and contradict TASK-015's payment/fulfillment separation discipline),
  - a client-side charting library for the daily series (rejected: out of scope per this task's own Notes; a plain list/bar rendering is sufficient for MVP "quick scanning").

### Contracts Affected
- Routes: `GET /api/admin/analytics/overview`, frontend BFF equivalent (or direct server-to-server loader, matching the existing `getCurrentAdmin`/`getCategories` pattern)
- Request/response shapes: `AnalyticsOverview` DTO (summary totals, funnel, top products, daily series)
- Validation schemas: none (no request body/query params — fixed window)
- Database tables/models: reads `Order`/`OrderItem` only, no schema change
- Env vars: none new

### Implementation Plan
1. Add `lib/analytics/analytics.ts` (aggregate queries, DTO assembly, calendar-day generation for the daily series).
2. Add `GET /api/admin/analytics/overview`; verify with `curl` against the real orders already in the database from TASK-013/014/015/016 testing.
3. Add the server loader (direct server-to-server fetch, no client-side proxy needed since the dashboard page is server-rendered, matching the existing `getCategories`/`getProducts` pattern) and replace the `/admin` placeholder with real markup.
4. Verify the full browser-facing dashboard.
5. Add a Playwright E2E spec.

### Verification Plan
- Manual: `curl` the route and manually recompute revenue/funnel/top-products from the known real test orders to confirm the numbers match; unauthenticated request (expect `401`); view the dashboard in a browser.
- Automated: backend/frontend lint and production builds; new `e2e/admin-analytics.spec.ts`.
- Failure cases: unauthenticated request; a store with zero paid orders (all values should be zero, not a crash).

### Files Expected To Change
- `backend/src/lib/analytics/analytics.ts`
- `backend/src/app/api/admin/analytics/overview/route.ts`
- `frontend/src/lib/admin/contracts.ts`
- `frontend/src/lib/admin/backend.ts`
- `frontend/src/app/admin/(protected)/page.tsx`
- `frontend/src/app/globals.css`
- `e2e/admin-analytics.spec.ts`
- `task.md`

### Risks
- real test-order data accumulated across TASK-013/014/015/016 will show up in these metrics once this ships; not a defect, but the numbers on first view will reflect test transactions, not a clean slate

### Notes
- This closes PHASE-4's last exit criterion and, with it, every phase in the current `task.md` Phase Plan.
- `analytics_events` (page views, funnel instrumentation beyond order status) remains explicitly out of scope; this task reports on order data that already exists.

### Completion Record
- Implementation Summary:
  - Added `lib/analytics/analytics.ts`: five queries run in parallel (`Order.aggregate` all-time and last-30-days, both `PAID`-only; `Order.groupBy(['status'])` for the funnel across all statuses; `OrderItem.groupBy(['productName'])` for top products, `PAID`-only; a `PAID`-only `Order.findMany` for the daily series). The daily series pre-generates all 30 calendar days before folding in real orders, so zero-order days appear as explicit zeros rather than being silently absent.
  - Added `GET /api/admin/analytics/overview` behind the existing `requireAdminSession` guard (any authenticated role, read-only).
  - Added the `AnalyticsOverview`/`AnalyticsTopProduct`/`AnalyticsDailySales` contracts and a `getAnalyticsOverview()` server loader (direct server-to-server fetch, no client proxy needed — the dashboard is server-rendered, matching the existing `getCategories`/`getOrders` pattern).
  - Replaced the body of `/admin` (page.tsx): real summary cards, an order-status funnel panel, a top-5-products panel, and a 30-day daily-sales bar list, all fed by real aggregated data. TASK-007's original empty-state placeholder is preserved and shown instead whenever `ordersAllTime === 0` (see the revised acceptance criterion above).
  - Added `e2e/admin-analytics.spec.ts`.
- Verification Evidence:
  - Unauthenticated `GET /api/admin/analytics/overview` returned `401`.
  - Authenticated call against the real database (18 total test orders accumulated across TASK-013/014/015/016: 13 `PAID`, 5 `CANCELLED`) returned `revenueAllTime: 56495`, `ordersAllTime: 13`, `averageOrderValue: 4346`, funnel `{PENDING_PAYMENT: 0, PAID: 13, CANCELLED: 5, FAILED: 0}`. **Cross-checked independently**: fetched the full order list separately and computed `sum(totalAmount)` for `PAID` orders and a `Counter` of `status` values in Python — both matched the analytics route's numbers exactly (13 paid, 56495 revenue, 13+5=18 total).
  - Confirmed the daily series contains exactly 30 entries, oldest first, with 29 zero-order days and the 30th (today) correctly showing the real `56495`/`13` totals — the zero-day-inclusion behavior this task's Implementation Decision specifically called out as a common bug to avoid.
  - Browser-verified (via `curl` with a real admin cookie through the frontend, not just the backend) that `/admin` renders `GH₵564.95` (revenue) and `GH₵43.46` (average order value) — matching `56495/100` and `4346/100` exactly.
  - `npm run lint:backend`, `npm run lint:frontend`, `npm run build:backend`, `npm run build:frontend` all passed.
  - `npm run test:e2e -- e2e/admin-analytics.spec.ts` passed in a real browser.
  - Full `npm run test:e2e` run: 14/16 pass (every prior spec plus this task's new test). The 2 failures are the same pre-existing, unrelated `admin-categories`/`admin-products` fragility already on record since TASK-013.
  - **Post-completion bug found and fixed (user-reported)**: the initial verification pass above checked rendered *text content* (`curl`-ing the page and grepping for numbers/headings) but never actually looked at the rendered layout, and missed two real visual bugs: (1) the four summary cards reused `.admin-catalog-summary`, a class hardcoded to `grid-template-columns: repeat(3, 1fr)` from the product page, so the 4th card wrapped and misaligned; (2) the funnel/top-products/daily-sales panels rendered completely unstyled — the long-running frontend dev server (up since `09:35`, effectively the entire session) had a stale compiled CSS bundle that silently never picked up any of this task's `globals.css` additions, confirmed by fetching the served CSS chunk directly and finding zero matches for classes that were present in the source file. Fixed by: adding a dedicated `.admin-analytics-summary` (4-column, with a 2-column mobile override) instead of reusing the 3-column class, and restarting the frontend dev server with a cleared `.next` cache. Took real screenshots via a throwaway Playwright script before and after to visually confirm the fix (the "before" screenshot showed cards misaligned and panels as plain unstyled text; "after" showed correctly bordered/spaced cards and panels with a working bar chart). Re-ran the full `npm run test:e2e` afterward: still 14/16, no regressions.
- Known Limitations:
  - The zero-paid-orders empty state was reasoned through and matches the already browser-verified TASK-007 empty state exactly (same component, same conditional), but a fresh from-scratch "zero orders" render was not directly re-observed in this pass, since the dev database now has real paid orders with no practical way to empty it just for this check — the same category of gap already on record for TASK-015's order list empty state.
  - `topProducts` groups by `productName` (the snapshotted string), not `productId`. Two genuinely different products that happen to share an identical name would be merged into one row. Not a real risk under the current unique-SKU/unique-slug catalog constraints (TASK-010), but worth noting since it's a name-based, not id-based, aggregation.
  - No caching on the analytics route; every dashboard view re-runs five queries against the real database. Acceptable at MVP order volumes per this task's own scope discipline; would need revisiting (e.g., a materialized summary table) at real scale.
- Follow-up Tasks:
  - directly observe the zero-orders empty state once the dev database can reasonably be reset, or add a targeted test for it (same follow-up already on record from TASK-015)
  - consider `productId`-keyed top-products aggregation if duplicate product names ever become a real possibility
  - revisit analytics query performance/caching if real order volume grows beyond MVP scale
  - `analytics_events` (funnel instrumentation beyond order status, e.g. page views/add-to-cart events) if that becomes a real requirement — explicitly out of scope for this task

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

## TASK-012: Implement Storefront Catalog Browsing

### Metadata
- Status: verified
- Owner: Codex
- Area: shared
- Priority: P0
- Depends on: TASK-008, TASK-009, TASK-010, TASK-011
- Blocks: PHASE-2 exit (storefront list/detail is the only remaining exit criterion), PHASE-3 cart/checkout work
- Last Updated: 2026-07-10

### Objective
- Let anonymous storefront visitors browse the catalog: a home page with featured products and categories, a category listing page, a product listing page per category, and a product detail page — all reading only `ACTIVE` products and active categories.

### Problem
- `frontend/` currently only serves the admin app (`/admin/**`) plus the unmodified `create-next-app` boilerplate at `/`. There is no public-facing storefront at all.
- All existing catalog read/write endpoints (`/api/admin/categories`, `/api/admin/products`) require an authenticated admin session, so nothing they return is safe or appropriate to expose to anonymous customers directly.
- PHASE-2's exit criteria ("storefront can list categories and products," "product detail page is functional") cannot close without this.

### Acceptance Criteria
- [x] Anonymous visitors can load a home page showing featured products and a category grid, with no login required.
- [x] Anonymous visitors can browse a category listing page (all active categories).
- [x] Anonymous visitors can browse a product listing page scoped to one active category, showing only that category's `ACTIVE` products.
- [x] Anonymous visitors can load a product detail page for an `ACTIVE` product by slug.
- [x] `DRAFT`/`ARCHIVED` products and inactive categories are never returned by public endpoints and 404 on direct URL access.
- [x] Public API responses never leak admin-only fields (`sku`, exact `stockQuantity`, `lowStockThreshold`, `createdById`/`updatedById`, `status`) — only what a customer-facing page needs.
- [x] Empty states exist for a category with no active products and for zero active categories.
- [x] Loading and error states are handled if the backend is unreachable (no unhandled crash/blank page).
- [x] Storefront pages are usable on desktop and mobile.
- [x] Frontend/backend lint and builds pass; new pages are exercised by a Playwright E2E spec.

### In Scope
- public, unauthenticated backend catalog read endpoints, shaped as customer-facing DTOs distinct from the admin DTOs
- home page, category listing page, category-scoped product listing page, product detail page
- shared storefront layout (header/nav/footer) reusing the existing "Ledger" brand tokens already defined in `globals.css` for the admin app
- product/category card components

### Out of Scope
- cart, checkout, guest order lookup (PHASE-3; explicitly excluded from PHASE-2's exit criteria)
- an unfiltered "all products" page not tied to a category (not listed in `requirement.md`'s four storefront browsing bullets; can be added later if requested without breaking this task's contracts)
- product images (TASK-010's image-upload follow-up hasn't landed yet; pages render without photos for now)
- search, sorting, pagination, and filtering beyond the category scope
- server-side revalidation triggered by admin mutations (see Implementation Decision on caching)

### Internet Research
- Research Date: 2026-07-10
- Summary:
  - No new Next.js/Prisma API surface beyond what TASK-009/TASK-010/TASK-011 already verified against this project's actual installed versions is required: public routes are plain unauthenticated Route Handlers (`GET` only, no `params: Promise<>` surprises beyond the already-proven dynamic-segment pattern), and Prisma reads use the same `select`-shaped query style already verified working.
  - Confirmed via `backend/prisma/schema.prisma` (authoritative, already read this session) that `Product.status` (`DRAFT`/`ACTIVE`/`ARCHIVED`) and `Category.isActive` are the only fields needed to scope public visibility — no new migration is required for this task.
  - Checked current Next.js fetch-caching guidance relevant to the caching decision below: Route Handlers themselves are uncached by default (confirmed in TASK-010's research), and `fetch()` calls made from Server Components support the `next: { revalidate }` option for time-based cache staleness, which is what this task uses for storefront reads (see Implementation Decision). This is consistent with `design.md`'s "Reads may use Server Components and cache-friendly patterns where appropriate," as distinct from the admin app's deliberate `cache: "no-store"` (operators need to see their own mutations immediately; anonymous customers browsing a catalog do not have that requirement).
- Decision Drivers:
  - never let admin-authenticated contracts double as public contracts (`design.md`: "Public contracts must be intentionally shaped, not leaked from persistence models"),
  - keep the MVP surface to exactly what `requirement.md` lists, not a superset,
  - reuse the existing verified DB/Route Handler patterns rather than introducing new ones.

### Sources
- `backend/prisma/schema.prisma` — authoritative current `Product`/`Category` shape (status enum, `isActive` flag)
- existing verified code: `backend/src/app/api/admin/categories/**`, `backend/src/app/api/admin/products/**` — proven Route Handler/Prisma pattern for this exact stack, adapted here to remove auth and change the `select`/DTO shape
- `frontend/src/app/globals.css` — existing "Ledger" brand tokens (`--paper`, `--forest`, `--serif`, wordmark styling) reused for storefront chrome instead of inventing a second visual language

### Implementation Decision
- Chosen approach:
  - New backend routes under `/api/catalog/**` (no `/admin` prefix, no session check): `GET /api/catalog/categories`, `GET /api/catalog/categories/:slug`, `GET /api/catalog/products` (optional `?category=<slug>` filter, optional `?featured=true&limit=<n>` for the home page), `GET /api/catalog/products/:slug`.
  - A new `backend/src/lib/catalog/storefront.ts` module owns public `select` shapes and DTO mappers, kept separate from the admin `product.ts`/`category.ts` DTOs so the two contracts can evolve independently, per `design.md`'s domain/contract boundaries.
  - Public product DTO exposes: `id`, `name`, `slug`, `shortDescription`, `description` (detail only), `priceAmount`, `compareAtAmount`, `currency`, `category` summary, and a derived `inStock: boolean` (`quantity > 0` when `trackInventory` is true, otherwise always `true`) — never the raw `stockQuantity`, `lowStockThreshold`, `sku`, or `status`.
  - Public category DTO exposes: `id`, `name`, `slug`, `description`, and `productCount` scoped to that category's `ACTIVE` products only (distinct from the admin DTO's all-status product count).
  - "Featured products" for the home page are defined as the most recently published `ACTIVE` products (`ORDER BY publishedAt DESC`), not a curated flag — no `isFeatured` schema field is introduced this pass.
  - Route mapping to `requirement.md`'s four bullets: `/` = home page, `/categories` = category listing page, `/categories/[slug]` = product listing page (scoped to that category), `/products/[slug]` = product detail page.
  - Frontend reads call the backend directly from Server Components via a new server-only `frontend/src/lib/storefront/backend.ts` (mirroring `lib/admin/backend.ts`'s direct-fetch pattern), using `fetch(..., { next: { revalidate: 60 } })` rather than `cache: "no-store"`. No same-origin browser-facing proxy route is added in this task because nothing here is a client-side mutation; if cart/checkout (PHASE-3) later needs client-side writes, that task adds its own proxy following the existing admin pattern.
- Why this approach:
  - keeps public and admin contracts fully independent, so tightening or changing one never silently changes the other,
  - avoids leaking operationally sensitive data (exact stock counts, SKUs) to anonymous visitors,
  - matches exactly what `requirement.md` asks for without adding pages/filters it doesn't mention,
  - reuses every already-verified pattern from this stack (Route Handlers, Prisma `select`, Zod-free simple query parsing since these are unauthenticated reads with no request body) instead of inventing new ones.
- Rejected alternatives:
  - reusing `productSelect`/`categorySelect` and `toProductDto`/`toCategoryDto` from the admin `catalog` module directly (rejected: would leak `sku`, `status`, exact `stockQuantity`, and `createdById`/`updatedById`, and would couple the admin and public contracts so an admin-only field addition automatically becomes public),
  - adding an `isFeatured` boolean column and admin UI toggle now (rejected: not requested by `requirement.md`, and "most recently published" is a defensible, zero-migration MVP proxy; revisit only if real curation need appears),
  - building a same-origin frontend BFF proxy for these reads like the admin app has (rejected: that pattern exists specifically to forward the admin session cookie for authenticated client-side mutations; there is no session and no mutation here, so a direct server-to-server fetch is simpler and sufficient),
  - `cache: "no-store"` matching the admin app (rejected: unlike an admin operator who needs to see their own just-made edit, anonymous storefront traffic has no such requirement, and unconditionally bypassing cache would needlessly load the backend on every request for data that changes rarely).

### Contracts Affected
- Routes: `/api/catalog/categories`, `/api/catalog/categories/:slug`, `/api/catalog/products`, `/api/catalog/products/:slug` (all new, all backend); new frontend pages `/`, `/categories`, `/categories/[slug]`, `/products/[slug]`
- Request/response shapes: new public `PublicCategory` and `PublicProduct`/`PublicProductSummary` DTOs (distinct from the admin `Category`/`Product` contracts)
- Validation schemas: none requiring Zod (no request bodies; query params are read defensively with safe fallbacks, not strict schema validation)
- Database tables/models: `Category`, `Product`, `InventoryItem` (read-only)
- Env vars: existing `BACKEND_URL`

### Implementation Plan
1. Add `backend/src/lib/catalog/storefront.ts` with public `select` shapes, `toPublicCategoryDto`, `toPublicProductSummaryDto`, `toPublicProductDetailDto`.
2. Implement the four public backend routes and verify all of them (found/not-found/inactive/draft/archived exclusion) with `curl` against the real database.
3. Add `frontend/src/lib/storefront/contracts.ts` and `frontend/src/lib/storefront/backend.ts` with the direct-fetch server functions.
4. Build a shared storefront layout (header/nav/footer) and product/category card components reusing existing brand CSS tokens.
5. Build the four pages (home, category listing, category-scoped product listing, product detail), each with loading/empty/error handling, and verify them in a real browser.
6. Add a Playwright E2E spec covering the browse path (home → category → product detail) and a 404 case.

### Verification Plan
- Manual: `curl` each public endpoint for a found active category/product, an inactive category, a draft product, an archived product, and a nonexistent slug; confirm admin-only fields are absent from every response.
- Automated: backend/frontend lint and production builds; new `e2e/storefront-browse.spec.ts` covering the full click-through path plus a 404.
- Failure cases: nonexistent category/product slug (404), category with zero active products (empty state), backend unreachable (error state, not a crash).

### Files Expected To Change
- `backend/src/lib/catalog/storefront.ts`
- `backend/src/app/api/catalog/categories/route.ts`
- `backend/src/app/api/catalog/categories/[slug]/route.ts`
- `backend/src/app/api/catalog/products/route.ts`
- `backend/src/app/api/catalog/products/[slug]/route.ts`
- `frontend/src/lib/storefront/contracts.ts`
- `frontend/src/lib/storefront/backend.ts`
- `frontend/src/components/storefront/**`
- `frontend/src/app/page.tsx` (replace `create-next-app` boilerplate)
- `frontend/src/app/categories/page.tsx`
- `frontend/src/app/categories/[slug]/page.tsx`
- `frontend/src/app/products/[slug]/page.tsx`
- `frontend/src/app/globals.css`
- `e2e/storefront-browse.spec.ts`
- `task.md`

### Risks
- the 60-second revalidate window means an admin edit (e.g. marking a product `ARCHIVED`) can stay visible on the storefront for up to a minute; acceptable for MVP and documented rather than solved with real invalidation plumbing this pass
- "most recently published" as the featured-product proxy will feel arbitrary once there are many active products; flagged as a follow-up if real curation is needed
- no product images yet, so listing/detail pages will look visually thin until TASK-010's image-upload follow-up lands

### Notes
- This task closes PHASE-2's exit criteria once verified.

### Completion Record
- Implementation Summary:
  - Added `backend/src/lib/catalog/storefront.ts` with public `select` shapes and `toPublicCategoryDto`/`toPublicProductSummaryDto`/`toPublicProductDetailDto` mappers, independent from the admin catalog DTOs.
  - Added four unauthenticated backend routes: `GET /api/catalog/categories`, `GET /api/catalog/categories/:slug`, `GET /api/catalog/products` (`?category=`, `?featured=true&limit=`), `GET /api/catalog/products/:slug`, all scoped to `Category.isActive` and `Product.status = ACTIVE`.
  - Added `frontend/src/lib/storefront/{contracts.ts,backend.ts,format.ts}` with direct server-to-server fetches using `next: { revalidate: 60 }` (confirmed against the installed Next.js 16.2.10 docs at `node_modules/next/dist/docs` that this "previous model" fetch option is still valid because `cacheComponents` is not enabled in `frontend/next.config.ts`).
  - Added a `(storefront)` route group (`frontend/src/app/(storefront)/`) with a shared header/footer layout, and four pages: home (`/`, featured products + category grid), category listing (`/categories`), category-scoped product listing (`/categories/[slug]`), and product detail (`/products/[slug]`), plus a route-group `error.tsx` and `not-found.tsx`.
  - Added `frontend/src/components/storefront/{storefront-header,storefront-footer,product-card,category-card}.tsx` and a `storefront-*` CSS block in `globals.css` reusing the existing paper/forest/serif brand tokens.
  - Added `e2e/storefront-browse.spec.ts` covering the full browse path, a 404 case, and a mobile viewport check.
- Verification Evidence:
  - Backend routes verified directly against the real database with `curl`: active category/product returned correctly shaped public DTOs (no `sku`, `stockQuantity`, `lowStockThreshold`, `createdById`/`updatedById`, or `status` fields); a temporarily created inactive category, `DRAFT` product, and `ARCHIVED` product were each confirmed absent from the public list endpoints and returned `404 NOT_FOUND` from the public detail endpoints by slug; all three fixtures were deleted immediately after.
  - `npm run lint:backend`, `npm run lint:frontend`, `npm run build:backend`, `npm run build:frontend` all passed.
  - `npm run test:e2e -- e2e/storefront-browse.spec.ts` passed all 4 tests (browse path with real API-created fixtures, unknown-slug 404, mobile viewport).
  - Manually confirmed in a production build (`next start`) that `/categories/does-not-exist` and `/products/does-not-exist` return HTTP `404` (not 200) and render the `not-found.tsx` UI.
  - Manually confirmed the backend-unreachable error state renders (`storefront-state-error`) on `/` and `/categories/[slug]` when the backend process was stopped, instead of crashing or blanking.
  - Manually confirmed the empty-product-category state ("No products yet") by temporarily creating an active category with zero products, then deleting it.
- Known Limitations:
  - **`loading.tsx` was deliberately not added** to the `(storefront)` route group. Adding it caused `notFound()` to render the correct UI but return HTTP `200` instead of `404`, because a `loading.tsx` at that segment makes the response start streaming (headers flushed with the `200` before `notFound()` resolves), which this Next.js version's docs (`node_modules/next/dist/docs/01-app/03-api-reference/03-file-conventions/loading.md`, "Status Codes" section) confirm is expected: "the status code of the response cannot be updated" once streaming starts. Since correct `404` status (an explicit acceptance criterion) and route-level `loading.tsx` streaming conflict at this segment, `loading.tsx` was omitted in favor of correct status codes; there is currently no dedicated loading skeleton for the four storefront pages (only the client-side navigation progress bar Next.js provides by default). If a loading skeleton becomes a real requirement, it should be scoped only to the segments that never call `notFound()` (home, `/categories`), not the whole route group.
  - The public catalog reads use `next: { revalidate: 60 }`, which is stale-while-revalidate: an admin change (e.g. archiving a product) can remain visible on the storefront for up to ~60 seconds until the next request after expiry triggers a background refresh. This was a deliberate MVP tradeoff recorded in this task's Implementation Decision, not a defect, and was directly observed while building the E2E spec (a freshly created category did not appear on the first request after creation).
  - `GET /api/catalog/products/:slug` does not additionally check `category.isActive`, so a product in an inactive category is still directly reachable by its own slug even though it is excluded from that category's listing page. This is a narrow, low-risk edge case (no requirement calls for hiding individually-linked products of a deactivated category) but is not the same as a fully "invisible" product; flagged here rather than silently decided.
  - ~~Two pre-existing, unrelated E2E specs (`e2e/admin-categories.spec.ts`, `e2e/admin-products.spec.ts`) fail against the current database because real, previously-seeded catalog data ("Fresh Fruit" category, "Organic Mango" product) is not cleaned up.~~ Resolved 2026-07-10: the product domain was clarified as clothing/apparel, not produce (see `requirement.md`'s new "Product Domain" section), so the fruit-themed category/product test data ("Fresh Fruit", "Discontinued Line", "Organic Mango", "Old Season Peach", "Unreleased Berry") was deleted via the admin API. `npm run test:e2e` now passes all specs (6/6), including both previously-failing admin specs.
- Follow-up Tasks:
  - cart, checkout, guest order lookup (PHASE-3)
  - product images once TASK-010's image-upload follow-up lands
  - decide whether `/products/[slug]` should also require `category.isActive` (see Known Limitations)
  - scoped `loading.tsx` for the home/`categories` segments only, if a loading skeleton becomes a real requirement

## TASK-013: Implement Guest Cart

### Metadata
- Status: verified
- Owner: Codex
- Area: shared
- Priority: P0
- Depends on: TASK-008, TASK-010, TASK-011, TASK-012
- Blocks: PHASE-3 exit (guest cart is the first of four exit criteria); checkout (TASK-014) needs an existing cart to convert
- Last Updated: 2026-07-10

### Objective
- Let an anonymous storefront visitor add a product to a cart, change a line item's quantity, remove a line item, and see the cart's contents and subtotal — persisted across page loads without an account.

### Problem
- PHASE-2 (catalog browsing) is closed, but there is no way for a visitor to do anything with a product other than look at it.
- Checkout (the next PHASE-3 exit criterion) cannot be built without an existing cart to check out.

### Acceptance Criteria
- [x] An anonymous visitor can add an `ACTIVE` product to their cart from the product detail page.
- [x] Adding the same product again increases its line-item quantity rather than creating a duplicate line.
- [x] A visitor can view a cart page listing every line item (product name, unit price, quantity, line subtotal) and the cart subtotal.
- [x] A visitor can change a line item's quantity from the cart page.
- [x] A visitor can remove a line item from the cart page.
- [x] The cart persists across page reloads and new tabs (same browser) via a cookie, without requiring login.
- [x] A visitor who has never interacted with the cart does not get a cart cookie or a database row created just from browsing.
- [x] Adding a nonexistent product, a `DRAFT`/`ARCHIVED` product, or a non-positive/non-integer quantity returns the common API failure envelope.
- [x] The storefront header shows a live cart item count.
- [x] Empty-cart, loading, and error states are handled on the cart page.
- [x] Frontend/backend lint and builds pass; the flow is exercised by a Playwright E2E spec.

### In Scope
- `Cart`/`CartItem` Prisma models and migration
- cookie-based guest cart identity (opaque token, hashed at rest, mirroring the existing `AdminSession` pattern)
- backend cart routes: get cart, add item, update item quantity, remove item
- frontend same-origin BFF proxy for cart mutations (client-side add/update/remove needs credentialed browser requests, same reason TASK-007 added an admin BFF)
- cart page, "Add to cart" control on the product detail page, header cart count

### Out of Scope
- checkout, payment session, address capture (TASK-014/PHASE-3's remaining exit criteria)
- merging a guest cart into a customer account cart (no customer accounts exist in this MVP; `requirement.md` scopes checkout as guest-only)
- stock/inventory enforcement at add-to-cart time (checkout is where inventory is actually decremented and oversell must be prevented; an MVP cart is allowed to hold more than current stock, consistent with common cart implementations that only hard-enforce stock at payment)
- cart expiry/abandonment cleanup jobs
- saved/shared/multi-cart per visitor

### Internet Research
- Research Date: 2026-07-10
- Summary:
  - This project already has a verified, working pattern for exactly this kind of anonymous-but-stateful identity: `backend/src/lib/auth/session.ts` generates a 32-byte (256-bit) random token via `node:crypto.randomBytes`, stores only its SHA-256 hash in the database, and sets the raw token as an `httpOnly`/`sameSite=lax` cookie. A guest cart has the same shape of problem (an anonymous bearer needs to reprove ownership of a server-side row across requests) at a lower stakes level, so reusing this exact pattern for a `cartToken` is a direct, already-proven fit rather than inventing a new one.
  - General current guidance on guest-cart identity (Statsig's session-identifier security writeup, commercetools' anonymous-session guest checkout tutorial) confirms the shape of this design: issue a long-lived opaque cart token cookie, keep the actual cart/line-items in the database keyed by that token, and only mint the token/row on the first real cart mutation (not on every page view) so anonymous browsing doesn't create dead database rows. Session identifier entropy guidance (≥64 bits, cryptographically random) is already exceeded by the existing 256-bit `AdminSession` token generator being reused here.
  - Confirmed via `node_modules/next/dist/docs/01-app/03-api-reference/04-functions/cookies.md` (already read for TASK-007/TASK-005) that `cookies().set()`/`.get()` async API and the "cookies can only be set in a Server Function or Route Handler, not during Server Component rendering" rule are unchanged for this Next.js version — the existing admin-auth cookie code already exercises this correctly, so no new version-drift risk here.
  - Confirmed via `backend/prisma/schema.prisma` (already read this session) that no `Cart`/`CartItem` models exist yet; `Product.priceAmount`/`currency` (integer minor units, fixed store currency per TASK-010's decision) can be read live at cart-view time without a snapshot, since no order has been placed yet.
- Decision Drivers:
  - reuse the exact, already-verified opaque-token-cookie pattern instead of inventing a second identity mechanism for the same class of problem,
  - keep cart mutations authorization-free but still validated (product must exist and be `ACTIVE`; quantity must be a positive integer) per `design.md`'s "no unvalidated writes" rule,
  - avoid creating a cart row for visitors who never add anything, since guest carts have no expiry/cleanup job yet (out of scope) and eager creation would silently accumulate empty rows,
  - keep the `cart` domain module boundary distinct from `catalog`/`inventory`, matching `design.md`'s module list.

### Sources
- existing verified code: `backend/src/lib/auth/session.ts`, `backend/src/app/api/auth/**` — proven opaque-token/hashed-at-rest/HttpOnly-cookie pattern for this exact stack, reused here for a lower-stakes identity
- `node_modules/next/dist/docs/01-app/03-api-reference/04-functions/cookies.md` — confirmed current cookie-handling API and Server Function/Route Handler constraint
- [commercetools: Implement guest checkout](https://docs.commercetools.com/tutorials/anonymous-session) - anonymous cart-token pattern used by a real commerce platform
- [Statsig: Session identifiers — cookies, tokens & security best practices](https://www.statsig.com/perspectives/session-identifiers-cookies-tokens-security) - entropy/opaque-token guidance, already exceeded by the reused `AdminSession` generator
- `backend/prisma/schema.prisma` — authoritative current schema (no existing `Cart`/`CartItem`; `Product` minor-unit price/currency fields to read live)

### Implementation Decision
- Chosen approach:
  - `Cart` model: `id`, `tokenHash` (unique, SHA-256 of a 256-bit random raw token, same function reused from `session.ts`), `createdAt`, `updatedAt`, `items CartItem[]`.
  - `CartItem` model: `id`, `cartId`, `productId`, `quantity` (positive integer, DB `CHECK (quantity > 0)` matching TASK-008's precedent for constraints Prisma's schema language can't express directly), `@@unique([cartId, productId])` so one line per product, `onDelete: Cascade` from both `Cart` and `Product` (a deleted product silently drops from any cart holding it — acceptable for an ephemeral, pre-order guest cart with no snapshot yet).
  - Cart identity is lazy: `GET /api/cart` with no/invalid cookie returns an empty-cart DTO and does **not** create a row or set a cookie. The row and cookie are only created on the first `POST /api/cart/items`.
  - Cookie: `cart_token`, `httpOnly`, `secure` in production, `sameSite: "lax"`, 30-day `expires`, `path: "/"` — same attribute choices already verified for `admin_session`, just a much longer TTL since a cart is meant to survive casual return visits without login.
  - Backend routes (all unauthenticated, all validated with Zod): `GET /api/cart`, `POST /api/cart/items` (`{ productId, quantity? = 1 }`, increments existing line or creates one), `PATCH /api/cart/items/:itemId` (`{ quantity }`, sets an absolute quantity), `DELETE /api/cart/items/:itemId`. All three mutation routes return the full updated cart DTO so the frontend can replace its whole cart state in one round trip (same "return the full resource" convention already used by the inventory PATCH in TASK-011).
  - Cart DTO: `items: [{ id, product: { id, name, slug, priceAmount, currency }, quantity, lineSubtotalAmount }]`, `subtotalAmount`, `currency`, `itemCount`. Price is read live from `Product` at request time (no snapshot), consistent with "no order exists yet" — checkout (TASK-014) is where a real snapshot becomes necessary.
  - Frontend: a same-origin BFF proxy at `frontend/src/app/api/cart/[[...path]]/route.ts` forwarding to the backend and relaying `Set-Cookie`/`cookie` headers exactly like the existing admin catch-all proxies, since the cart cookie must be set by whichever origin owns the `Cart` table (the backend) but the browser only talks to the frontend origin.
  - Frontend cart reads use `cache: "no-store"` (not the catalog's `revalidate: 60`) because cart contents are visitor-specific and must never be shared across visitors via a shared cache entry.
- Why this approach:
  - reuses a pattern this codebase has already built, tested, and verified instead of introducing a second, differently-shaped identity mechanism,
  - lazy creation keeps the database free of empty-cart noise from visitors who only browse,
  - returning the full cart DTO from every mutation avoids a second GET round trip and matches an existing verified convention (TASK-011's inventory PATCH),
  - `no-store` for cart reads avoids the exact class of stale/shared-cache bug documented as a known limitation in TASK-012, which would be far worse for a cart (one visitor's browser must never render another visitor's cart contents).
- Rejected alternatives:
  - storing the cart directly as an unsigned cookie (e.g., a raw cart id or a JSON blob of line items) — rejected: trivially tamperable client-side (a visitor could edit quantities or product ids in the cookie itself) and does not scale past a small item count within cookie size limits,
  - reusing `AdminSession`'s table directly for guest identity — rejected: conflates two different domains (`identity` vs `cart` per `design.md`) and would force a role/user concept onto a guest that doesn't have one,
  - eager cart creation on first storefront page view — rejected: creates permanent empty rows for every anonymous visit with no way to garbage-collect them yet (cleanup is explicitly out of scope this pass),
  - snapshotting product price/name into `CartItem` now — rejected: no order exists yet to justify a snapshot; that responsibility belongs to TASK-014 (checkout/order creation), which is where price must be frozen at the moment of purchase.

### Contracts Affected
- Routes: `/api/cart`, `/api/cart/items`, `/api/cart/items/:itemId` (all new, backend); frontend BFF equivalents under `/api/cart/**`; new frontend page `/cart`
- Request/response shapes: new `CartDto`/`CartItemDto` (distinct from admin and public-catalog DTOs), add/update-item request bodies
- Validation schemas: `productId` (must reference an existing `ACTIVE` product), `quantity` (positive integer, reasonable upper bound)
- Database tables/models: new `Cart`, `CartItem`; reads `Product`/`InventoryItem` (read-only, no inventory enforcement this pass)
- Env vars: existing `BACKEND_URL`; new `CART_COOKIE_NAME` (optional override, mirroring `AUTH_SESSION_COOKIE_NAME`'s convention) with a sensible default

### Implementation Plan
1. Add `Cart`/`CartItem` Prisma models, the `quantity > 0` check constraint, and a migration; regenerate the client.
2. Add `backend/src/lib/cart/token.ts` (reusing the hash function shape from `session.ts`) and `backend/src/lib/cart/cart.ts` (DTO mapping, get-or-create, add/update/remove logic).
3. Implement the three backend routes and verify every case with `curl` against the real database (empty cart, add, add-again-increments, update, remove, invalid product, draft/archived product, non-positive quantity, missing item id).
4. Add the frontend cart BFF proxy, `Cart`/`CartItem` contracts, and a client-side cart fetch/mutate helper.
5. Add the cart page, an "Add to cart" control on the product detail page, and a live cart count in the storefront header; verify the full browser-facing flow including a fresh-browser (no cookie) visit.
6. Add a Playwright E2E spec covering add → view → update quantity → remove, plus the invalid-input failure cases.

### Verification Plan
- Manual: `curl` every route for the success path and every listed failure case; confirm no cookie/row is created by a bare `GET /api/cart`; confirm the cookie appears only after the first successful `POST`.
- Automated: backend/frontend lint and production builds; new `e2e/storefront-cart.spec.ts`.
- Failure cases: nonexistent product id, `DRAFT`/`ARCHIVED` product id, zero/negative/non-integer quantity, updating/removing an item id that doesn't belong to the caller's cart, missing/invalid cart cookie on update/remove.

### Files Expected To Change
- `backend/prisma/schema.prisma`
- `backend/prisma/migrations/**`
- `backend/src/lib/cart/token.ts`
- `backend/src/lib/cart/cart.ts`
- `backend/src/app/api/cart/route.ts`
- `backend/src/app/api/cart/items/route.ts`
- `backend/src/app/api/cart/items/[itemId]/route.ts`
- `frontend/src/app/api/cart/[[...path]]/route.ts`
- `frontend/src/lib/cart/contracts.ts`
- `frontend/src/lib/cart/client.ts`
- `frontend/src/app/(storefront)/cart/page.tsx`
- `frontend/src/components/storefront/add-to-cart-button.tsx`
- `frontend/src/components/storefront/cart-count.tsx`
- `frontend/src/components/storefront/storefront-header.tsx`
- `frontend/src/app/(storefront)/products/[slug]/page.tsx`
- `frontend/src/app/globals.css`
- `e2e/storefront-cart.spec.ts`
- `task.md`

### Risks
- a visitor with cookies blocked/cleared loses their cart with no recovery path — acceptable for guest-only MVP cart, same tradeoff every cookie-based guest cart makes
- no stock enforcement at add-time means a cart can reference more units than are in stock; checkout (TASK-014) must be the actual enforcement point
- `CartItem`'s `onDelete: Cascade` from `Product` means a product deleted by an admin silently disappears from any cart holding it, with no notice to the visitor until they next view their cart

### Notes
- This is the first of PHASE-3's four exit criteria; checkout, payment session, and order confirmation are separate follow-up tasks.

### Completion Record
- Implementation Summary:
  - Added `Cart`/`CartItem` Prisma models (`CartItem.quantity > 0` DB check constraint, `@@unique([cartId, productId])`, cascade delete from both `Cart` and `Product`) and a committed migration.
  - Added `backend/src/lib/cart/token.ts`, reusing the exact opaque-token/SHA-256-hash/HttpOnly-cookie pattern already verified in `backend/src/lib/auth/session.ts`, with a 30-day cookie TTL (`cart_token`, overridable via `CART_COOKIE_NAME`).
  - Added `backend/src/lib/cart/cart.ts`: Zod schemas (`addCartItemSchema`, `updateCartItemSchema`), `InvalidProductError`/`CartItemNotFoundError`, cart DTO mapping (live product price, no snapshot), and lazy get-or-create semantics — a bare `GET` never creates a `Cart` row or sets a cookie; only a successful-validation `POST` does.
  - Added the three backend routes: `GET /api/cart`, `POST /api/cart/items` (increments existing line or creates one), `PATCH /api/cart/items/:itemId`, `DELETE /api/cart/items/:itemId`.
  - Added the frontend same-origin BFF proxy (`frontend/src/app/api/cart/[[...path]]/route.ts`), reusing the exact catch-all/`Set-Cookie`-forwarding pattern already verified for the admin BFF, plus `lib/cart/{contracts,client}.ts` for client-side cart calls with `cache: "no-store"` semantics (never `revalidate: 60`, since cart contents are visitor-specific).
  - Added `AddToCartButton` (product detail page) and `CartCount` (header) Client Components, synchronized via a `window` `cart:updated` custom event so both stay in sync without a shared state library.
  - Added the `/cart` page as a fully client-rendered page (quantity stepper, remove button, subtotal, empty/loading/error states) since the whole page is interactive.
  - Added `e2e/storefront-cart.spec.ts` covering add → view → update quantity → remove, and a separate out-of-stock disabled-button case.
- Verification Evidence:
  - Backend routes verified directly with `curl` against the real database: bare `GET /api/cart` returns an empty cart and sets no cookie; first `POST` mints a `cart_token` cookie and creates the `Cart` row; adding the same product twice increments one line to quantity 3 (not two lines); `PATCH` sets an absolute quantity; `DELETE` empties the cart; nonexistent product, `DRAFT` product, and `ARCHIVED` product each returned `400 VALIDATION_ERROR`; zero/negative/non-integer quantity each returned `400 VALIDATION_ERROR`; updating/removing a nonexistent item id, and updating/removing with no cart cookie at all, each returned `404 NOT_FOUND`. All temporary product fixtures used for this were deleted afterward.
  - Confirmed the same full flow (mint cookie, add, view, update, delete) through the frontend BFF proxy with `curl`, verifying `Set-Cookie` forwards correctly cross-origin-free.
  - `npm run lint:backend`, `npm run lint:frontend`, `npm run build:backend`, `npm run build:frontend` all passed.
  - `npm run test:e2e -- e2e/storefront-cart.spec.ts` passed both tests (full add/view/update/remove flow, out-of-stock disabled state).
  - Full `npm run test:e2e` run: 6/8 pass (both new cart specs, all 4 storefront-browse specs). The 2 failures are `admin-categories`/`admin-products` — pre-existing, unrelated to this task (see Known Limitations).
- Known Limitations:
  - A live database mid-implementation surfaced a real footgun, now on record: an already-running `next dev` process does not pick up a regenerated Prisma Client (new models like `prisma.cart` are undefined on its stale in-memory client reference) until the process is restarted. The first `POST /api/cart/items` attempt against a pre-existing dev server returned a bare `500` with no useful client-side detail until the server was restarted. No code fix applies here; noting it because it will recur for any future schema change made while a dev server is already running.
  - Real, previously-created clothing catalog data ("T-Shirts" category / "Classic Crew Tee" product, created earlier this session to re-verify PHASE-2) breaks `e2e/admin-categories.spec.ts` and `e2e/admin-products.spec.ts` again, the same way stray fruit test data did before TASK-012's cleanup — both specs assert a fully empty catalog after deleting only their own fixture, which doesn't hold once any other real catalog data exists. This is not caused by this task's code changes and reproduces with or without cart work; it is a structural fragility in those two specs (they should assert against their own created row, not against total catalog emptiness) rather than something to fix by deleting real seed data again without asking.
  - No stock enforcement at add-to-cart time, and no snapshot of price/name into `CartItem` — both deliberately deferred to checkout (TASK-014) per this task's Implementation Decision.
  - No cart-abandonment cleanup job exists; empty/expired `Cart` rows accumulate with no TTL-based deletion (cookie itself expires client-side after 30 days, but the server-side row is not proactively pruned).
- Follow-up Tasks:
  - checkout, payment session initiation, order confirmation (TASK-014, PHASE-3's remaining exit criteria)
  - stock/inventory enforcement at checkout time
  - price/name snapshot into order line items at the moment of purchase
  - decide whether `admin-categories.spec.ts`/`admin-products.spec.ts` should assert against their own fixture instead of total catalog emptiness, so they stop breaking every time real catalog data accumulates
  - cart-abandonment cleanup job (delete/expire old empty carts), if it becomes a real operational need

## TASK-014: Implement Checkout, Payment Session, and Order Confirmation

### Metadata
- Status: verified
- Owner: Codex
- Area: shared
- Priority: P0
- Depends on: TASK-013
- Blocks: PHASE-3 exit (this task covers its remaining three exit criteria); PHASE-4 order operations
- Last Updated: 2026-07-10

### Objective
- Let a guest turn a cart into an order: capture contact/shipping details, validate them, initiate a real payment session with Hubtel, and show an order confirmation once payment completes.

### Problem
- TASK-013 lets a visitor build a cart, but there is no way to turn that cart into a real order or pay for it.
- `requirement.md` requires guest checkout, a payment session flow, and an order confirmation page; none exist yet.

### Acceptance Criteria
- [x] A guest with a non-empty cart can submit a checkout form (email, shipping name/address) that is validated server-side.
- [x] Submitting checkout creates an `Order` with snapshotted line items (name, unit price, quantity, currency) independent of the live `Product`/`Cart` rows.
- [ ] Checkout initiates a real Hubtel Online Checkout payment session and redirects the browser to Hubtel's `checkoutUrl` when Hubtel credentials are configured. **Not verified**: no live Hubtel credentials are available in this environment (user's explicit choice), so `HubtelPaymentAdapter` was never exercised against the real API. See Known Limitations.
- [x] When Hubtel credentials are not configured, checkout falls back to a local mock checkout page that can simulate both a successful payment and a cancelled one, so the full order lifecycle is testable without live credentials.
- [x] The callback contract works exactly as Hubtel's real webhook would use it: `POST /api/checkout/callback` with a synthetic Hubtel-shaped payload (`ClientReference`/`Status`) marked a real order `PAID` exactly once, using the per-order verification token rather than the raw order id; an unknown token and a replay against an already-`PAID` order were both safely ignored.
- [x] A successful payment decrements each ordered product's inventory, clamped at zero, without violating the existing `quantity >= 0` database check constraint.
- [x] The order confirmation page shows order contents and total for a `PAID` order, a "still confirming" state for a not-yet-`PAID` order, and a failure state (linking to `/categories` to continue shopping, rather than back to `/checkout`, since checkout deletes the cart at initiation time and would show an empty-cart state — see Known Limitations) for `FAILED`/`CANCELLED`.
- [x] Checkout is rejected with the common API failure envelope for an empty cart, missing/invalid required fields, and a cart item whose product has since become unavailable.
- [x] Frontend/backend lint and builds pass; the flow (real path via the mock adapter, since live Hubtel credentials are not available in this environment) is exercised by a Playwright E2E spec covering both a successful and a cancelled payment.

### In Scope
- `Order`/`OrderItem`/`PaymentSession` Prisma models and migration
- server-side checkout input validation (contact + shipping address)
- cart-to-order conversion with price/name snapshotting
- a provider-agnostic payment adapter interface, a `HubtelPaymentAdapter` implementing Hubtel's documented Online Checkout contract, and a `MockPaymentAdapter` used automatically when Hubtel credentials are absent
- Hubtel callback (webhook) handling with per-order verification token
- inventory decrement on successful payment
- checkout page, mock checkout page (fallback only), order confirmation page

### Out of Scope
- tax and shipping-cost calculation (`totalAmount` = `subtotalAmount` for MVP; no requirement calls for these yet)
- customer order lookup by order id + email (PHASE-4's exit criterion, not PHASE-3's)
- admin order list/detail/status update (PHASE-4)
- refunds, partial payments, saved payment methods, multiple shipping methods
- inventory reservation/locking against concurrent overselling (decrement is best-effort and clamped, not reservation-based)
- transactional email (`requirement.md` lists it as a platform integration point, but no task has scoped the email adapter yet)

### Internet Research
- Research Date: 2026-07-10
- Summary:
  - Currency researched and fixed as `GHS` since TASK-008; general search for "Ghana payment gateway 2026" (Paystack vs Stripe) confirmed Paystack/Hubtel-class local processors are the standard fit for GHS settlement, but the user explicitly chose **Hubtel** over the initially-researched Paystack, so Hubtel is this task's binding decision regardless of that comparison.
  - Hubtel's Online Checkout contract (pieced together via web search across `businessdocs-developers.hubtel.com/docs/api-reference-online-checkout`, the `hubtel/hubtel-web-merchant-checkout-sdk` GitHub repo, and a third-party integration write-up, since Hubtel's actual API reference pages are behind client-side-rendered docs that plain HTML fetches cannot read): `POST https://payproxyapi.hubtel.com/items/initiate` with HTTP Basic auth (Hubtel ClientId/ClientSecret), a JSON body (`totalAmount`, `description`, `callbackUrl`, `returnUrl`, `cancellationUrl`, `merchantAccountNumber`, `clientReference`, optional `payeeName`/`payeeEmail`/`payeeMobileNumber`), and a success response shaped `{ responseCode: "0000", data: { checkoutUrl, checkoutId, clientReference } }`.
  - Hubtel's callback (webhook) POSTs fields including `ClientReference`, `Status`, `Amount`, `Description` to the merchant's `callbackUrl`. Critically, a third-party integration write-up explicitly states Hubtel's redirect checkout **does not provide a signature or other webhook-authenticity mechanism** the way Stripe/Paystack do, and recommends mitigating this by generating a one-time, unguessable verification token server-side and sending *that* (not the raw order id) as `clientReference`, then only trusting a callback whose `ClientReference` matches a live, unconsumed token.
  - Confirmed via `backend/prisma/schema.prisma` (already read this session) that `InventoryItem.quantity` has a `CHECK (quantity >= 0)` constraint (from TASK-008) and no reservation/locking mechanism exists, so a naive decrement on payment success must clamp at zero in application code rather than blindly subtracting, to avoid a constraint-violation `500` on any oversold item.
- Decision Drivers:
  - keep the payment integration behind an adapter interface per `design.md`'s explicit rule ("Payments must be behind a provider adapter"), so Hubtel specifics never leak into checkout/order logic,
  - make the whole order lifecycle (create → pay → confirm) verifiable in this environment without live Hubtel credentials, per the user's explicit choice to build a mock fallback,
  - mitigate Hubtel's documented lack of callback authenticity with the same one-time-token approach a real Hubtel integration write-up recommends, rather than trusting the callback body blindly,
  - snapshot order line items now (deferred from TASK-013) since a real order is finally being created.

### Sources
- [Hubtel Developer's Portal](https://developers.hubtel.com/) - top-level portal (detailed API reference pages are client-rendered and not fetchable as plain HTML from this environment)
- [Hubtel Online Checkout API Reference](https://businessdocs-developers.hubtel.com/docs/api-reference-online-checkout) - canonical reference (content not directly fetchable here; fields cross-confirmed via search results and the SDK repo below)
- [hubtel/hubtel-web-merchant-checkout-sdk](https://github.com/hubtel/hubtel-web-merchant-checkout-sdk) - official Hubtel-maintained checkout SDK confirming the `/items/initiate` contract
- [ExpressJs, Hubtel Online Checkout Integration and Security Matters (Medium)](https://medium.com/@verbsgh/expressjs-hubtel-online-checkout-integration-and-security-matters-3a2a2b9bbd88) - real integration write-up confirming the request/response/callback field shapes and explicitly documenting the missing callback-signature problem and the one-time-token mitigation
- `backend/prisma/schema.prisma` - authoritative current schema; confirms the existing `InventoryItem.quantity >= 0` check constraint this task's inventory decrement must respect

### Implementation Decision
- Chosen approach:
  - `Order` model: guest contact (`customerEmail`, `customerPhone?`), shipping fields (`shippingName`, `shippingLine1`, `shippingLine2?`, `shippingCity`, `shippingRegion?`, `shippingPostalCode?`, `shippingCountry` default `"GH"`), `status` (`PENDING_PAYMENT | PAID | CANCELLED | FAILED`), `currency`, `subtotalAmount`, `totalAmount` (equal to subtotal for MVP), `paidAt?`.
  - `OrderItem` model: snapshotted `productName`, `unitPriceAmount`, `currency`, `quantity`, `lineSubtotalAmount`, plus a nullable `productId` (`onDelete: SetNull`) kept only for traceability, never for live lookups.
  - `PaymentSession` model: 1:1 with `Order`, `provider` (`HUBTEL` for now), `verificationToken` (unique, random, sent to Hubtel as `clientReference` instead of the raw order id), `checkoutId?`, `checkoutUrl?`, `status` (`INITIATED | COMPLETED | FAILED`), `rawCallbackPayload Json?` for audit.
  - `lib/payments/adapter.ts` defines a provider-agnostic `PaymentAdapter` interface (`initiateCheckout({ orderId, verificationToken, amount, currency, customerEmail, returnUrl, cancellationUrl, callbackUrl }) => Promise<{ checkoutUrl, providerReference }>`). `lib/payments/hubtel.ts` implements it per the researched contract; `lib/payments/mock.ts` implements it by pointing `checkoutUrl` at a same-origin mock checkout page instead of calling any external API. `getPaymentAdapter()` picks Hubtel when `HUBTEL_CLIENT_ID`/`HUBTEL_CLIENT_SECRET`/`HUBTEL_MERCHANT_ACCOUNT_NUMBER` are all set in the environment, otherwise the mock — this is the only place that ever branches on provider identity.
  - `POST /api/checkout` validates the request body, re-reads the guest's current cart server-side (never trusts client-submitted line items or prices), rejects an empty cart or any cart item whose product is no longer `ACTIVE`, creates `Order`+`OrderItem`s from live product data, creates a `PaymentSession`, calls the adapter, and returns the `checkoutUrl` for the frontend to redirect to.
  - `POST /api/checkout/callback` (unauthenticated, since Hubtel calls it directly) looks up the `PaymentSession` by `verificationToken` from the callback's `ClientReference`, ignores unknown/already-consumed tokens, and on a success status marks the order `PAID` (idempotent) and decrements each ordered product's `InventoryItem.quantity` by `min(orderedQuantity, currentQuantity)` so it can never go negative.
  - Frontend: `/checkout` (guest form + submit), `/checkout/mock/[orderId]` (mock-only simulated Hubtel page with "Pay now"/"Cancel" buttons that call the same callback/cancellation endpoints a real Hubtel redirect would trigger), `/checkout/confirmation/[orderId]` (polls order status briefly while `PENDING_PAYMENT`, then shows paid/failed state).
- Why this approach:
  - the adapter boundary means swapping Hubtel for a different provider later, or turning on real credentials, touches only `lib/payments/**`, never checkout/order logic,
  - re-reading the cart server-side instead of trusting client-submitted items/prices prevents a guest from checking out with tampered prices or removed products,
  - the verification-token mitigation is a concrete, researched response to Hubtel's documented lack of callback authenticity, rather than either ignoring the gap or inventing an ad hoc scheme,
  - clamped inventory decrement avoids a `500` from the existing `CHECK (quantity >= 0)` constraint under oversell conditions instead of silently letting stock go negative.
- Rejected alternatives:
  - trusting the client-submitted cart contents/prices at checkout time (rejected: a guest could submit arbitrary prices or already-removed products),
  - using the raw `Order.id` as Hubtel's `clientReference` (rejected: with no callback signature, anyone who learned or guessed an order id could POST a fake "paid" callback; a separate random verification token narrows this),
  - full inventory reservation/locking at cart or checkout time (rejected: real oversell-prevention infrastructure beyond MVP scope; best-effort clamped decrement at payment time is the documented, accepted tradeoff),
  - blocking this task entirely until real Hubtel credentials are available (rejected: the user explicitly asked for a mock-fallback design so the rest of the flow can be built and verified now).

### Contracts Affected
- Routes: `POST /api/checkout`, `POST /api/checkout/callback`, `GET /api/checkout/orders/:orderId` (order status for the confirmation page); mock-only `POST /api/checkout/mock/:orderId/complete` and `POST /api/checkout/mock/:orderId/cancel`; frontend BFF equivalents; new frontend pages `/checkout`, `/checkout/mock/[orderId]`, `/checkout/confirmation/[orderId]`
- Request/response shapes: checkout input (contact + shipping fields), `OrderDto`/`OrderItemDto` (distinct from admin/cart DTOs), payment adapter interface
- Validation schemas: email, shipping address fields, cart-not-empty and product-still-active checks
- Database tables/models: new `Order`, `OrderItem`, `PaymentSession`; reads/writes `InventoryItem` (decrement on payment success); reads `Cart`/`CartItem`/`Product` (read-only at checkout time)
- Env vars: `HUBTEL_CLIENT_ID`, `HUBTEL_CLIENT_SECRET`, `HUBTEL_MERCHANT_ACCOUNT_NUMBER` (all optional — absence triggers the mock adapter), existing `BACKEND_URL`

### Implementation Plan
1. Add `Order`/`OrderItem`/`PaymentSession` Prisma models, migration, and regenerate the client.
2. Add `lib/payments/{adapter,hubtel,mock}.ts` and `lib/orders/order.ts` (validation, cart-to-order conversion, DTO mapping).
3. Implement `POST /api/checkout`, `POST /api/checkout/callback`, `GET /api/checkout/orders/:orderId`, and the mock-only complete/cancel routes; verify every case with `curl` against the real database using the mock adapter.
4. Add the frontend BFF proxy, contracts, and client helpers.
5. Build the checkout page, mock checkout page, and confirmation page; verify the full browser-facing flow for both a successful and a cancelled mock payment.
6. Add a Playwright E2E spec covering both outcomes.

### Verification Plan
- Manual: `curl` every route for the success path and failure cases (empty cart, missing required field, product no longer active); walk the full mock-adapter flow in a browser for both a completed and a cancelled payment; confirm inventory decremented correctly and confirm it clamps at zero rather than erroring when oversold.
- Automated: backend/frontend lint and production builds; new `e2e/storefront-checkout.spec.ts`.
- Failure cases: empty cart, missing/invalid contact or shipping fields, checkout attempted on a product that became inactive after being added to cart, a callback with an unknown/already-consumed verification token, a callback replay against an already-`PAID` order.

### Files Expected To Change
- `backend/prisma/schema.prisma`
- `backend/prisma/migrations/**`
- `backend/src/lib/payments/adapter.ts`
- `backend/src/lib/payments/hubtel.ts`
- `backend/src/lib/payments/mock.ts`
- `backend/src/lib/orders/order.ts`
- `backend/src/app/api/checkout/route.ts`
- `backend/src/app/api/checkout/callback/route.ts`
- `backend/src/app/api/checkout/orders/[orderId]/route.ts`
- `backend/src/app/api/checkout/mock/[orderId]/complete/route.ts`
- `backend/src/app/api/checkout/mock/[orderId]/cancel/route.ts`
- `frontend/src/app/api/checkout/[[...path]]/route.ts`
- `frontend/src/lib/checkout/contracts.ts`
- `frontend/src/lib/checkout/client.ts`
- `frontend/src/app/(storefront)/checkout/page.tsx`
- `frontend/src/app/(storefront)/checkout/mock/[orderId]/page.tsx`
- `frontend/src/app/(storefront)/checkout/confirmation/[orderId]/page.tsx`
- `frontend/src/app/globals.css`
- `e2e/storefront-checkout.spec.ts`
- `task.md`

### Risks
- Hubtel's actual production contract could not be directly fetched (docs are client-rendered) and was pieced together from search results and a third-party SDK/write-up rather than read first-hand from the canonical reference; the real adapter should be re-verified field-by-field against Hubtel's own docs (or with a real sandbox account) before going live
- the verification-token mitigation reduces but does not eliminate callback forgery risk; a production deployment should ask Hubtel for a stronger authenticity mechanism or poll a transaction-status API if one exists
- clamped inventory decrement means overselling is possible under concurrent checkouts; acceptable for MVP, not for real launch volume

### Notes
- This task closes PHASE-3's remaining exit criteria once verified.
- The E2E spec and manual verification in this environment necessarily exercise the mock adapter path, since live Hubtel credentials are not available; the Hubtel adapter code is written to the researched contract but its real network call is unverified against a live Hubtel endpoint.

### Completion Record
- Implementation Summary:
  - Added `Order`/`OrderItem`/`PaymentSession` Prisma models and migration, with `CHECK` constraints matching the project's established convention (non-negative amounts, positive `OrderItem.quantity`, ISO-shaped currency).
  - Added `lib/payments/{adapter,hubtel,mock,factory}.ts`: a provider-agnostic `PaymentAdapter` interface, `HubtelPaymentAdapter` implementing the researched Hubtel Online Checkout contract (`POST https://payproxyapi.hubtel.com/items/initiate`, Basic auth, `checkoutUrl` response), `MockPaymentAdapter` pointing at a local `/checkout/mock/:orderId` page, and `getPaymentAdapter()`/`isMockPaymentsActive()` selecting between them based on whether `HUBTEL_CLIENT_ID`/`HUBTEL_CLIENT_SECRET`/`HUBTEL_MERCHANT_ACCOUNT_NUMBER` are all set.
  - Added `lib/orders/order.ts`: checkout Zod schema, cart-to-order conversion (re-reads the cart server-side, rejects empty carts and inactive products, snapshots price/name into `OrderItem`, deletes the cart on successful order creation), a random per-order `verificationToken` sent to the adapter instead of the raw order id, `markOrderPaid` (idempotent, clamped inventory decrement via raw SQL `GREATEST(quantity - n, 0)`), `handleHubtelCallback`, and `cancelOrder`.
  - Added five backend routes: `POST /api/checkout`, `POST /api/checkout/callback` (Hubtel webhook target), `GET /api/checkout/orders/:orderId`, `POST /api/checkout/orders/:orderId/cancel`, and a mock-only `POST /api/checkout/mock/:orderId/complete` that 404s if real Hubtel credentials are configured (so it can never be used to fake-pay a real order in a live deployment).
  - Added the frontend BFF proxy, contracts, and client helpers, plus three pages: `/checkout` (form + live cart summary), `/checkout/mock/[orderId]` (simulated Hubtel page with Pay/Cancel), `/checkout/confirmation/[orderId]` (polls briefly while `PENDING_PAYMENT`, then shows paid/cancelled/failed state; handles the `?cancelled=1` query flag from a Hubtel-style cancellation redirect by calling the cancel endpoint before displaying).
  - Added a "Checkout" link on the cart page and `e2e/storefront-checkout.spec.ts` covering a full successful mock payment, a cancelled mock payment, and the empty-cart rejection.
- Verification Evidence:
  - Backend routes verified directly with `curl` against the real database: missing-field checkout returned `400 VALIDATION_ERROR` listing every missing field; a valid checkout created the order, deleted the cart, and returned a `checkoutUrl` pointing at the mock page; the order started `PENDING_PAYMENT`; `POST .../mock/:orderId/complete` moved it to `PAID` with a `paidAt` timestamp and decremented real inventory from 25 → 23 for a quantity-2 order; calling `complete` again was a no-op (stock stayed at 23, confirming idempotency); an empty cart and a cart containing a product archived mid-checkout each returned `400 VALIDATION_ERROR` with a clear message.
  - **Bug found and fixed during manual verification**: `markOrderPaid` originally only skipped orders already `PAID`, so completing a `CANCELLED` order still flipped it to `PAID` and incorrectly decremented inventory (confirmed: stock dropped from 23 to 22 on a cancelled order). Fixed to only transition orders that are still `PENDING_PAYMENT`; re-verified afterward that completing a cancelled order is now a no-op and stock is unaffected. The incorrectly-decremented stock was manually restored to 23 before continuing.
  - Directly verified the real callback contract (not just the mock-complete shortcut) by `curl`-ing `POST /api/checkout/callback` with a synthetic Hubtel-shaped payload (`ClientReference`/`Status`/`Amount`) against a real order's verification token: the order moved to `PAID`. An unknown/fake token and a replay against an already-`PAID` order were both safely ignored (no error, no double-processing).
  - Confirmed the same checkout → mock-pay → confirmation flow through the frontend BFF proxy with `curl` (cookie/session forwarding correct end-to-end).
  - `npm run lint:backend`, `npm run lint:frontend`, `npm run build:backend`, `npm run build:frontend` all passed.
  - `npm run test:e2e -- e2e/storefront-checkout.spec.ts` passed all 3 tests in a real browser (successful payment → confirmation with order contents visible, cancelled payment → cancelled state, empty-cart rejection).
  - Full `npm run test:e2e` run: 9/11 pass (all 3 new checkout specs, all 4 storefront-browse specs, both cart specs). The 2 failures are the same pre-existing `admin-categories`/`admin-products` fragility already on record from TASK-013 (real "Classic Crew Tee" catalog data breaks their total-emptiness assertion) — confirmed unrelated to this task's changes.
- Known Limitations:
  - **The Hubtel adapter's real network call was never exercised.** Its contract was pieced together from web search results and a third-party integration write-up because Hubtel's canonical API reference (`businessdocs-developers.hubtel.com`) is client-rendered and not readable by a plain HTML fetch in this environment. Before going live, `HubtelPaymentAdapter` needs re-verification against Hubtel's own docs or a real sandbox account — in particular, whether `totalAmount` is really expected in major units (GHS, as coded) versus minor units, since that assumption was inferred rather than confirmed from a primary source.
  - **Callback authenticity is mitigated, not solved.** Hubtel's redirect checkout has no callback signature. The per-order random `verificationToken` (24 random bytes, base64url) narrows the forgery window versus using the raw order id, but anyone who intercepted or somehow learned a live token could still POST a fake success callback. A production deployment should ask Hubtel for a stronger mechanism or poll a transaction-status API if one exists.
  - **No cart recovery after a failed/cancelled payment.** The cart is deleted at checkout submission time (before payment completes), so a guest whose payment is cancelled or fails has to re-add items from scratch; the confirmation page's failure state links to `/categories` rather than back to checkout for this reason. Rebuilding the cart from the (still-snapshotted) `OrderItem`s of the failed order would fix this but was judged out of scope for this pass.
  - Inventory decrement is best-effort and clamped at zero, not reservation-based — two concurrent guests can both "successfully" buy the last unit of a low-stock item. Acceptable for MVP per this task's Implementation Decision; not for real launch volume.
- Follow-up Tasks:
  - re-verify `HubtelPaymentAdapter` against Hubtel's real docs or a sandbox account, and switch it on via `HUBTEL_CLIENT_ID`/`HUBTEL_CLIENT_SECRET`/`HUBTEL_MERCHANT_ACCOUNT_NUMBER` once available
  - stronger callback authenticity (ask Hubtel for a signature mechanism, or add a transaction-status polling fallback)
  - cart recovery/rebuild after a failed or cancelled checkout
  - admin order list/detail/status update, customer order lookup by order id + email (PHASE-4)
  - inventory reservation/locking if oversell under concurrency becomes a real problem
  - transactional email on order confirmation (platform integration point named in `requirement.md`, not yet scoped to any task)

## TASK-015: Implement Admin Order Management

### Metadata
- Status: verified
- Owner: Codex
- Area: shared
- Priority: P0
- Depends on: TASK-006, TASK-014
- Blocks: PHASE-4's "admin can view and update orders" exit criterion
- Last Updated: 2026-07-10

### Objective
- Let an authenticated admin see every order and mark a paid order as fulfilled.

### Problem
- TASK-014 creates real `Order` rows, but the only way to see one today is a direct database query; there is no admin list, detail view, or status update.
- `requirement.md` lists "order list, order detail, order status update" as an admin requirement; `design.md`'s "Orders" nav entry has been a disabled placeholder since TASK-007.

### Acceptance Criteria
- [x] Authenticated admins can list all orders with customer email, payment status, fulfillment status, total, item count, and date.
- [x] Authenticated admins can view a single order's full detail: shipping address, line items, payment status, fulfillment status.
- [x] An admin can mark a `PAID` order `FULFILLED`, and unmark it back to `UNFULFILLED`.
- [x] Fulfillment status cannot be changed on an order that is not `PAID` (a `PENDING_PAYMENT`/`CANCELLED`/`FAILED` order has nothing to fulfill yet).
- [x] Unauthenticated requests to every order route are rejected with `401`.
- [x] The "Orders" admin nav entry is enabled and links to a working page, replacing the disabled placeholder from TASK-007.
- [x] Empty state exists for zero orders.
- [x] Frontend/backend lint and builds pass; the flow is exercised by a Playwright E2E spec.

### In Scope
- `Order.fulfillmentStatus` field and migration
- `GET /api/admin/orders`, `GET /api/admin/orders/:id`, `PATCH /api/admin/orders/:id` (fulfillment status only)
- admin order list + detail UI, enabling the existing "Orders" nav entry

### Out of Scope
- editing shipping address, line items, or amounts after order creation
- refunds, partial fulfillment, multi-shipment tracking numbers
- customer order lookup (separate task, guest-facing not admin-facing)
- admin analytics dashboard (TASK-004, separate task)
- re-triggering a payment session or resending a confirmation email from the admin UI

### Internet Research
- Research Date: 2026-07-10
- Summary: no new framework surface is introduced by this task. It reuses the exact `requireAdminSession` guard (TASK-006), Route Handler `params: Promise<...>` pattern, and Prisma `select`-shaped query style already verified working for categories/products/inventory (TASK-009/TASK-010/TASK-011). Confirmed via `backend/prisma/schema.prisma` (already the authoritative source this session) that `Order.status` is a payment-lifecycle enum (`PENDING_PAYMENT | PAID | CANCELLED | FAILED`) with no existing field for admin-driven fulfillment state, so a new `fulfillmentStatus` field is needed rather than overloading `status`.
- Decision Drivers:
  - keep payment status (`status`, driven by the payment adapter/callback) and fulfillment status (`fulfillmentStatus`, driven by admin action) as separate concerns, since conflating them into one enum would make an admin action capable of accidentally reverting a payment state,
  - reuse the exact authorization/route/DTO conventions already verified for categories/products/inventory rather than inventing new ones,
  - allow both `SUPER_ADMIN` and `STAFF` to update fulfillment status, unlike catalog mutations which are `SUPER_ADMIN`-only: marking an order shipped is routine day-to-day fulfillment work, not structural catalog change, so the least-privilege boundary sits in a different place here.
- Sources
- existing verified code: `backend/src/lib/auth/authorization.ts`, `backend/src/app/api/admin/products/**`, `backend/src/app/api/admin/products/[id]/inventory/route.ts` — proven Route Handler/Prisma/auth pattern for this exact stack
- `backend/prisma/schema.prisma` — authoritative current `Order` shape

### Implementation Decision
- Chosen approach:
  - Add `enum FulfillmentStatus { UNFULFILLED FULFILLED }` and `Order.fulfillmentStatus FulfillmentStatus @default(UNFULFILLED)`.
  - `GET /api/admin/orders` (any authenticated role) returns a list DTO (`id`, `customerEmail`, `status`, `fulfillmentStatus`, `totalAmount`, `currency`, `itemCount`, `createdAt`), newest first.
  - `GET /api/admin/orders/:id` (any authenticated role) returns the full detail DTO (shipping fields, line items, payment/fulfillment status).
  - `PATCH /api/admin/orders/:id` (any authenticated role — see Decision Drivers) accepts `{ fulfillmentStatus }`, rejects with `409 CONFLICT` if the order's `status` is not `PAID`, otherwise updates and returns the detail DTO.
  - Frontend: enable the existing disabled "Orders" nav entry, add `/admin/orders` (list) with an expandable row/drawer reusing the category/product manager's editor CSS conventions for the detail + fulfillment toggle, and a same-origin BFF proxy mirroring the existing admin catch-all pattern.
- Why this approach:
  - matches every already-verified admin CRUD convention in this codebase (guard, DTO, route shape, proxy),
  - separating payment and fulfillment status prevents an admin action from ever touching payment state,
  - a `409` for fulfillment changes on a non-`PAID` order gives the UI a precise, actionable conflict rather than a generic validation error.
- Rejected alternatives:
  - adding `FULFILLED` as a value inside the existing `OrderStatus` enum (rejected: conflates payment and fulfillment state, and would make `PAID → FULFILLED` look like a payment-state transition to any code reading `status`),
  - restricting fulfillment updates to `SUPER_ADMIN` only, matching catalog mutations (rejected: unlike catalog structure changes, marking an order fulfilled is routine operational work better suited to `STAFF`),
  - building shipment tracking/multi-package fulfillment now (rejected: no requirement calls for it; a single fulfilled/unfulfilled flag is the documented MVP scope).

### Contracts Affected
- Routes: `/api/admin/orders`, `/api/admin/orders/:id`, frontend BFF equivalents
- Request/response shapes: `AdminOrderSummary`, `AdminOrderDetail` DTOs, fulfillment update input
- Validation schemas: `fulfillmentStatus` enum value
- Database tables/models: `Order` (new `fulfillmentStatus` field, no schema change to `OrderItem`/`PaymentSession`)
- Env vars: existing `BACKEND_URL`

### Implementation Plan
1. Add `FulfillmentStatus` enum and `Order.fulfillmentStatus`, migrate.
2. Add `lib/orders/admin.ts` (list/detail DTO mapping, fulfillment update with the `409` guard).
3. Implement the three backend routes; verify every case with `curl` against the real database and real orders from TASK-014's testing.
4. Add the frontend BFF proxy, contracts, and server loader; enable the "Orders" nav entry.
5. Build the order list + detail/fulfillment UI; verify the full browser-facing flow.
6. Add a Playwright E2E spec.

### Verification Plan
- Manual: list orders, view a detail, mark `PAID` fulfilled, unmark it, attempt to change fulfillment on a `PENDING_PAYMENT`/`CANCELLED` order (expect `409`), unauthenticated access to each route (expect `401`).
- Automated: backend/frontend lint and production builds; new `e2e/admin-orders.spec.ts`.
- Failure cases: unauthenticated request, nonexistent order id, fulfillment change on a non-`PAID` order.

### Files Expected To Change
- `backend/prisma/schema.prisma`
- `backend/prisma/migrations/**`
- `backend/src/lib/orders/admin.ts`
- `backend/src/app/api/admin/orders/route.ts`
- `backend/src/app/api/admin/orders/[id]/route.ts`
- `frontend/src/app/api/admin/orders/[[...path]]/route.ts`
- `frontend/src/lib/admin/contracts.ts`
- `frontend/src/lib/admin/backend.ts`
- `frontend/src/components/admin/admin-shell.tsx`
- `frontend/src/components/admin/order-manager.tsx`
- `frontend/src/app/admin/(protected)/orders/page.tsx`
- `frontend/src/app/globals.css`
- `e2e/admin-orders.spec.ts`
- `task.md`

### Risks
- real order data accumulated during TASK-013/TASK-014 testing/verification will appear in the admin order list once this ships; not a defect, but worth expecting when first viewing the page

### Notes
- This closes one of PHASE-4's three exit criteria; customer order lookup and admin analytics are separate follow-up tasks.

### Completion Record
- Implementation Summary:
  - Added `FulfillmentStatus` enum and `Order.fulfillmentStatus` (default `UNFULFILLED`), migrated.
  - Added `lib/orders/admin.ts`: list/detail DTO mapping and `updateOrderFulfillment`, which throws a distinct `OrderNotPaidError` (mapped to `409 CONFLICT`) when fulfillment is attempted on a non-`PAID` order.
  - Added `GET /api/admin/orders`, `GET /api/admin/orders/:id`, `PATCH /api/admin/orders/:id`, all behind the existing `requireAdminSession` guard with no role restriction (both `SUPER_ADMIN` and `STAFF` can view and fulfill, per this task's Decision Drivers).
  - Added the frontend BFF proxy, `OrderSummary`/`OrderDetail`/`OrderItem` contracts, and a `getOrders()` server loader.
  - Enabled the "Orders" nav entry (previously a disabled placeholder since TASK-007) and added `/admin/orders`: a list view plus a detail drawer (reusing the category/product manager's editor/backdrop CSS conventions) with a fulfillment toggle button that disables itself for any order that isn't `PAID`.
  - Added `e2e/admin-orders.spec.ts` covering the full browser flow: create a real paid order via the API, log in, find it in the list, open its detail, mark it fulfilled, close and reopen to confirm persistence, then unmark it.
- Verification Evidence:
  - Backend routes verified with `curl` against the real database (including real orders left over from TASK-013/TASK-014 testing): unauthenticated list returned `401`; authenticated list and detail returned correctly shaped DTOs; marking a `PAID` order `FULFILLED` then `UNFULFILLED` both succeeded; attempting a fulfillment change on a `CANCELLED` order returned `409 CONFLICT`; a nonexistent order id returned `404`; an invalid `fulfillmentStatus` enum value returned `400 VALIDATION_ERROR`.
  - `npm run lint:backend`, `npm run lint:frontend`, `npm run build:backend`, `npm run build:frontend` all passed.
  - `npm run test:e2e -- e2e/admin-orders.spec.ts` passed in a real browser.
  - Full `npm run test:e2e` run: 10/12 pass (all of TASK-013/TASK-014's specs plus this task's new spec). The 2 failures are the same pre-existing, unrelated `admin-categories`/`admin-products` fragility already on record.
- Known Limitations:
  - The zero-orders empty state was not directly observed in a browser (this dev database now has real orders from earlier task verification, with no practical way to empty it just to check this). The empty-state JSX is a direct copy of the already browser-verified category/product manager's empty-state pattern, so risk is judged low, but it is reasoned through rather than directly observed — consistent with how TASK-010 flagged a similar gap.
  - No pagination on the order list; acceptable at current MVP order volumes, would need revisiting at real scale.
  - No order search/filter (by email, status, or date range) in the admin UI; the API returns everything and the UI renders the full list.
- Follow-up Tasks:
  - customer order lookup by order id + email (PHASE-4's remaining guest-facing exit criterion)
  - admin analytics dashboard (TASK-004, still `planned`)
  - order list pagination/search if volume grows
  - directly observe the zero-orders empty state once the dev database can reasonably be reset, or add a targeted test for it

## TASK-016: Implement Customer Order Lookup

### Metadata
- Status: verified
- Owner: Codex
- Area: shared
- Priority: P0
- Depends on: TASK-014
- Blocks: PHASE-4's "customer can retrieve order details" exit criterion
- Last Updated: 2026-07-10

### Objective
- Let a guest look up their own order using the order id and the email they checked out with, without an account.

### Problem
- A guest who just checked out has no way to revisit their order after leaving the confirmation page (no accounts exist in this MVP).
- `requirement.md` explicitly lists "basic order lookup using order id and email" as a storefront requirement.

### Acceptance Criteria
- [x] A guest can submit an order id and email on a public lookup page.
- [x] A correct order id + matching email shows the same order detail shown on the confirmation page (status, items, total, shipping address).
- [x] A correct order id with a non-matching email is rejected identically to a nonexistent order id (no confirmation that the order id itself is valid), to avoid leaking order existence to someone guessing/enumerating ids.
- [x] The lookup form validates that both fields are present before submitting.
- [x] Lint and builds pass; the flow is exercised by a Playwright E2E spec covering a correct lookup, a wrong email, and a nonexistent order id.

### In Scope
- `POST /api/checkout/orders/lookup` (public, unauthenticated) backend route
- `/orders/lookup` storefront page (form + result)
- a link to the lookup page from the storefront header or footer

### Out of Scope
- account creation, login, or order history across multiple orders (no accounts exist in this MVP)
- editing or cancelling an order from the lookup page
- rate limiting / anti-enumeration hardening beyond the identical-response behavior already in scope (a production deployment would want throttling; not building that now)

### Internet Research
- Research Date: 2026-07-10
- Summary: no new framework surface. Reuses the exact unauthenticated public Route Handler pattern already verified for `/api/catalog/**` (TASK-012) and the `Order`/`OrderItem` shape already verified for the confirmation page (TASK-014). The only design question is security-shaped rather than framework-shaped: OWASP's general guidance on avoiding information disclosure through differential error responses (already applied once in this project, for admin login, which returns the same `UNAUTHORIZED` for "no such user" and "wrong password") applies here too — a lookup with a valid order id but wrong email must fail identically to a lookup with a made-up order id, or the endpoint becomes an order-id-guessing oracle.
- Decision Drivers:
  - never let the response shape or message reveal whether a given order id exists when the email doesn't match,
  - reuse the existing `Order`/`OrderItem` DTO fields already defined for the confirmation page rather than defining a third order shape,
  - keep this a single unauthenticated read endpoint, no new domain module.

### Sources
- existing verified code: `backend/src/lib/orders/order.ts` (`getOrderDtoById`), `backend/src/app/api/catalog/**` — proven unauthenticated Route Handler and DTO pattern for this stack
- [OWASP Authentication Cheat Sheet — generic error messages](https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html) - identical-failure-response guidance, already applied once in this codebase for admin login

### Implementation Decision
- Chosen approach: `POST /api/checkout/orders/lookup` accepts `{ orderId, email }`, looks up the order by id, and returns it only if `customerEmail` matches case-insensitively; any other outcome (no such order, wrong email) returns the same `404 NOT_FOUND` with the same message. The storefront `/orders/lookup` page is a small client form posting to this route through the existing `/api/checkout/**` BFF proxy (no new proxy route needed, since it already forwards arbitrary nested paths).
- Why this approach: matches the identical-failure-response security pattern already used for admin login in this codebase, and reuses the existing checkout BFF proxy and `Order`/`OrderItem` DTO instead of adding new plumbing.
- Rejected alternatives:
  - a distinct error for "order not found" vs "email doesn't match" (rejected: turns the endpoint into an oracle for guessing valid order ids),
  - requiring the full shipping address instead of email as the second factor (rejected: `requirement.md` explicitly specifies "order id and email").

### Contracts Affected
- Routes: `POST /api/checkout/orders/lookup` (backend, forwarded by the existing `/api/checkout/[[...path]]` BFF proxy); new frontend page `/orders/lookup`
- Request/response shapes: `{ orderId, email }` request; reuses the existing `Order`/`OrderItem` DTO from TASK-014 on success
- Validation schemas: order id present, email present and valid format
- Database tables/models: reads `Order`/`OrderItem` only
- Env vars: none new

### Implementation Plan
1. Add the lookup function to `lib/orders/order.ts` and the route.
2. Verify with `curl`: correct id+email, correct id+wrong email, nonexistent id — confirm the latter two are byte-identical responses.
3. Add the `/orders/lookup` page and a link to it from the storefront footer.
4. Add a Playwright E2E spec.

### Verification Plan
- Manual: `curl` all three cases and diff the wrong-email and nonexistent-id responses to confirm they're identical; browser walk-through of a correct lookup.
- Automated: lint/build; new `e2e/storefront-order-lookup.spec.ts`.
- Failure cases: wrong email, nonexistent order id, missing fields.

### Files Expected To Change
- `backend/src/lib/orders/order.ts`
- `backend/src/app/api/checkout/orders/lookup/route.ts`
- `frontend/src/lib/checkout/client.ts`
- `frontend/src/app/(storefront)/orders/lookup/page.tsx`
- `frontend/src/components/storefront/storefront-footer.tsx`
- `e2e/storefront-order-lookup.spec.ts`
- `task.md`

### Risks
- none beyond the enumeration concern already addressed in the Implementation Decision

### Notes
- This closes the last of PHASE-4's guest-facing exit criteria; only the admin analytics dashboard (TASK-004) remains open for PHASE-4.

### Completion Record
- Implementation Summary:
  - Added `orderLookupSchema` and `lookupOrder(orderId, email)` to `lib/orders/order.ts`: looks up by id, only returns the order if `customerEmail` matches case-insensitively, and throws the same `OrderNotFoundError` for both "no such order" and "wrong email."
  - Added `POST /api/checkout/orders/lookup`, mapped to a single `404 NOT_FOUND` response for both failure cases (confirmed byte-identical aside from timestamp).
  - Added `lookupOrder()` to the frontend checkout client and a `/orders/lookup` page (form + result, reusing the checkout page's item-list/summary markup) — no new frontend proxy route needed, since the existing `/api/checkout/[[...path]]` BFF already forwards arbitrary nested paths.
  - Added a "Find an order" link to the storefront footer and `e2e/storefront-order-lookup.spec.ts` covering a correct lookup, a wrong email, and a nonexistent order id.
- Verification Evidence:
  - `curl`-verified all cases directly against the backend: correct id+email returned the full order; wrong email and a nonexistent id returned identical `404` bodies (diffed to confirm); a case-different email (`CALLBACK-TEST@EXAMPLE.COM` vs the stored lowercase address) still matched; missing fields returned `400 VALIDATION_ERROR`.
  - `npm run lint:backend`, `npm run lint:frontend`, `npm run build:backend`, `npm run build:frontend` all passed; confirmed `/api/checkout/orders/lookup` compiled as its own static route without colliding with the existing `/api/checkout/orders/[orderId]` dynamic segment.
  - `npm run test:e2e -- e2e/storefront-order-lookup.spec.ts` passed all 3 tests in a real browser, including navigating to the page via the new footer link.
  - Full `npm run test:e2e` run: 13/15 pass (every prior spec plus this task's 3 new tests). The 2 failures are the same pre-existing, unrelated `admin-categories`/`admin-products` fragility already on record.
- Known Limitations:
  - No rate limiting on the lookup endpoint; a determined attacker with a known email could still brute-force order ids by request volume, since the identical-response design only prevents the endpoint from being an oracle for *whether an id exists*, not from being probed at all. Acceptable for MVP; flagged as a real gap for a production deployment.
- Follow-up Tasks:
  - rate limiting / throttling on the public lookup endpoint before production launch
  - admin analytics dashboard (TASK-004, the last open PHASE-4 item) — needs its own research pass since it is still `planned`, not `ready`

## TASK-017: Add Responsive Coverage to Remaining E2E Specs

### Metadata
- Status: verified
- Owner: Codex
- Area: shared
- Priority: P2
- Depends on: TASK-013, TASK-014, TASK-016, TASK-015, TASK-004
- Blocks: PHASE-5's "responsive behavior is checked" exit criterion
- Last Updated: 2026-07-11

### Objective
- Close the mobile-viewport gap in the existing E2E suite: 3 of 8 specs (`admin-categories`, `admin-products`, `storefront-browse`) assert a mobile viewport renders correctly; the other 5 (cart, checkout, order lookup, admin orders, admin analytics) do not.

### Problem
- `design.md` states "Mobile-first storefront" as a UX rule, and the storefront's most revenue-critical path (cart → checkout) has zero automated mobile coverage today.
- This was found by auditing `grep -l "setViewportSize" e2e/*.spec.ts` against the full spec list, not by assumption.

### Acceptance Criteria
- [ ] `storefront-cart.spec.ts`, `storefront-checkout.spec.ts`, and `storefront-order-lookup.spec.ts` each assert core content/controls are visible and usable at a 390×844 mobile viewport.
- [ ] `admin-orders.spec.ts` and `admin-analytics.spec.ts` each assert their page renders at a mobile viewport without layout breakage.
- [ ] No new pages or components are added — this task only adds test coverage and fixes any real layout bug it uncovers.
- [ ] Full `npm run test:e2e` still passes at the same or better rate as before this task (no new failures introduced).

### In Scope
- mobile viewport assertions added to the 5 specs listed above
- fixing any genuine responsive bug the new assertions uncover (this task is expected to find real bugs, per the pattern already observed in TASK-004's user-reported CSS issue)

### Out of Scope
- a dedicated cross-device visual regression tool (out of MVP scope; `design.md`/`skills.md` favor Playwright's existing E2E coverage over new tooling)
- tablet-width or other intermediate breakpoints — mobile (390px) and desktop (existing default) only, matching the two breakpoints already used elsewhere in this codebase

### Internet Research
- Research Date: 2026-07-11
- Summary: no new framework surface; reuses `page.setViewportSize({ width: 390, height: 844 })`, the exact pattern already verified working in `admin-categories.spec.ts`/`admin-products.spec.ts`/`storefront-browse.spec.ts`.
- Decision Drivers: close a concretely identified gap (not a hypothetical one) using the project's own already-proven testing pattern.

### Sources
- existing verified code: `e2e/admin-categories.spec.ts`, `e2e/storefront-browse.spec.ts` — proven mobile-viewport assertion pattern

### Implementation Decision
- Chosen approach: extend each of the 5 specs with a mobile-viewport check at the end of its main flow (matching where `admin-categories.spec.ts` places its own mobile check), rather than writing 5 new standalone spec files.
- Why this approach: keeps mobile coverage attached to the same fixtures/flow it's checking, avoiding duplicate fixture setup.
- Rejected alternatives: a separate `*-mobile.spec.ts` file per flow (rejected: doubles fixture-creation overhead for no real benefit).

### Contracts Affected
- None (test-only task, plus any incidental CSS fix a discovered bug requires).

### Implementation Plan
1. Add a mobile-viewport assertion block to each of the 5 specs.
2. Run each updated spec individually; fix any real layout bug found (screenshot first, per the TASK-004 lesson).
3. Run the full suite to confirm no regressions.

### Verification Plan
- Automated: each updated spec run individually, then the full `npm run test:e2e` run.
- Manual: screenshot any page where a bug is found, before and after the fix (per the now-documented lesson from TASK-004).

### Files Expected To Change
- `e2e/storefront-cart.spec.ts`
- `e2e/storefront-checkout.spec.ts`
- `e2e/storefront-order-lookup.spec.ts`
- `e2e/admin-orders.spec.ts`
- `e2e/admin-analytics.spec.ts`
- possibly `frontend/src/app/globals.css` if a real bug is found
- `task.md`

### Risks
- may uncover real mobile layout bugs requiring fixes beyond test additions (treated as expected, not a scope violation)

### Notes
- None.

### Completion Record
- Implementation Summary:
  - `storefront-cart.spec.ts`, `storefront-checkout.spec.ts`, and `storefront-order-lookup.spec.ts` already carried a mobile-viewport check (390×844) from prior work; verified they were in place and correctly asserting real content.
  - Added a mobile-viewport check to `admin-orders.spec.ts`: after the fulfillment toggle flow, closes the detail panel, resizes to 390×844, and asserts the mobile admin nav and the order row are still visible.
  - Added a mobile-viewport check to `admin-analytics.spec.ts`: after asserting all desktop dashboard panels, resizes to 390×844 and asserts the mobile admin nav and the "Store overview" heading remain visible.
  - No real layout bug was found by either new check (both rendered correctly on first run), so no CSS changes were needed.
- Verification Evidence:
  - `npm run test:e2e -- e2e/admin-orders.spec.ts e2e/admin-analytics.spec.ts` — both passed individually.
  - Full `npm run test:e2e`: 17/19 passed. The 2 failures (`admin-categories.spec.ts`, `admin-products.spec.ts`) are the same pre-existing, unrelated fragility already on record since TASK-013/TASK-004 (empty-state heading not found after delete, timing-related, unrelated to viewport changes) — same failure count/cause as before this task, no new failures introduced.
- Known Limitations:
  - The pre-existing `admin-categories`/`admin-products` flakiness remains unresolved (out of scope for this task; tracked since TASK-013).
- Follow-up Tasks:
  - investigate and fix the pre-existing `admin-categories`/`admin-products` E2E flakiness (long-standing, not introduced by this task)

## TASK-018: Implement Analytics Events (Funnel Instrumentation)

### Metadata
- Status: in_progress
- Owner: Codex
- Area: shared
- Priority: P2
- Depends on: TASK-012, TASK-013, TASK-014, TASK-004
- Blocks: PHASE-5's "analytics events cover funnel checkpoints" exit criterion (the last open exit criterion in the entire Phase Plan)
- Last Updated: 2026-07-11

### Objective
- Record the storefront conversion funnel (product viewed → added to cart → checkout started → order placed) as real events, and surface funnel-step counts on the admin dashboard, distinct from TASK-004's order-*status* funnel.

### Problem
- TASK-004 explicitly scoped `analytics_events` out, since it reports on `Order` data that already existed; no event-tracking pipeline exists at all.
- `requirement.md` requires "analytics events for core funnel steps" as a platform requirement, and `design.md` lists `analytics_events` as a directional data entity that was never implemented.
- TASK-004's order-status funnel (`PENDING_PAYMENT`/`PAID`/`CANCELLED`/`FAILED`) only sees visitors who reached checkout; it cannot show the earlier drop-off between viewing a product and adding it to cart, or between adding to cart and starting checkout.

### Acceptance Criteria
- [ ] An `AnalyticsEvent` record is created for each of four funnel checkpoints: `PRODUCT_VIEWED`, `ADDED_TO_CART`, `CHECKOUT_STARTED`, `ORDER_PLACED`.
- [ ] Event recording never blocks or fails the user-facing action it's attached to (a logging failure must not break a product page load, a cart add, checkout submission, or payment completion).
- [ ] The admin dashboard shows a funnel panel with counts for all four steps over the last 30 days, distinct from the existing order-status funnel panel.
- [ ] Unauthenticated requests cannot read event data (the funnel is only exposed via the existing authenticated `/api/admin/analytics/overview` route, no new public route).
- [ ] Frontend/backend lint and builds pass; the flow is exercised by a Playwright E2E spec confirming events are recorded end-to-end for a real browse → cart → checkout → pay sequence.

### In Scope
- `AnalyticsEvent` Prisma model and migration
- a fire-and-forget event-recording helper called from the four checkpoints
- extending `GET /api/admin/analytics/overview` with the new funnel counts
- extending the admin dashboard UI with the new funnel panel

### Out of Scope
- per-session/per-visitor funnel tracking or cohort analysis (no visitor identity concept exists beyond the cart cookie; this task counts events, not unique visitors)
- client-side analytics (no JS beacon/pixel); all four events are recorded server-side at the point the action already happens, reusing existing request handling
- a general-purpose event-tracking SDK or third-party analytics integration
- events for every possible page view (only product detail views count as `PRODUCT_VIEWED`, since that is the funnel's actual entry point per `requirement.md`'s "core funnel steps," not a generic pageview tracker)

### Internet Research
- Research Date: 2026-07-11
- Summary: no new Next.js/Prisma surface; reuses the exact Prisma model/migration and Route Handler patterns already verified throughout this session. The only design question is where to hook each event without adding new routes: `PRODUCT_VIEWED` fires from the existing `GET /api/catalog/products/:slug` route (already the single place a product detail view is served); `ADDED_TO_CART` fires from the existing `POST /api/cart/items` success path; `CHECKOUT_STARTED` fires from the existing `POST /api/checkout` success path (order creation, before payment); `ORDER_PLACED` fires from the existing `markOrderPaid` function already used by both the real Hubtel callback and the mock-complete path, so both paths get instrumented for free.
- Decision Drivers:
  - "never block the user-facing action" directly drove a fire-and-forget helper (`.catch()`-swallowed, never `await`ed into the response path) rather than a synchronous insert that could turn a logging failure into a checkout failure,
  - hooking into already-existing route/function bodies avoids adding any new routes or duplicating logic across the real-Hubtel and mock-payment paths.

### Sources
- existing verified code: `backend/src/app/api/catalog/products/[slug]/route.ts`, `backend/src/app/api/cart/items/route.ts`, `backend/src/app/api/checkout/route.ts`, `backend/src/lib/orders/order.ts` (`markOrderPaid`) — the four exact hook points, all already implemented and verified in prior tasks

### Implementation Decision
- Chosen approach:
  - `AnalyticsEvent` model: `id`, `type` (`PRODUCT_VIEWED | ADDED_TO_CART | CHECKOUT_STARTED | ORDER_PLACED`), `createdAt`. No foreign keys to `Product`/`Order` (keeps the event log decoupled from catalog/order lifecycle — an event should outlive a deleted product); a `referenceId` string field carries the relevant id for future drill-down without a hard FK constraint.
  - `lib/analytics/events.ts` exports `recordEvent(type, referenceId?)`, which does a plain `prisma.analyticsEvent.create(...)` wrapped so any error is caught and logged to `console.error`, never thrown — callers invoke it without `await` (fire-and-forget) so a slow or failing insert cannot add latency or failure to the real request.
  - Call sites: the four hook points identified in Research, each a one-line addition to an already-verified route/function.
  - `getAnalyticsOverview()` (TASK-004) extended with a `funnelEvents: { PRODUCT_VIEWED, ADDED_TO_CART, CHECKOUT_STARTED, ORDER_PLACED }` count over the last 30 days, computed via `AnalyticsEvent.groupBy(['type'])`.
  - Admin dashboard: a second funnel panel, "Conversion funnel," next to the existing "Order funnel" panel.
- Why this approach:
  - decoupling events from `Product`/`Order` via a plain string reference (not a FK) means catalog/order deletions never cascade into losing historical funnel data,
  - fire-and-forget with internal error-swallowing directly satisfies the "never blocks the main flow" acceptance criterion,
  - reusing existing route bodies instead of adding new "track" endpoints avoids a whole category of new contract/auth surface for what is fundamentally a side effect of actions that already exist.
- Rejected alternatives:
  - a foreign-key relation from `AnalyticsEvent` to `Product`/`Order` (rejected: would force cascade/set-null decisions for a log table that should survive catalog/order changes),
  - a client-side tracking beacon (rejected: adds a new public write surface and client JS for no MVP benefit when every checkpoint already has a server-side hook),
  - awaiting the event write before responding (rejected: directly risks the "never blocks" acceptance criterion if the write is slow).

### Contracts Affected
- Routes: no new routes; `GET /api/admin/analytics/overview`'s response gains a `funnelEvents` field
- Request/response shapes: `AnalyticsOverview` DTO extended
- Validation schemas: none (internal fire-and-forget helper, no request body)
- Database tables/models: new `AnalyticsEvent`
- Env vars: none new

### Implementation Plan
1. Add `AnalyticsEvent` model and migration.
2. Add `lib/analytics/events.ts` (`recordEvent`), call it from the four hook points.
3. Extend `getAnalyticsOverview()` and the route response.
4. Extend the admin dashboard UI with the new funnel panel.
5. Verify with `curl`: trigger each of the four actions, confirm the event count increments; confirm a simulated logging failure doesn't break the underlying action.
6. Add/extend a Playwright E2E spec.

### Verification Plan
- Manual: walk a full browse → add-to-cart → checkout → pay sequence, then confirm all four `funnelEvents` counts incremented by exactly one each via `curl`.
- Automated: backend/frontend lint and production builds; E2E coverage of the same sequence.
- Failure cases: none of the four user-facing actions should behave differently whether or not event recording succeeds (verified by code review of the fire-and-forget/catch pattern, not by literally breaking the DB mid-test).

### Files Expected To Change
- `backend/prisma/schema.prisma`
- `backend/prisma/migrations/**`
- `backend/src/lib/analytics/events.ts`
- `backend/src/lib/analytics/analytics.ts`
- `backend/src/app/api/catalog/products/[slug]/route.ts`
- `backend/src/app/api/cart/items/route.ts`
- `backend/src/app/api/checkout/route.ts`
- `backend/src/lib/orders/order.ts`
- `frontend/src/lib/admin/contracts.ts`
- `frontend/src/app/admin/(protected)/page.tsx`
- `frontend/src/app/globals.css`
- `e2e/admin-analytics.spec.ts`
- `task.md`

### Risks
- event volume has no cleanup/retention policy; acceptable at MVP scale, would need revisiting for a real production deployment
- `PRODUCT_VIEWED` counts every request to the product detail route, including the 60-second `revalidate` cache window meaning repeat views within that window still hit the route (Next.js fetch caching is server-side for the *catalog* read, not the route invocation itself) — this is a reasonable proxy for "views," not a deduplicated unique-visitor metric, consistent with this task's explicit Out of Scope on visitor identity

### Notes
- This closes the last open exit criterion in the entire current Phase Plan (PHASE-0 through PHASE-5).

### Completion Record
- Implementation Summary: pending
- Verification Evidence: pending
- Follow-up Tasks: pending
