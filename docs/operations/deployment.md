# Deployment

## Vercel setup

1. Create a brand new Vercel project for Fish Tank.
2. Set the root directory to `fish-tank`.
3. Connect the repository or import the folder as a new project.
4. Add the three required environment variables in Vercel:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
5. Trigger a production deploy.
6. Verify the login page, dashboard, ideas board, and archive route all load.

## Build settings

- Framework preset: Next.js
- Install command: `npm install`
- Build command: `npm run build`
- Output: default Next.js output

## Release expectation

- Deploy only after local build passes.
- Confirm Supabase migrations and seed were run in the target environment.
- Confirm the two internal users can authenticate.
