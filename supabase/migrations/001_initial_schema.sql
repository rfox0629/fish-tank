create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text,
  full_name text,
  role text not null check (role in ('admin', 'editor')),
  created_at timestamptz not null default now()
);

create table if not exists public.ideas (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text unique not null,
  one_liner text,
  description text,
  source text,
  owner_profile_id uuid references public.profiles (id),
  secondary_owner_profile_id uuid references public.profiles (id),
  status text not null default 'active',
  current_stage text not null default 'Idea',
  priority text default 'medium',
  tags text[] not null default '{}',
  next_action text,
  next_action_owner_profile_id uuid references public.profiles (id),
  next_action_due_at timestamptz,
  kill_reason text,
  park_reason text,
  build_decision_notes text,
  created_by_profile_id uuid references public.profiles (id),
  last_reviewed_at timestamptz,
  archived_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.idea_stage_data (
  id uuid primary key default gen_random_uuid(),
  idea_id uuid not null references public.ideas (id) on delete cascade,
  stage_name text not null,
  data jsonb not null default '{}'::jsonb,
  completed_at timestamptz,
  updated_by_profile_id uuid references public.profiles (id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (idea_id, stage_name)
);

create table if not exists public.idea_scores (
  id uuid primary key default gen_random_uuid(),
  idea_id uuid not null unique references public.ideas (id) on delete cascade,
  pain_score int not null default 0,
  market_score int not null default 0,
  speed_to_revenue_score int not null default 0,
  advantage_score int not null default 0,
  complexity_score int not null default 0,
  strategic_fit_score int not null default 0,
  weighted_score numeric(5,2) not null default 0,
  decision_color text not null default 'red',
  notes text,
  updated_by_profile_id uuid references public.profiles (id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.idea_comments (
  id uuid primary key default gen_random_uuid(),
  idea_id uuid not null references public.ideas (id) on delete cascade,
  author_profile_id uuid references public.profiles (id),
  body text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.idea_stage_history (
  id uuid primary key default gen_random_uuid(),
  idea_id uuid not null references public.ideas (id) on delete cascade,
  from_stage text,
  to_stage text not null,
  moved_by_profile_id uuid references public.profiles (id),
  note text,
  created_at timestamptz not null default now()
);

create table if not exists public.idea_attachments (
  id uuid primary key default gen_random_uuid(),
  idea_id uuid not null references public.ideas (id) on delete cascade,
  file_name text not null,
  file_path text not null,
  mime_type text,
  size_bytes bigint,
  uploaded_by_profile_id uuid references public.profiles (id),
  created_at timestamptz not null default now()
);

create table if not exists public.app_settings (
  id uuid primary key default gen_random_uuid(),
  key text unique not null,
  value jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists ideas_set_updated_at on public.ideas;
create trigger ideas_set_updated_at
before update on public.ideas
for each row
execute function public.set_updated_at();

drop trigger if exists idea_stage_data_set_updated_at on public.idea_stage_data;
create trigger idea_stage_data_set_updated_at
before update on public.idea_stage_data
for each row
execute function public.set_updated_at();

drop trigger if exists idea_scores_set_updated_at on public.idea_scores;
create trigger idea_scores_set_updated_at
before update on public.idea_scores
for each row
execute function public.set_updated_at();

drop trigger if exists app_settings_set_updated_at on public.app_settings;
create trigger app_settings_set_updated_at
before update on public.app_settings
for each row
execute function public.set_updated_at();
