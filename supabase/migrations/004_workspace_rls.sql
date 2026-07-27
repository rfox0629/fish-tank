alter table public.workspaces enable row level security;
alter table public.workspace_members enable row level security;

create or replace function public.user_is_workspace_member(workspace uuid)
returns boolean
language sql
stable
as $$
  select exists (
    select 1
    from public.workspace_members wm
    where wm.workspace_id = workspace
      and wm.user_id = auth.uid()
  );
$$;

create or replace function public.user_can_access_idea(target_idea uuid)
returns boolean
language sql
stable
as $$
  select exists (
    select 1
    from public.ideas i
    join public.workspace_members wm on wm.workspace_id = i.workspace_id
    where i.id = target_idea
      and wm.user_id = auth.uid()
  );
$$;

drop policy if exists "workspaces read member" on public.workspaces;
create policy "workspaces read member"
on public.workspaces
for select
using (public.user_is_workspace_member(id));

drop policy if exists "workspaces insert authenticated" on public.workspaces;
create policy "workspaces insert authenticated"
on public.workspaces
for insert
with check (public.is_authenticated());

drop policy if exists "workspaces update owner" on public.workspaces;
create policy "workspaces update owner"
on public.workspaces
for update
using (public.user_is_workspace_member(id))
with check (public.user_is_workspace_member(id));

drop policy if exists "workspace members read member" on public.workspace_members;
create policy "workspace members read member"
on public.workspace_members
for select
using (public.user_is_workspace_member(workspace_id));

drop policy if exists "workspace members insert authenticated" on public.workspace_members;
create policy "workspace members insert authenticated"
on public.workspace_members
for insert
with check (public.is_authenticated());

drop policy if exists "workspace members update authenticated" on public.workspace_members;
create policy "workspace members update authenticated"
on public.workspace_members
for update
using (public.user_is_workspace_member(workspace_id))
with check (public.user_is_workspace_member(workspace_id));

drop policy if exists "ideas read" on public.ideas;
create policy "ideas read"
on public.ideas
for select
using (public.user_is_workspace_member(workspace_id));

drop policy if exists "ideas insert" on public.ideas;
create policy "ideas insert"
on public.ideas
for insert
with check (public.user_is_workspace_member(workspace_id));

drop policy if exists "ideas update" on public.ideas;
create policy "ideas update"
on public.ideas
for update
using (public.user_is_workspace_member(workspace_id))
with check (public.user_is_workspace_member(workspace_id));

drop policy if exists "idea stage data read" on public.idea_stage_data;
create policy "idea stage data read"
on public.idea_stage_data
for select
using (public.user_can_access_idea(idea_id));

drop policy if exists "idea stage data insert" on public.idea_stage_data;
create policy "idea stage data insert"
on public.idea_stage_data
for insert
with check (public.user_can_access_idea(idea_id));

drop policy if exists "idea stage data update" on public.idea_stage_data;
create policy "idea stage data update"
on public.idea_stage_data
for update
using (public.user_can_access_idea(idea_id))
with check (public.user_can_access_idea(idea_id));

drop policy if exists "idea scores read" on public.idea_scores;
create policy "idea scores read"
on public.idea_scores
for select
using (public.user_can_access_idea(idea_id));

drop policy if exists "idea scores insert" on public.idea_scores;
create policy "idea scores insert"
on public.idea_scores
for insert
with check (public.user_can_access_idea(idea_id));

drop policy if exists "idea scores update" on public.idea_scores;
create policy "idea scores update"
on public.idea_scores
for update
using (public.user_can_access_idea(idea_id))
with check (public.user_can_access_idea(idea_id));

drop policy if exists "idea comments read" on public.idea_comments;
create policy "idea comments read"
on public.idea_comments
for select
using (public.user_can_access_idea(idea_id));

drop policy if exists "idea comments insert" on public.idea_comments;
create policy "idea comments insert"
on public.idea_comments
for insert
with check (public.user_can_access_idea(idea_id));

drop policy if exists "idea comments update" on public.idea_comments;
create policy "idea comments update"
on public.idea_comments
for update
using (public.user_can_access_idea(idea_id))
with check (public.user_can_access_idea(idea_id));

drop policy if exists "idea stage history read" on public.idea_stage_history;
create policy "idea stage history read"
on public.idea_stage_history
for select
using (public.user_can_access_idea(idea_id));

drop policy if exists "idea stage history insert" on public.idea_stage_history;
create policy "idea stage history insert"
on public.idea_stage_history
for insert
with check (public.user_can_access_idea(idea_id));

drop policy if exists "idea attachments read" on public.idea_attachments;
create policy "idea attachments read"
on public.idea_attachments
for select
using (public.user_can_access_idea(idea_id));

drop policy if exists "idea attachments insert" on public.idea_attachments;
create policy "idea attachments insert"
on public.idea_attachments
for insert
with check (public.user_can_access_idea(idea_id));

drop policy if exists "idea attachments update" on public.idea_attachments;
create policy "idea attachments update"
on public.idea_attachments
for update
using (public.user_can_access_idea(idea_id))
with check (public.user_can_access_idea(idea_id));
