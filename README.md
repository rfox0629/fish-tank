# Fish Tank

Fish Tank is a standalone internal idea pipeline for Ryan and Gavriil. It is built from scratch with Next.js App Router, TypeScript, Tailwind CSS, shadcn/ui, and a fresh Supabase schema designed specifically for this product.

## What’s in this project

- a standalone Fish Tank app under `src/`
- product and operating docs under `docs/`
- standalone Supabase migrations under `supabase/migrations/`
- seed SQL under `supabase/seed/`

## Commands

```bash
npm install
npm run dev
npm run lint
npm run build
```

## Environment

Copy `.env.example` to `.env.local` and set:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`

If env vars are missing, the app runs in local demo mode with seeded browser storage so the interface remains usable during setup.

## Setup references

- [docs/operations/dev-setup.md](/Users/ryanfox/Documents/GitHub/fish-tank/fish-tank/docs/operations/dev-setup.md)
- [docs/operations/deployment.md](/Users/ryanfox/Documents/GitHub/fish-tank/fish-tank/docs/operations/deployment.md)
- [docs/architecture/supabase-setup.md](/Users/ryanfox/Documents/GitHub/fish-tank/fish-tank/docs/architecture/supabase-setup.md)
