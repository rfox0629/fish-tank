# Component Library

## Core layout

- `AppShell`: top-level desktop layout with sidebar, top bar, and content region.
- `SidebarNav`: primary navigation with stage and route context.
- `TopBar`: contextual actions, quick capture, and current user display.

## Analytics and overview

- `MetricCard`: compact KPI summary with trend or supporting note.
- `EmptyState`: reusable blank-state component with calm visual treatment.
- `LoadingState`: skeleton-based loading surface for lists and detail views.

## Idea workflow

- `IdeaCard`: dense but elegant summary used across dashboard, pipeline, and review screens.
- `StageColumn`: one stage lane with metadata, count, and actions.
- `PipelineBoard`: horizontally scrollable multi-column pipeline.
- `IdeaHeader`: title, owners, stage selector, archive actions, and status context.
- `IdeaOverviewForm`: editable top-level idea metadata form.
- `StageDataForm`: stage-specific structured notes editor.
- `ScorePanel`: sticky weighted score editor and decision summary.
- `CommentThread`: chronological discussion component with composer.
- `NextActionCard`: next step, owner, and due-date control surface.
- `StageHistoryTimeline`: vertical history list of stage movements.
- `ArchiveTable`: tabular view of archived ideas and archive reasons.

## Tone

- Components should feel tailored to Fish Tank.
- Use clear spacing and composition instead of decorative noise.
- Avoid visually identical cards repeated without hierarchy.
