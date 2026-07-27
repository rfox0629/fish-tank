# Database Schema

## Tables

### profiles

- Mirrors authenticated users in `auth.users`
- Stores display metadata and the Fish Tank role

### ideas

- Stores the core record for each idea
- Includes stage, ownership, next action, archive state, and review timestamps

### idea_stage_data

- Stores one structured JSON document per idea per stage
- Supports stage-specific working notes without schema churn

### idea_scores

- Stores the latest weighted score snapshot for an idea
- Keeps supporting notes and who updated the score

### idea_comments

- Stores discussion attached to an idea

### idea_stage_history

- Stores every stage transition for auditability

### idea_attachments

- Stores metadata for files associated with an idea

### app_settings

- Stores app-level configuration such as score weights, review preferences, and UI defaults

## Relationship summary

- `profiles` has a one-to-many relationship with ideas through owner and creator fields
- `ideas` has one-to-many relationships with comments, stage data, stage history, and attachments
- `ideas` has a one-to-one relationship with `idea_scores`

## Schema posture

- Use UUIDs everywhere for portability and easier environment setup.
- Use text for stage names so stage logic can stay readable in SQL and application code.
- Use JSONB in `idea_stage_data` and `app_settings` to keep early iterations flexible.
- Keep score snapshots denormalized for fast reads and clear historical edits.
