# Supabase Setup

## Goal

Provision a brand new Supabase project for Fish Tank only. Do not attach this app to any existing database, schema, or auth project.

## Setup steps

1. Create a new Supabase project dedicated to Fish Tank.
2. Copy the project URL, anon key, and service role key into local environment variables.
3. Enable email auth for the two internal users.
4. Create auth users for Ryan and Gavriil using their real internal email addresses.
5. Run the SQL files in `supabase/migrations/` in order.
6. Run `supabase/seed/001_demo_seed.sql` after the two auth users exist.
7. Confirm that both users have matching rows in `profiles`.
8. Create a storage bucket if attachment uploads are added in the next phase.

## Required environment variables

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`

## Recommended setup order

- Local `.env.local`
- Supabase project
- Auth users
- Schema migrations
- Seed data
- App smoke test
- Vercel environment variables

## Notes

- The seed file looks up `auth.users` by email and creates matching profile rows if needed.
- The current application can run in demo mode before Supabase is configured, which is useful for UI iteration.
