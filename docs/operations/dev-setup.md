# Development Setup

## Prerequisites

- Node.js 20+
- npm 10+
- A brand new Supabase project for Fish Tank

## Local setup

1. Copy `.env.example` to `.env.local`.
2. Add Fish Tank-specific Supabase credentials.
3. Run `npm install`.
4. Run `npm run dev`.
5. Open `http://localhost:3000`.

## Demo mode

If Supabase keys are not configured, Fish Tank still runs using local seeded data and browser storage. This makes it possible to develop the UI and workflows before backend provisioning is complete.

## Recommended workflow

- Update docs when changing product behavior
- Run `npm run lint`
- Run `npm run build`
- Keep schema changes in `supabase/migrations`
