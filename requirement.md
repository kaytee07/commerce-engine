# Next.js Ecommerce MVP Requirements

## Purpose
This document defines the product, engineering, and process requirements for the MVP.

It answers:
- what must be built,
- what must not be built,
- what quality bar must be met,
- what process rules are mandatory before implementation starts.

This file is normative. If implementation conflicts with this file, implementation is wrong unless this file is updated first.

## Product Goal
Build a lean full-stack ecommerce MVP in this repository using Next.js for both customer-facing and backend/admin systems.

## Product Domain
The store sells clothing/apparel. It is not a grocery, produce, or fresh-food store.

Any fruit, produce, or grocery-themed category and product data (e.g. a "Fresh Fruit" category or "Organic Mango" product) seen anywhere in this repository is placeholder/test data only, created during early scaffolding and verification passes before the actual product domain was confirmed. It carries no business meaning and should not inform category taxonomy, product attributes, or catalog UX decisions. Future seed data, fixtures, and demo content should use clothing/apparel examples (e.g. categories like "T-Shirts", "Outerwear"; products like a specific shirt or jacket).

## Product Source Context
The MVP scope is informed by:
- `../ecommerce-engine`
- `../ecommerce-engine-frontend`

Those repos are reference inputs for business scope only. They are not the target implementation architecture.

## Delivery Goal
Ship the smallest production-credible release that can:
- present a storefront,
- browse categories and products,
- render product detail pages,
- let a user manage a cart,
- complete checkout,
- create an order,
- support basic order lookup,
- support admin catalog and order operations.

## Audience
- customers shopping the storefront,
- admins managing products, inventory, and orders,
- engineers extending the MVP after first release.

## MVP Scope

## Storefront Requirements
- home page with featured products and categories,
- category listing page,
- product listing page,
- product detail page,
- cart add/update/remove,
- guest checkout,
- order confirmation page,
- basic order lookup using order id and email.

## Admin Requirements
- admin login,
- analytics overview dashboard,
- sales summary,
- order funnel summary,
- top products summary,
- revenue and order counts by period,
- category CRUD,
- product CRUD,
- inventory update,
- order list,
- order detail,
- order status update.

## Platform Requirements
- authentication and authorization,
- relational database persistence,
- image upload strategy,
- error handling with user-safe messages,
- transactional email integration points,
- analytics events for core funnel steps,
- admin reporting data needed to power the MVP analytics dashboard.

## Explicitly Out of MVP Scope
- wishlists,
- product reviews,
- coupon engine,
- recommendation engine,
- multi-vendor marketplace workflows,
- advanced analytics dashboards,
- subscriptions,
- loyalty systems,
- returns portal,
- localization beyond what is necessary for initial launch.

These items cannot be implemented unless they are first added here and then represented in `task.md`.

## System Requirements
- TypeScript only.
- Next.js App Router for both `frontend/` and `backend/`.
- HTTP APIs must be implemented with Route Handlers unless there is a documented reason otherwise.
- Server Actions may be used only when the task documents why a form-driven server mutation is a better fit than a route handler.
- Persistent storage must use a relational database.
- Input validation must happen at the server boundary.
- Authentication and authorization must be enforced on protected routes and mutations.
- Integrations such as payments, storage, and email must be adapter-based where practical.

## Process Requirements
- Every implementation task must be recorded in `task.md`.
- Every implementation task must satisfy the readiness gate before coding starts.
- Every implementation task must satisfy the quality gate before it is marked complete.
- Every contract change must be updated in all affected layers in the same implementation pass.
- Every completed task must include verification evidence.

## Non-Negotiable Research Requirement
Internet research is mandatory before implementation of any feature.

This is not optional.

Before coding starts, the active task must contain:
- current source links,
- research date,
- summary of findings,
- implementation decision,
- rejected alternatives,
- risks and unknowns.

Research must prioritize primary sources:
- official framework docs,
- vendor docs,
- platform docs,
- official compliance or legal sources when relevant,
- authoritative product or standards documentation.

Secondary sources may support understanding, but they cannot be the sole basis for implementation decisions.

If the feature depends on time-sensitive information, the sources must be rechecked immediately before implementation.

## Acceptance Criteria Requirement
No task may start implementation unless its acceptance criteria are:
- explicit,
- testable,
- scoped to MVP,
- compatible with the current design.

Vague criteria such as "make it work" or "build checkout" are not acceptable.

## Verification Requirement
Every completed task must include:
- manual verification steps,
- actual verification result,
- automated check results when tooling exists,
- known limitations if any remain.

If verification is incomplete, the task is not done.

## Traceability Requirement
Each feature must be traceable across:
- requirement,
- design decision,
- task entry,
- implementation,
- verification result.

If a change cannot be traced across these artifacts, it is considered under-documented.

## Change Control
Update this file when:
- MVP scope changes,
- a new non-negotiable rule is introduced,
- a prior requirement is removed,
- product direction changes materially.

Do not silently implement around this file.
