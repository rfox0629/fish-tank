# Fish Tank Documentation

Fish Tank is a standalone internal idea pipeline for Ryan and Gavriil. This documentation set is the operating system for the product: it defines product intent, workflow design, schema decisions, release rules, and the steps required to stand up a fresh Supabase and Vercel deployment with no dependency on any other project.

## How to use this documentation

- Start in `docs/product/` to understand the problem, users, stage model, and scoring system.
- Use `docs/architecture/` before changing schema, auth, or permissions.
- Use `docs/ux/` before altering routes, layouts, or component behavior.
- Use `docs/roadmap/` to understand the MVP boundary and what comes next.
- Use `docs/operations/` when setting up environments, releasing, or onboarding a new collaborator.

## Product truths

- Fish Tank is a brand new product built from scratch.
- The only supported users at launch are Ryan and Gavriil.
- The product optimizes for fast capture, structured evaluation, and calm decision-making.
- Every idea moves through a fixed stage framework with auditable history.
- Scores are directional support for decisions, not an automated approval system.
- Archive is a first-class destination, not a failure state.

## Folder map

- `docs/product/`: product language, stage model, scoring rules, and user roles.
- `docs/architecture/`: system architecture, database schema, RLS, and Supabase setup.
- `docs/ux/`: UI principles, screen specs, and reusable component guidance.
- `docs/roadmap/`: what the MVP includes and what intentionally waits until later.
- `docs/operations/`: local setup, deployment, and release hygiene.

## Change management

- Update docs before or with code changes when the change alters product behavior.
- Treat stage definitions, permissions, and score weights as controlled changes.
- Keep Fish Tank terminology consistent across docs, schema, and UI.
