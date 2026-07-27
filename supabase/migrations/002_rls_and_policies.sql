alter table public.profiles enable row level security;
alter table public.ideas enable row level security;
alter table public.idea_stage_data enable row level security;
alter table public.idea_scores enable row level security;
alter table public.idea_comments enable row level security;
alter table public.idea_stage_history enable row level security;
alter table public.idea_attachments enable row level security;
alter table public.app_settings enable row level security;

create or replace function public.is_authenticated()
returns boolean
language sql
stable
as $$
  select auth.uid() is not null;
$$;

create or replace function public.current_profile_role()
returns text
language sql
stable
as $$
  select role from public.profiles where id = auth.uid();
$$;

create or replace function public.is_admin()
returns boolean
language sql
stable
as $$
  select public.current_profile_role() = 'admin';
$$;

drop policy if exists "profiles read" on public.profiles;
create policy "profiles read"
on public.profiles
for select
using (public.is_authenticated());

drop policy if exists "profiles self upsert" on public.profiles;
create policy "profiles self upsert"
on public.profiles
for insert
with check (public.is_authenticated());

drop policy if exists "profiles self update" on public.profiles;
create policy "profiles self update"
on public.profiles
for update
using (public.is_authenticated())
with check (public.is_authenticated());

drop policy if exists "ideas read" on public.ideas;
create policy "ideas read"
on public.ideas
for select
using (public.is_authenticated());

drop policy if exists "ideas insert" on public.ideas;
create policy "ideas insert"
on public.ideas
for insert
with check (public.is_authenticated());

drop policy if exists "ideas update" on public.ideas;
create policy "ideas update"
on public.ideas
for update
using (public.is_authenticated())
with check (public.is_authenticated());

drop policy if exists "ideas delete admin" on public.ideas;
create policy "ideas delete admin"
on public.ideas
for delete
using (public.is_admin());

drop policy if exists "idea stage data read" on public.idea_stage_data;
create policy "idea stage data read"
on public.idea_stage_data
for select
using (public.is_authenticated());

drop policy if exists "idea stage data insert" on public.idea_stage_data;
create policy "idea stage data insert"
on public.idea_stage_data
for insert
with check (public.is_authenticated());

drop policy if exists "idea stage data update" on public.idea_stage_data;
create policy "idea stage data update"
on public.idea_stage_data
for update
using (public.is_authenticated())
with check (public.is_authenticated());

drop policy if exists "idea scores read" on public.idea_scores;
create policy "idea scores read"
on public.idea_scores
for select
using (public.is_authenticated());

drop policy if exists "idea scores insert" on public.idea_scores;
create policy "idea scores insert"
on public.idea_scores
for insert
with check (public.is_authenticated());

drop policy if exists "idea scores update" on public.idea_scores;
create policy "idea scores update"
on public.idea_scores
for update
using (public.is_authenticated())
with check (public.is_authenticated());

drop policy if exists "idea comments read" on public.idea_comments;
create policy "idea comments read"
on public.idea_comments
for select
using (public.is_authenticated());

drop policy if exists "idea comments insert" on public.idea_comments;
create policy "idea comments insert"
on public.idea_comments
for insert
with check (public.is_authenticated());

drop policy if exists "idea comments update" on public.idea_comments;
create policy "idea comments update"
on public.idea_comments
for update
using (public.is_authenticated())
with check (public.is_authenticated());

drop policy if exists "idea stage history read" on public.idea_stage_history;
create policy "idea stage history read"
on public.idea_stage_history
for select
using (public.is_authenticated());

drop policy if exists "idea stage history insert" on public.idea_stage_history;
create policy "idea stage history insert"
on public.idea_stage_history
for insert
with check (public.is_authenticated());

drop policy if exists "idea attachments read" on public.idea_attachments;
create policy "idea attachments read"
on public.idea_attachments
for select
using (public.is_authenticated());

drop policy if exists "idea attachments insert" on public.idea_attachments;
create policy "idea attachments insert"
on public.idea_attachments
for insert
with check (public.is_authenticated());

drop policy if exists "idea attachments update" on public.idea_attachments;
create policy "idea attachments update"
on public.idea_attachments
for update
using (public.is_authenticated())
with check (public.is_authenticated());

drop policy if exists "app settings read" on public.app_settings;
create policy "app settings read"
on public.app_settings
for select
using (public.is_authenticated());

drop policy if exists "app settings insert admin" on public.app_settings;
create policy "app settings insert admin"
on public.app_settings
for insert
with check (public.is_admin());

drop policy if exists "app settings update admin" on public.app_settings;
create policy "app settings update admin"
on public.app_settings
for update
using (public.is_admin())
with check (public.is_admin());

drop policy if exists "app settings delete admin" on public.app_settings;
create policy "app settings delete admin"
on public.app_settings
for delete
using (public.is_admin());
