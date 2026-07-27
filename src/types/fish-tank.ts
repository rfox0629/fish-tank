export type UserRole = "admin" | "editor";

export type IdeaStatus = "active" | "archived";

export type Priority = "low" | "medium" | "high";

export type WorkspaceType = "personal" | "team";

export type WorkspaceMemberRole = "owner" | "editor";

export type WorkspaceScope = "personal" | "team";

export type StageName =
  | "Idea"
  | "Problem Validation"
  | "Market Research"
  | "Competitive Landscape"
  | "Competitive Advantage"
  | "Monetization"
  | "Lean Scope"
  | "Go To Market"
  | "Score Review"
  | "Validation"
  | "Build"
  | "Scale"
  | "Archive";

export type DecisionColor = "green" | "yellow" | "red";

export interface Profile {
  id: string;
  email: string;
  full_name: string;
  role: UserRole;
  created_at: string;
}

export interface Workspace {
  id: string;
  name: string;
  slug: string;
  type: WorkspaceType;
  created_by_user_id: string;
  created_at: string;
  updated_at: string;
}

export interface WorkspaceMember {
  id: string;
  workspace_id: string;
  user_id: string;
  role: WorkspaceMemberRole;
  created_at: string;
}

export interface Idea {
  id: string;
  workspace_id: string;
  title: string;
  slug: string;
  one_liner: string;
  description: string;
  source: string;
  owner_profile_id: string | null;
  secondary_owner_profile_id: string | null;
  status: IdeaStatus;
  current_stage: StageName;
  priority: Priority;
  tags: string[];
  next_action: string;
  next_action_owner_profile_id: string | null;
  next_action_due_at: string | null;
  kill_reason: string;
  park_reason: string;
  build_decision_notes: string;
  created_by_profile_id: string | null;
  last_reviewed_at: string | null;
  archived_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface IdeaStageData {
  id: string;
  idea_id: string;
  stage_name: StageName;
  data: Record<string, string>;
  completed_at: string | null;
  updated_by_profile_id: string | null;
  created_at: string;
  updated_at: string;
}

export interface IdeaScore {
  id: string;
  idea_id: string;
  pain_score: number;
  market_score: number;
  speed_to_revenue_score: number;
  advantage_score: number;
  complexity_score: number;
  strategic_fit_score: number;
  weighted_score: number;
  decision_color: DecisionColor;
  notes: string;
  updated_by_profile_id: string | null;
  created_at: string;
  updated_at: string;
}

export interface IdeaComment {
  id: string;
  idea_id: string;
  author_profile_id: string | null;
  body: string;
  created_at: string;
}

export interface IdeaStageHistory {
  id: string;
  idea_id: string;
  from_stage: StageName | null;
  to_stage: StageName;
  moved_by_profile_id: string | null;
  note: string;
  created_at: string;
}

export interface IdeaAttachment {
  id: string;
  idea_id: string;
  file_name: string;
  file_path: string;
  mime_type: string;
  size_bytes: number;
  uploaded_by_profile_id: string | null;
  created_at: string;
}

export interface AppSetting {
  id: string;
  key: string;
  value: Record<string, unknown>;
  updated_at: string;
}

export interface ScoreWeights {
  pain: number;
  market: number;
  speed_to_revenue: number;
  advantage: number;
  complexity: number;
  strategic_fit: number;
}

export interface StageField {
  key: string;
  label: string;
  placeholder: string;
}

export interface DemoCredential {
  email: string;
  password: string;
  profile_id: string;
}

export interface FishTankState {
  profiles: Profile[];
  workspaces: Workspace[];
  workspaceMembers: WorkspaceMember[];
  ideas: Idea[];
  stageData: IdeaStageData[];
  scores: IdeaScore[];
  comments: IdeaComment[];
  stageHistory: IdeaStageHistory[];
  attachments: IdeaAttachment[];
  settings: AppSetting[];
  demoCredentials: DemoCredential[];
  currentUserId: string | null;
}

export interface CreateIdeaInput {
  title: string;
  one_liner: string;
  description?: string;
  source: string;
  current_stage?: StageName;
  tags?: string[];
  workspace_id?: string;
}

export interface UpdateIdeaInput extends Partial<Omit<Idea, "id" | "slug" | "created_at">> {
  id: string;
}

export interface UpdateScoreInput {
  ideaId: string;
  pain_score: number;
  market_score: number;
  speed_to_revenue_score: number;
  advantage_score: number;
  complexity_score: number;
  strategic_fit_score: number;
  notes: string;
}
