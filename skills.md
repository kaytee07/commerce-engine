# Working Skills

## Purpose
This document defines the operating discipline for implementation work on this project.

It answers:
- how work must be executed,
- what checks must happen before coding,
- how correctness is validated,
- how hallucination risk is controlled.

This file is procedural. If work ignores it, the work process is wrong even if some code happens to compile.

## Operating Principles
- do not rely on memory when current sources are available,
- do not start coding from vague intent,
- do not treat undocumented assumptions as facts,
- do not close tasks without verification,
- do not expand scope without explicitly changing the source docs.

## Core Skills

## 1. Research Skill
- Mandatory before any feature implementation.
- Start each feature by researching current primary sources.
- Prefer official framework, vendor, platform, standards, and compliance sources.
- Record links, dates, decisions, and unresolved questions in the active task.
- Refresh research if the information may have changed.

## 2. Product Skill
- Reduce work to true MVP value.
- Translate feature intent into concrete acceptance criteria.
- Reject complexity that does not materially improve MVP viability.

## 3. Architecture Skill
- Preserve boundaries defined in `design.md`.
- Keep contracts coherent across frontend and backend.
- Separate domain logic from framework glue and provider-specific code.

## 4. Frontend Skill
- Default to Server Components.
- Use Client Components only when interaction requires them.
- Treat loading, empty, and error states as first-class work.

## 5. Backend Skill
- Prefer Route Handlers for explicit APIs.
- Use Server Actions only when the task justifies them.
- Validate, authorize, execute, persist, then revalidate.

## 6. QA Skill
- Verify happy path and failure paths.
- Check auth boundaries, invalid input, empty states, and network failure handling.
- Record actual verification steps and outcomes.

## Mandatory Workflow
1. Read the active task in `task.md`.
2. Confirm the task is still `planned` or `ready`.
3. Research current primary sources.
4. Write the research summary and source links into the task.
5. Define or confirm acceptance criteria.
6. Confirm scope and contract impact.
7. Implement one feature or foundation slice at a time.
8. Verify that slice manually before starting the next one.
9. Run automated checks for that slice when available.
10. Record results and update task status.
11. Only then move to the next task or feature slice.

## Sequential Delivery Rule
- Do not batch multiple unverified features together.
- Finish one feature or foundation slice, verify it, and only then move on.
- If a task is partially implemented but not verified, it is still considered in progress.
- Verification is the gate between slices.

## Hallucination Control Rules
- No implementation from memory alone for time-sensitive or framework-specific behavior.
- No assuming an API, library behavior, or platform capability without source support when it matters to implementation.
- No inventing contract fields without documenting them in the task and related design/requirement artifacts.
- No marking a task complete based on code shape alone; behavior must be verified.
- If uncertainty remains above a reasonable threshold, research again before proceeding.

## Readiness Checklist
Before writing code, confirm:
- the task exists,
- the task has a clear objective,
- the task has testable acceptance criteria,
- the task has current source links,
- the task has a chosen implementation approach,
- the task lists affected contracts,
- the task includes a verification plan.

If any item is missing, stop and update the task first.

## Verification Checklist
Before marking a task `verified`, confirm:
- acceptance criteria were checked,
- changed flows were exercised manually,
- relevant automated checks were run if available,
- failures and limitations were recorded,
- documentation changed with the implementation if needed.

## Stop Conditions
Do not implement when:
- the task has no research note,
- the only sources are secondary and weak,
- acceptance criteria are vague,
- contract impact is unknown,
- the implementation approach conflicts with `design.md`,
- the work adds out-of-scope features from the perspective of `requirement.md`.

## Documentation Discipline
- `requirement.md` defines what must and must not be built.
- `design.md` defines how the system should be structured.
- `task.md` defines what is being worked on and why.
- `skills.md` defines how work is executed and checked.

## Change Control
Update this file when:
- the team’s execution process changes,
- a new mandatory check is introduced,
- a repeated failure pattern shows that the process needs tightening.
