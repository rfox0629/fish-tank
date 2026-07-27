import { getDecisionColor } from "@/lib/scoring";
import {
  AppSetting,
  DemoCredential,
  FishTankState,
  Idea,
  IdeaComment,
  IdeaScore,
  IdeaStageData,
  IdeaStageHistory,
  Profile,
  Workspace,
  WorkspaceMember,
} from "@/types/fish-tank";

const now = new Date("2026-04-02T10:00:00.000Z");

function daysFromNow(days: number) {
  return new Date(now.getTime() + days * 24 * 60 * 60 * 1000).toISOString();
}

const profiles: Profile[] = [
  {
    id: "profile-ryan",
    email: "ryan@example.com",
    full_name: "Ryan",
    role: "admin",
    created_at: daysFromNow(-90),
  },
  {
    id: "profile-gavriil",
    email: "gavriil@example.com",
    full_name: "Gavriil",
    role: "editor",
    created_at: daysFromNow(-90),
  },
];

const workspaces: Workspace[] = [
  {
    id: "workspace-ryan-personal",
    name: "Ryan",
    slug: "ryan",
    type: "personal",
    created_by_user_id: "profile-ryan",
    created_at: daysFromNow(-90),
    updated_at: daysFromNow(-1),
  },
  {
    id: "workspace-gavriil-personal",
    name: "Gavriil",
    slug: "gavriil",
    type: "personal",
    created_by_user_id: "profile-gavriil",
    created_at: daysFromNow(-90),
    updated_at: daysFromNow(-1),
  },
  {
    id: "workspace-team",
    name: "Team",
    slug: "team",
    type: "team",
    created_by_user_id: "profile-ryan",
    created_at: daysFromNow(-90),
    updated_at: daysFromNow(-1),
  },
];

const workspaceMembers: WorkspaceMember[] = [
  {
    id: "member-ryan-personal",
    workspace_id: "workspace-ryan-personal",
    user_id: "profile-ryan",
    role: "owner",
    created_at: daysFromNow(-90),
  },
  {
    id: "member-gavriil-personal",
    workspace_id: "workspace-gavriil-personal",
    user_id: "profile-gavriil",
    role: "owner",
    created_at: daysFromNow(-90),
  },
  {
    id: "member-ryan-team",
    workspace_id: "workspace-team",
    user_id: "profile-ryan",
    role: "owner",
    created_at: daysFromNow(-90),
  },
  {
    id: "member-gavriil-team",
    workspace_id: "workspace-team",
    user_id: "profile-gavriil",
    role: "editor",
    created_at: daysFromNow(-90),
  },
];

const demoCredentials: DemoCredential[] = [
  { email: "ryan@example.com", password: "ryan1234", profile_id: "profile-ryan" },
  { email: "gavriil@example.com", password: "gavriil1234", profile_id: "profile-gavriil" },
];

const ideas: Idea[] = [
  {
    id: "idea-ai-estimating-engine",
    workspace_id: "workspace-ryan-personal",
    title: "AI estimating engine",
    slug: "ai-estimating-engine",
    one_liner: "Turn raw job context into estimate-ready scopes and pricing guidance.",
    description:
      "A workflow-oriented product focused on helping operators move from fragmented intake to estimate-ready scope with less manual effort.",
    source: "Field ops discussion",
    owner_profile_id: "profile-ryan",
    secondary_owner_profile_id: null,
    status: "active",
    current_stage: "Problem Validation",
    priority: "high",
    tags: ["ai", "operations", "pricing"],
    next_action: "Interview three operators who produce estimates weekly.",
    next_action_owner_profile_id: "profile-ryan",
    next_action_due_at: daysFromNow(3),
    kill_reason: "",
    park_reason: "",
    build_decision_notes: "",
    created_by_profile_id: "profile-ryan",
    last_reviewed_at: daysFromNow(-2),
    archived_at: null,
    created_at: daysFromNow(-21),
    updated_at: daysFromNow(-1),
  },
  {
    id: "idea-revenue-recovery-os",
    workspace_id: "workspace-team",
    title: "Revenue recovery OS",
    slug: "revenue-recovery-os",
    one_liner: "Catch missed revenue across billing gaps, follow-up misses, and service leakage.",
    description:
      "A structured operating layer for service businesses that lose revenue in the messy handoffs after work is delivered.",
    source: "Operator notebook",
    owner_profile_id: "profile-ryan",
    secondary_owner_profile_id: "profile-gavriil",
    status: "active",
    current_stage: "Competitive Advantage",
    priority: "high",
    tags: ["revenue", "ops"],
    next_action: "Map the first beachhead ICP and why they cannot ignore the problem.",
    next_action_owner_profile_id: "profile-ryan",
    next_action_due_at: daysFromNow(5),
    kill_reason: "",
    park_reason: "",
    build_decision_notes: "Feels especially aligned with operator pain and speed to value.",
    created_by_profile_id: "profile-ryan",
    last_reviewed_at: daysFromNow(-6),
    archived_at: null,
    created_at: daysFromNow(-35),
    updated_at: daysFromNow(-2),
  },
  {
    id: "idea-contractor-ops-copilot",
    workspace_id: "workspace-team",
    title: "Contractor operations copilot",
    slug: "contractor-operations-copilot",
    one_liner: "A coordination layer for trade businesses running on calls, texts, and memory.",
    description:
      "Targets fragmented field service workflows by tightening scheduling, handoffs, customer follow-up, and internal visibility.",
    source: "Workshop notes",
    owner_profile_id: "profile-gavriil",
    secondary_owner_profile_id: "profile-ryan",
    status: "active",
    current_stage: "Go To Market",
    priority: "medium",
    tags: ["field-service", "copilot"],
    next_action: "Draft the narrowest launch path for one trade in one city.",
    next_action_owner_profile_id: "profile-gavriil",
    next_action_due_at: daysFromNow(7),
    kill_reason: "",
    park_reason: "",
    build_decision_notes: "",
    created_by_profile_id: "profile-gavriil",
    last_reviewed_at: daysFromNow(-4),
    archived_at: null,
    created_at: daysFromNow(-18),
    updated_at: daysFromNow(-1),
  },
  {
    id: "idea-customer-ops-loop",
    workspace_id: "workspace-gavriil-personal",
    title: "Customer ops loop",
    slug: "customer-ops-loop",
    one_liner: "Track handoffs, delays, and customer recovery actions in one founder workflow.",
    description:
      "A personal workspace concept focused on operational follow-up for smaller founder-led teams.",
    source: "Personal backlog",
    owner_profile_id: "profile-gavriil",
    secondary_owner_profile_id: null,
    status: "active",
    current_stage: "Idea",
    priority: "medium",
    tags: ["customer-success", "ops"],
    next_action: "Write the smallest proof-of-pain interview script.",
    next_action_owner_profile_id: "profile-gavriil",
    next_action_due_at: daysFromNow(4),
    kill_reason: "",
    park_reason: "",
    build_decision_notes: "",
    created_by_profile_id: "profile-gavriil",
    last_reviewed_at: daysFromNow(-1),
    archived_at: null,
    created_at: daysFromNow(-7),
    updated_at: daysFromNow(-1),
  },
  {
    id: "idea-scoring-engine-product",
    workspace_id: "workspace-team",
    title: "Idea scoring engine as product",
    slug: "idea-scoring-engine-as-product",
    one_liner: "Package internal opportunity scoring into a sellable founder workflow.",
    description:
      "A meta-product concept that externalizes the internal scoring and review cadence into a lighter-weight software offer.",
    source: "Retro",
    owner_profile_id: "profile-gavriil",
    secondary_owner_profile_id: "profile-ryan",
    status: "archived",
    current_stage: "Archive",
    priority: "low",
    tags: ["meta", "strategy"],
    next_action: "Keep archived unless clear founder demand appears.",
    next_action_owner_profile_id: "profile-gavriil",
    next_action_due_at: daysFromNow(-2),
    kill_reason: "",
    park_reason: "Too derivative right now and distracts from stronger operator-led ideas.",
    build_decision_notes: "",
    created_by_profile_id: "profile-gavriil",
    last_reviewed_at: daysFromNow(-18),
    archived_at: daysFromNow(-15),
    created_at: daysFromNow(-52),
    updated_at: daysFromNow(-15),
  },
];

const stageData: IdeaStageData[] = [
  {
    id: "stage-ai-estimating-engine-problem-validation",
    idea_id: "idea-ai-estimating-engine",
    stage_name: "Problem Validation",
    data: {
      target_user: "Estimator or owner-operator handling inbound job requests.",
      pain_evidence:
        "Scope details arrive incomplete, pricing varies by estimator memory, and turnaround time creates lost deals.",
    },
    completed_at: null,
    updated_by_profile_id: "profile-ryan",
    created_at: daysFromNow(-12),
    updated_at: daysFromNow(-3),
  },
  {
    id: "stage-revenue-recovery-advantage",
    idea_id: "idea-revenue-recovery-os",
    stage_name: "Competitive Advantage",
    data: {
      advantage_thesis:
        "The team understands the messy operator reality better than generic fintech or CRM products.",
      assets: "Operator context, workflow sensitivity, and willingness to start service-first if needed.",
    },
    completed_at: null,
    updated_by_profile_id: "profile-ryan",
    created_at: daysFromNow(-11),
    updated_at: daysFromNow(-2),
  },
  {
    id: "stage-contractor-ops-copilot-gtm",
    idea_id: "idea-contractor-ops-copilot",
    stage_name: "Go To Market",
    data: {
      first_icp: "Owner-led HVAC shops with 5 to 20 technicians.",
      launch_motion: "Concierge pilot sold through direct outreach and one trusted operator introduction.",
    },
    completed_at: null,
    updated_by_profile_id: "profile-gavriil",
    created_at: daysFromNow(-6),
    updated_at: daysFromNow(-1),
  },
  {
    id: "stage-scoring-engine-archive",
    idea_id: "idea-scoring-engine-product",
    stage_name: "Archive",
    data: {
      archive_reason: "Interesting but not compelling enough versus core operator opportunities.",
      revival_trigger: "Revive only if multiple founders ask for this workflow as a standalone product.",
    },
    completed_at: daysFromNow(-15),
    updated_by_profile_id: "profile-gavriil",
    created_at: daysFromNow(-15),
    updated_at: daysFromNow(-15),
  },
];

const scoresBase = [
  {
    idea_id: "idea-ai-estimating-engine",
    pain_score: 82,
    market_score: 71,
    speed_to_revenue_score: 74,
    advantage_score: 69,
    complexity_score: 42,
    strategic_fit_score: 79,
    notes: "Operator pain is tangible, but speed of validation still depends on cleaner ICP focus.",
  },
  {
    idea_id: "idea-revenue-recovery-os",
    pain_score: 88,
    market_score: 84,
    speed_to_revenue_score: 81,
    advantage_score: 86,
    complexity_score: 47,
    strategic_fit_score: 91,
    notes: "Strong fit across pain, monetization path, and operator credibility.",
  },
  {
    idea_id: "idea-contractor-ops-copilot",
    pain_score: 77,
    market_score: 79,
    speed_to_revenue_score: 68,
    advantage_score: 73,
    complexity_score: 58,
    strategic_fit_score: 72,
    notes: "Feels viable, but the operational footprint could get heavy without sharper scope.",
  },
  {
    idea_id: "idea-customer-ops-loop",
    pain_score: 64,
    market_score: 58,
    speed_to_revenue_score: 67,
    advantage_score: 52,
    complexity_score: 36,
    strategic_fit_score: 61,
    notes: "Interesting founder workflow, but still very early.",
  },
  {
    idea_id: "idea-scoring-engine-product",
    pain_score: 55,
    market_score: 52,
    speed_to_revenue_score: 49,
    advantage_score: 44,
    complexity_score: 61,
    strategic_fit_score: 46,
    notes: "Useful internally, but not yet compelling enough as a standalone product.",
  },
];

const scores: IdeaScore[] = scoresBase.map((score, index) => {
  const weighted =
    score.pain_score * 0.2 +
    score.market_score * 0.15 +
    score.speed_to_revenue_score * 0.2 +
    score.advantage_score * 0.2 +
    (100 - score.complexity_score) * 0.1 +
    score.strategic_fit_score * 0.15;

  return {
    id: `score-${index + 1}`,
    ...score,
    weighted_score: Number(weighted.toFixed(2)),
    decision_color: getDecisionColor(weighted),
    updated_by_profile_id: "profile-ryan",
    created_at: daysFromNow(-10),
    updated_at: daysFromNow(-1),
  };
});

const comments: IdeaComment[] = [
  {
    id: "comment-1",
    idea_id: "idea-ai-estimating-engine",
    author_profile_id: "profile-ryan",
    body: "This should stay personal until the first interview pattern is clear.",
    created_at: daysFromNow(-3),
  },
  {
    id: "comment-2",
    idea_id: "idea-revenue-recovery-os",
    author_profile_id: "profile-ryan",
    body: "This is the strongest shared team candidate right now.",
    created_at: daysFromNow(-2),
  },
  {
    id: "comment-3",
    idea_id: "idea-contractor-ops-copilot",
    author_profile_id: "profile-gavriil",
    body: "Need to avoid building a general contractor OS. One trade, one wedge.",
    created_at: daysFromNow(-1),
  },
];

const stageHistory: IdeaStageHistory[] = [
  {
    id: "history-1",
    idea_id: "idea-ai-estimating-engine",
    from_stage: "Idea",
    to_stage: "Problem Validation",
    moved_by_profile_id: "profile-ryan",
    note: "The problem pattern shows up often enough to deserve direct interviews.",
    created_at: daysFromNow(-12),
  },
  {
    id: "history-2",
    idea_id: "idea-revenue-recovery-os",
    from_stage: "Competitive Landscape",
    to_stage: "Competitive Advantage",
    moved_by_profile_id: "profile-ryan",
    note: "The generic tools are broad; our wedge is operational mess after delivery.",
    created_at: daysFromNow(-8),
  },
  {
    id: "history-3",
    idea_id: "idea-contractor-ops-copilot",
    from_stage: "Lean Scope",
    to_stage: "Go To Market",
    moved_by_profile_id: "profile-gavriil",
    note: "Scope feels narrow enough to think about launch motion.",
    created_at: daysFromNow(-5),
  },
  {
    id: "history-4",
    idea_id: "idea-scoring-engine-product",
    from_stage: "Score Review",
    to_stage: "Archive",
    moved_by_profile_id: "profile-gavriil",
    note: "Useful internally, but not a priority product direction.",
    created_at: daysFromNow(-15),
  },
];

const settings: AppSetting[] = [
  {
    id: "setting-score-weights",
    key: "score_weights",
    value: {
      pain: 20,
      market: 15,
      speed_to_revenue: 20,
      advantage: 20,
      complexity: 10,
      strategic_fit: 15,
    },
    updated_at: daysFromNow(-4),
  },
  {
    id: "setting-review-window",
    key: "weekly_review",
    value: {
      stale_after_days: 7,
      show_due_within_days: 7,
    },
    updated_at: daysFromNow(-4),
  },
];

export function createDemoState(): FishTankState {
  return {
    profiles,
    workspaces,
    workspaceMembers,
    ideas,
    stageData,
    scores,
    comments,
    stageHistory,
    attachments: [],
    settings,
    demoCredentials,
    currentUserId: null,
  };
}
