with source_users as (
  select id, email
  from auth.users
  where email in ('ryan@example.com', 'gavriil@example.com')
),
upsert_profiles as (
  insert into public.profiles (id, email, full_name, role)
  select
    su.id,
    su.email,
    case
      when su.email = 'ryan@example.com' then 'Ryan'
      when su.email = 'gavriil@example.com' then 'Gavriil'
    end,
    case
      when su.email = 'ryan@example.com' then 'admin'
      when su.email = 'gavriil@example.com' then 'editor'
    end
  from source_users su
  on conflict (id) do update
  set
    email = excluded.email,
    full_name = excluded.full_name,
    role = excluded.role
  returning id, email
)
insert into public.app_settings (key, value)
values
  (
    'score_weights',
    '{
      "pain": 20,
      "market": 15,
      "speed_to_revenue": 20,
      "advantage": 20,
      "complexity": 10,
      "strategic_fit": 15
    }'::jsonb
  )
on conflict (key) do update
set value = excluded.value;

with ryan as (
  select id from public.profiles where email = 'ryan@example.com' limit 1
),
gavriil as (
  select id from public.profiles where email = 'gavriil@example.com' limit 1
),
seed_workspaces as (
  insert into public.workspaces (name, slug, type, created_by_user_id)
  values
    ('Ryan', 'ryan', 'personal', (select id from ryan)),
    ('Gavriil', 'gavriil', 'personal', (select id from gavriil)),
    ('Team', 'team', 'team', (select id from ryan))
  on conflict (slug) do update
  set
    name = excluded.name,
    type = excluded.type,
    updated_at = now()
  returning id, slug
),
seed_members as (
  insert into public.workspace_members (workspace_id, user_id, role)
  values
    ((select id from seed_workspaces where slug = 'ryan'), (select id from ryan), 'owner'),
    ((select id from seed_workspaces where slug = 'gavriil'), (select id from gavriil), 'owner'),
    ((select id from seed_workspaces where slug = 'team'), (select id from ryan), 'owner'),
    ((select id from seed_workspaces where slug = 'team'), (select id from gavriil), 'editor')
  on conflict (workspace_id, user_id) do update
  set role = excluded.role
  returning id
),
seed_ideas as (
  insert into public.ideas (
    workspace_id,
    title,
    slug,
    one_liner,
    description,
    source,
    owner_profile_id,
    secondary_owner_profile_id,
    current_stage,
    priority,
    tags,
    next_action,
    next_action_owner_profile_id,
    next_action_due_at,
    created_by_profile_id,
    last_reviewed_at
  )
  values
    (
      (select id from seed_workspaces where slug = 'ryan'),
      'AI estimating engine',
      'ai-estimating-engine',
      'Turn raw job inputs into estimate-ready pricing suggestions.',
      'An internal-first product idea focused on structured estimating workflows with AI-assisted scope interpretation.',
      'conversation',
      (select id from ryan),
      (select id from gavriil),
      'Problem Validation',
      'high',
      array['ai','operations','pricing'],
      'Interview three operators who create estimates weekly.',
      (select id from gavriil),
      now() + interval '3 days',
      (select id from ryan),
      now() - interval '2 days'
    ),
    (
      (select id from seed_workspaces where slug = 'team'),
      'Revenue recovery OS',
      'revenue-recovery-os',
      'Recover missed revenue across billing gaps and follow-up failures.',
      'An ops-heavy opportunity aimed at identifying where service businesses leak money after delivery or invoicing.',
      'notebook',
      (select id from ryan),
      (select id from gavriil),
      'Competitive Advantage',
      'high',
      array['revenue','ops'],
      'Map the clearest wedge for the first ICP.',
      (select id from ryan),
      now() + interval '5 days',
      (select id from ryan),
      now() - interval '6 days'
    ),
    (
      (select id from seed_workspaces where slug = 'team'),
      'Contractor operations copilot',
      'contractor-operations-copilot',
      'A day-to-day operating layer for trade businesses.',
      'This idea targets fragmented field workflows: scheduling, customer handoffs, team coordination, and follow-up.',
      'workshop',
      (select id from gavriil),
      (select id from ryan),
      'Go To Market',
      'medium',
      array['field-service','copilot'],
      'Draft a launch path starting with one city and one trade.',
      (select id from ryan),
      now() + interval '7 days',
      (select id from gavriil),
      now() - interval '4 days'
    ),
    (
      (select id from seed_workspaces where slug = 'team'),
      'Idea scoring engine as product',
      'idea-scoring-engine-as-product',
      'Package the internal scoring workflow as a sellable product.',
      'A meta-product that turns structured opportunity evaluation into a lightweight internal product for founders and operators.',
      'retro',
      (select id from gavriil),
      (select id from ryan),
      'Archive',
      'low',
      array['meta','strategy'],
      'Record why this stays archived unless demand appears.',
      (select id from gavriil),
      now() - interval '2 days',
      (select id from gavriil),
      now() - interval '18 days'
    )
  on conflict (slug) do update
  set
    one_liner = excluded.one_liner,
    description = excluded.description,
    current_stage = excluded.current_stage,
    next_action = excluded.next_action,
    next_action_due_at = excluded.next_action_due_at,
    updated_at = now()
  returning id, slug, current_stage
)
insert into public.idea_scores (
  idea_id,
  pain_score,
  market_score,
  speed_to_revenue_score,
  advantage_score,
  complexity_score,
  strategic_fit_score,
  weighted_score,
  decision_color,
  notes,
  updated_by_profile_id
)
select
  si.id,
  case si.slug
    when 'ai-estimating-engine' then 82
    when 'revenue-recovery-os' then 88
    when 'contractor-operations-copilot' then 77
    else 55
  end,
  case si.slug
    when 'ai-estimating-engine' then 71
    when 'revenue-recovery-os' then 84
    when 'contractor-operations-copilot' then 79
    else 52
  end,
  case si.slug
    when 'ai-estimating-engine' then 74
    when 'revenue-recovery-os' then 81
    when 'contractor-operations-copilot' then 68
    else 49
  end,
  case si.slug
    when 'ai-estimating-engine' then 69
    when 'revenue-recovery-os' then 86
    when 'contractor-operations-copilot' then 73
    else 44
  end,
  case si.slug
    when 'ai-estimating-engine' then 42
    when 'revenue-recovery-os' then 47
    when 'contractor-operations-copilot' then 58
    else 61
  end,
  case si.slug
    when 'ai-estimating-engine' then 79
    when 'revenue-recovery-os' then 91
    when 'contractor-operations-copilot' then 72
    else 46
  end,
  case si.slug
    when 'ai-estimating-engine' then 74.35
    when 'revenue-recovery-os' then 82.90
    when 'contractor-operations-copilot' then 70.00
    else 47.80
  end,
  case si.slug
    when 'revenue-recovery-os' then 'green'
    when 'idea-scoring-engine-as-product' then 'red'
    else 'yellow'
  end,
  'Seeded example score for Fish Tank.',
  (select id from ryan)
from seed_ideas si
on conflict (idea_id) do update
set
  pain_score = excluded.pain_score,
  market_score = excluded.market_score,
  speed_to_revenue_score = excluded.speed_to_revenue_score,
  advantage_score = excluded.advantage_score,
  complexity_score = excluded.complexity_score,
  strategic_fit_score = excluded.strategic_fit_score,
  weighted_score = excluded.weighted_score,
  decision_color = excluded.decision_color,
  notes = excluded.notes,
  updated_by_profile_id = excluded.updated_by_profile_id,
  updated_at = now();
