# Next.js Ecommerce MVP Design

## Purpose
This document defines the target architecture and system design constraints for the MVP.

It answers:
- how the system is structured,
- where responsibilities live,
- which patterns are preferred,
- which patterns are disallowed unless explicitly justified.

This file is architectural guidance for implementation. If a task needs to violate it, that task must document why.

## Design Goals
- keep the MVP small,
- keep boundaries clear,
- avoid contract drift between frontend and backend,
- optimize for delivery speed without creating avoidable rewrite risk,
- align with current Next.js platform patterns.

## Source Context
Business scope inspiration comes from:
- `../ecommerce-engine`
- `../ecommerce-engine-frontend`

Implementation target in this repository:
- full-stack Next.js,
- no Spring Boot service,
- no Java domain layer,
- no split-language backend architecture.

## System Topology

## Frontend App
- Location: `frontend/`
- Responsibility: customer storefront.
- Primary concerns:
  - browsing catalog,
  - cart experience,
  - checkout UI,
  - customer order lookup,
  - presentation and user interaction.

## Backend App
- Location: `backend/`
- Responsibility: admin surfaces plus server-side application APIs and domain workflows.
- Primary concerns:
  - admin analytics dashboard,
  - admin UI,
  - route handlers,
  - auth and authorization,
  - domain orchestration,
  - database access,
  - integrations.

## Architectural Rationale
Current Next.js documentation supports custom HTTP handling with Route Handlers and server-side mutations through Server Functions / Server Actions. Route Handlers support standard HTTP methods and are the preferred API boundary for explicit request/response contracts. Server Actions are more appropriate for form-oriented mutation flows and cache revalidation-centric UI updates.[^next-route-handlers][^next-mutating-data]

## Preferred Architectural Patterns
- Server Components by default.
- Client Components only where interaction or browser APIs require them.
- Route Handlers for explicit API boundaries.
- Validation at entry points.
- Repository or service modules between framework glue and business rules.
- Adapter boundaries for storage, email, and payments.
- Stable DTO or schema ownership for shared contracts.

## Disallowed By Default
- business logic directly embedded across multiple route handlers,
- frontend code depending directly on database model details,
- unvalidated writes,
- hidden contract changes without frontend/backend updates,
- using third-party blog guidance as the sole basis for implementation,
- adding non-MVP features without scope approval in `requirement.md`.

## Domain Modules
- `catalog`: products, categories, images, pricing metadata.
- `cart`: guest cart lifecycle and cart rules.
- `checkout`: checkout validation, payment session initiation, address capture.
- `orders`: order creation, order retrieval, status updates.
- `identity`: admin auth, sessions, roles.
- `inventory`: stock representation and availability updates.
- `notifications`: transactional email and operational notifications.
- `analytics`: admin dashboard summaries, top-product reporting, and funnel reporting.

## Recommended Folder Shape
```text
frontend/
  src/app/
  src/components/
  src/lib/

backend/
  src/app/
    api/
  src/modules/
  src/lib/
  src/db/
```

## Contract Design Rules
- Public contracts must be intentionally shaped, not leaked from persistence models.
- Error responses must follow a documented common structure.
- Validation schemas must live close to the server boundary or in shared contract modules.
- Contract updates must be applied to all affected readers and writers in the same pass.

## Data Design Direction
Expected MVP entities:
- `users`
- `sessions`
- `categories`
- `products`
- `product_images`
- `inventory_items`
- `carts`
- `cart_items`
- `orders`
- `order_items`
- `payments`
- `analytics_events`

These are directional, not final schema definitions. The exact schema must be decided through task-level research and implementation.

## Integration Design Rules
- Payments must be behind a provider adapter.
- Media storage must be behind a storage adapter.
- Email sending must be behind a notification adapter or service boundary.
- External providers must not leak provider-specific shapes through the whole app.

## Caching and Mutation Rules
- Reads may use Server Components and cache-friendly patterns where appropriate.
- Mutations must follow this order:
  1. validate input,
  2. authorize,
  3. execute domain logic,
  4. persist,
  5. revalidate or refresh affected reads,
  6. return a documented result.

## UX Design Rules
- Mobile-first storefront.
- Fast path from product discovery to checkout.
- Clear loading, empty, and error states on all primary flows.
- Admin UI may prioritize density and speed over visual marketing polish.
- Admin analytics should optimize for quick operational scanning rather than deep BI complexity.

## Design Review Questions
Every substantial task should be checked against these questions:
- Does this change preserve the chosen boundaries?
- Does it introduce contract drift?
- Does it add non-MVP scope?
- Does it couple UI too closely to storage?
- Does it follow current platform guidance?
- Is there a simpler design that still satisfies the task?

## Change Control
Update this file when:
- architecture changes materially,
- a new boundary is introduced,
- a default pattern changes,
- a previously disallowed pattern becomes accepted with clear reason.

Do not let implementation redefine architecture silently.

[^next-route-handlers]: Next.js docs, "Route Handlers", last updated March 3, 2026: https://nextjs.org/docs/app/getting-started/route-handlers
[^next-mutating-data]: Next.js docs, "Mutating Data", last updated June 23, 2026: https://nextjs.org/docs/app/getting-started/mutating-data
