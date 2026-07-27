# RLS and Permissions

## Policy goals

- Only authenticated users can access Fish Tank data.
- Ryan and Gavriil can both read and write core idea records.
- Only admins can delete ideas or mutate `app_settings`.

## Role model

- Application roles live in `profiles.role`.
- Policies inspect the current authenticated user’s linked profile record.

## Core rules

- `select` is allowed to authenticated users on core tables.
- `insert` and `update` are allowed to authenticated users on `ideas`, `idea_stage_data`, `idea_scores`, `idea_comments`, `idea_stage_history`, and `idea_attachments`.
- `delete` on `ideas` is restricted to admin users only.
- `app_settings` read is allowed to authenticated users; insert, update, and delete are admin-only.

## Operational guidance

- Keep policy logic centralized in SQL helper functions to avoid duplication.
- Use service role access only in trusted server-side administrative flows.
- Do not expose service role keys to the client.
