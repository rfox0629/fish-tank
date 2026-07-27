"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { createDemoState } from "@/lib/demo-data";
import { slugify } from "@/lib/format";
import { calculateWeightedScore, clampScore, getDecisionColor } from "@/lib/scoring";
import { createSupabaseBrowserClient } from "@/lib/supabase";
import {
  AppSetting,
  CreateIdeaInput,
  FishTankState,
  Idea,
  IdeaComment,
  IdeaScore,
  IdeaStageData,
  StageName,
  UpdateIdeaInput,
  UpdateScoreInput,
} from "@/types/fish-tank";

const STORAGE_KEY = "fish-tank-demo-state-v2";

interface FishTankContextValue {
  state: FishTankState;
  hydrated: boolean;
  authError: string | null;
  signup: (input: { fullName: string; email: string; password: string }) => Promise<boolean>;
  createIdea: (input: CreateIdeaInput) => string;
  updateIdea: (input: UpdateIdeaInput) => void;
  moveIdea: (ideaId: string, nextStage: StageName, note?: string) => void;
  moveIdeaToTeam: (ideaId: string) => void;
  updateStageData: (
    ideaId: string,
    stageName: StageName,
    data: Record<string, string>,
    completed?: boolean,
  ) => void;
  updateScore: (input: UpdateScoreInput) => void;
  addComment: (ideaId: string, body: string) => void;
  archiveIdea: (ideaId: string, reason: string) => void;
  restoreIdea: (ideaId: string, stage: StageName) => void;
  updateSetting: (key: string, value: Record<string, unknown>) => void;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => Promise<void>;
}

const FishTankContext = createContext<FishTankContextValue | null>(null);

function nowIso() {
  return new Date().toISOString();
}

function buildUniqueSlug(title: string, ideas: Idea[]) {
  const base = slugify(title);
  const existing = new Set(ideas.map((idea) => idea.slug));

  if (!existing.has(base)) {
    return base;
  }

  let index = 2;
  while (existing.has(`${base}-${index}`)) {
    index += 1;
  }

  return `${base}-${index}`;
}

function findOrCreateScore(state: FishTankState, ideaId: string) {
  const existing = state.scores.find((score) => score.idea_id === ideaId);

  if (existing) {
    return existing;
  }

  return {
    id: crypto.randomUUID(),
    idea_id: ideaId,
    pain_score: 0,
    market_score: 0,
    speed_to_revenue_score: 0,
    advantage_score: 0,
    complexity_score: 0,
    strategic_fit_score: 0,
    weighted_score: 0,
    decision_color: "red",
    notes: "",
    updated_by_profile_id: null,
    created_at: nowIso(),
    updated_at: nowIso(),
  } satisfies IdeaScore;
}

function getPersonalWorkspaceId(state: FishTankState, userId: string | null) {
  if (!userId) {
    return null;
  }

  return (
    state.workspaces.find(
      (workspace) => workspace.type === "personal" && workspace.created_by_user_id === userId,
    )?.id ?? null
  );
}

function getTeamWorkspaceId(state: FishTankState) {
  return state.workspaces.find((workspace) => workspace.type === "team")?.id ?? null;
}

export function FishTankProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<FishTankState>(() => {
    if (typeof window === "undefined") {
      return createDemoState();
    }

    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        return JSON.parse(saved) as FishTankState;
      } catch {
        window.localStorage.removeItem(STORAGE_KEY);
      }
    }

    return createDemoState();
  });
  const [authError, setAuthError] = useState<string | null>(null);
  const hydrated = true;

  useEffect(() => {
    if (!hydrated) {
      return;
    }

    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [hydrated, state]);

  const login = useCallback(async (email: string, password: string) => {
    setAuthError(null);

    const supabase = createSupabaseBrowserClient();
    if (supabase) {
      const { error, data } = await supabase.auth.signInWithPassword({ email, password });
      if (error) {
        setAuthError(error.message);
        return false;
      }

      const profile = state.profiles.find((item) => item.email === data.user.email);
      if (profile) {
        setState((current) => ({ ...current, currentUserId: profile.id }));
      }

      return true;
    }

    const credential = state.demoCredentials.find(
      (entry) => entry.email.toLowerCase() === email.trim().toLowerCase() && entry.password === password,
    );

    if (!credential) {
      setAuthError("Invalid email or password.");
      return false;
    }

    setState((current) => ({
      ...current,
      currentUserId: credential.profile_id,
    }));

    return true;
  }, [state.demoCredentials, state.profiles]);

  const signup = useCallback(
    async ({ fullName, email, password }: { fullName: string; email: string; password: string }) => {
      const normalizedEmail = email.trim().toLowerCase();
      const cleanName = fullName.trim();

      if (!cleanName || !normalizedEmail || !password) {
        setAuthError("Name, email, and password are required.");
        return false;
      }

      if (state.profiles.some((profile) => profile.email.toLowerCase() === normalizedEmail)) {
        setAuthError("An account with this email already exists.");
        return false;
      }

      setAuthError(null);

      const supabase = createSupabaseBrowserClient();
      if (supabase) {
        const { error } = await supabase.auth.signUp({
          email: normalizedEmail,
          password,
          options: {
            data: {
              full_name: cleanName,
            },
          },
        });

        if (error) {
          setAuthError(error.message);
          return false;
        }
      }

      const timestamp = nowIso();
      const profileId = crypto.randomUUID();
      const workspaceId = crypto.randomUUID();
      const workspaceName = `${cleanName.split(" ")[0] || "My"} Ideas`;

      setState((current) => ({
        ...current,
        currentUserId: profileId,
        profiles: [
          {
            id: profileId,
            email: normalizedEmail,
            full_name: cleanName,
            role: "editor",
            created_at: timestamp,
          },
          ...current.profiles,
        ],
        workspaces: [
          {
            id: workspaceId,
            name: workspaceName,
            slug: slugify(workspaceName),
            type: "personal",
            created_by_user_id: profileId,
            created_at: timestamp,
            updated_at: timestamp,
          },
          ...current.workspaces,
        ],
        workspaceMembers: [
          {
            id: crypto.randomUUID(),
            workspace_id: workspaceId,
            user_id: profileId,
            role: "owner",
            created_at: timestamp,
          },
          ...current.workspaceMembers,
        ],
        demoCredentials: [
          ...current.demoCredentials,
          {
            email: normalizedEmail,
            password,
            profile_id: profileId,
          },
        ],
      }));

      return true;
    },
    [state.profiles],
  );

  const logout = useCallback(async () => {
    const supabase = createSupabaseBrowserClient();
    if (supabase) {
      await supabase.auth.signOut();
    }

    setState((current) => ({ ...current, currentUserId: null }));
  }, []);

  const createIdea = useCallback((input: CreateIdeaInput) => {
    const timestamp = nowIso();
    let createdSlug = "";

    setState((current) => {
      if (!current.currentUserId) {
        return current;
      }

      const workspaceId = input.workspace_id ?? getPersonalWorkspaceId(current, current.currentUserId);
      if (!workspaceId) {
        return current;
      }

      createdSlug = buildUniqueSlug(input.title, current.ideas);
      const currentUserId = current.currentUserId;
      const newIdea: Idea = {
        id: crypto.randomUUID(),
        workspace_id: workspaceId,
        title: input.title,
        slug: createdSlug,
        one_liner: input.one_liner,
        description: input.description ?? "",
        source: input.source,
        owner_profile_id: currentUserId,
        secondary_owner_profile_id: null,
        status: "active",
        current_stage: input.current_stage ?? "Idea",
        priority: "medium",
        tags: input.tags ?? [],
        next_action: "Clarify the core thesis and first validation step.",
        next_action_owner_profile_id: currentUserId,
        next_action_due_at: null,
        kill_reason: "",
        park_reason: "",
        build_decision_notes: "",
        created_by_profile_id: currentUserId,
        last_reviewed_at: timestamp,
        archived_at: null,
        created_at: timestamp,
        updated_at: timestamp,
      };

      const history = {
        id: crypto.randomUUID(),
        idea_id: newIdea.id,
        from_stage: null,
        to_stage: newIdea.current_stage,
        moved_by_profile_id: currentUserId,
        note: "Idea created in Fish Tank.",
        created_at: timestamp,
      };

      const score = findOrCreateScore(current, newIdea.id);

      return {
        ...current,
        ideas: [newIdea, ...current.ideas],
        stageHistory: [history, ...current.stageHistory],
        scores: [score, ...current.scores.filter((item) => item.idea_id !== newIdea.id)],
      };
    });

    return createdSlug;
  }, []);

  const updateIdea = useCallback((input: UpdateIdeaInput) => {
    setState((current) => ({
      ...current,
      ideas: current.ideas.map((idea) =>
        idea.id === input.id
          ? {
              ...idea,
              ...input,
              updated_at: nowIso(),
            }
          : idea,
      ),
    }));
  }, []);

  const moveIdea = useCallback((ideaId: string, nextStage: StageName, note = "") => {
    const timestamp = nowIso();

    setState((current) => {
      const target = current.ideas.find((idea) => idea.id === ideaId);
      if (!target || target.current_stage === nextStage || !current.currentUserId) {
        return current;
      }

      return {
        ...current,
        ideas: current.ideas.map((idea) =>
          idea.id === ideaId
            ? {
                ...idea,
                current_stage: nextStage,
                status: nextStage === "Archive" ? "archived" : "active",
                archived_at: nextStage === "Archive" ? timestamp : null,
                updated_at: timestamp,
                last_reviewed_at: timestamp,
              }
            : idea,
        ),
        stageHistory: [
          {
            id: crypto.randomUUID(),
            idea_id: ideaId,
            from_stage: target.current_stage,
            to_stage: nextStage,
            moved_by_profile_id: current.currentUserId,
            note,
            created_at: timestamp,
          },
          ...current.stageHistory,
        ],
      };
    });
  }, []);

  const moveIdeaToTeam = useCallback((ideaId: string) => {
    const timestamp = nowIso();

    setState((current) => {
      const idea = current.ideas.find((entry) => entry.id === ideaId);
      const teamWorkspaceId = getTeamWorkspaceId(current);
      if (!idea || !teamWorkspaceId || idea.workspace_id === teamWorkspaceId || !current.currentUserId) {
        return current;
      }

      return {
        ...current,
        ideas: current.ideas.map((entry) =>
          entry.id === ideaId
            ? {
                ...entry,
                workspace_id: teamWorkspaceId,
                updated_at: timestamp,
              }
            : entry,
        ),
        stageHistory: [
          {
            id: crypto.randomUUID(),
            idea_id: ideaId,
            from_stage: idea.current_stage,
            to_stage: idea.current_stage,
            moved_by_profile_id: current.currentUserId,
            note: "Idea moved from personal workspace to Team workspace.",
            created_at: timestamp,
          },
          ...current.stageHistory,
        ],
      };
    });
  }, []);

  const updateStageData = useCallback(
    (ideaId: string, stageName: StageName, data: Record<string, string>, completed = false) => {
      const timestamp = nowIso();

      setState((current) => {
        const existing = current.stageData.find(
          (item) => item.idea_id === ideaId && item.stage_name === stageName,
        );

        const nextRecord: IdeaStageData = existing
          ? {
              ...existing,
              data,
              completed_at: completed ? timestamp : existing.completed_at,
              updated_by_profile_id: current.currentUserId,
              updated_at: timestamp,
            }
          : {
              id: crypto.randomUUID(),
              idea_id: ideaId,
              stage_name: stageName,
              data,
              completed_at: completed ? timestamp : null,
              updated_by_profile_id: current.currentUserId,
              created_at: timestamp,
              updated_at: timestamp,
            };

        return {
          ...current,
          stageData: [
            nextRecord,
            ...current.stageData.filter(
              (item) => !(item.idea_id === ideaId && item.stage_name === stageName),
            ),
          ],
          ideas: current.ideas.map((idea) =>
            idea.id === ideaId ? { ...idea, updated_at: timestamp, last_reviewed_at: timestamp } : idea,
          ),
        };
      });
    },
    [],
  );

  const updateScore = useCallback((input: UpdateScoreInput) => {
    const timestamp = nowIso();

    setState((current) => {
      const weighted = calculateWeightedScore({
        pain_score: clampScore(input.pain_score),
        market_score: clampScore(input.market_score),
        speed_to_revenue_score: clampScore(input.speed_to_revenue_score),
        advantage_score: clampScore(input.advantage_score),
        complexity_score: clampScore(input.complexity_score),
        strategic_fit_score: clampScore(input.strategic_fit_score),
      });

      const existing = current.scores.find((score) => score.idea_id === input.ideaId);
      const nextScore: IdeaScore = {
        id: existing?.id ?? crypto.randomUUID(),
        idea_id: input.ideaId,
        pain_score: clampScore(input.pain_score),
        market_score: clampScore(input.market_score),
        speed_to_revenue_score: clampScore(input.speed_to_revenue_score),
        advantage_score: clampScore(input.advantage_score),
        complexity_score: clampScore(input.complexity_score),
        strategic_fit_score: clampScore(input.strategic_fit_score),
        weighted_score: weighted,
        decision_color: getDecisionColor(weighted),
        notes: input.notes,
        updated_by_profile_id: current.currentUserId,
        created_at: existing?.created_at ?? timestamp,
        updated_at: timestamp,
      };

      return {
        ...current,
        scores: [nextScore, ...current.scores.filter((score) => score.idea_id !== input.ideaId)],
        ideas: current.ideas.map((idea) =>
          idea.id === input.ideaId ? { ...idea, updated_at: timestamp, last_reviewed_at: timestamp } : idea,
        ),
      };
    });
  }, []);

  const addComment = useCallback((ideaId: string, body: string) => {
    if (!state.currentUserId) {
      return;
    }

    const comment: IdeaComment = {
      id: crypto.randomUUID(),
      idea_id: ideaId,
      author_profile_id: state.currentUserId,
      body,
      created_at: nowIso(),
    };

    setState((current) => ({
      ...current,
      comments: [comment, ...current.comments],
    }));
  }, [state.currentUserId]);

  const archiveIdea = useCallback((ideaId: string, reason: string) => {
    const timestamp = nowIso();

    setState((current) => ({
      ...current,
      ideas: current.ideas.map((idea) =>
        idea.id === ideaId
          ? {
              ...idea,
              status: "archived",
              current_stage: "Archive",
              archived_at: timestamp,
              park_reason: reason,
              updated_at: timestamp,
            }
          : idea,
      ),
      stageHistory: [
        {
          id: crypto.randomUUID(),
          idea_id: ideaId,
          from_stage: current.ideas.find((idea) => idea.id === ideaId)?.current_stage ?? null,
          to_stage: "Archive",
          moved_by_profile_id: current.currentUserId,
          note: reason,
          created_at: timestamp,
        },
        ...current.stageHistory,
      ],
    }));
  }, []);

  const restoreIdea = useCallback((ideaId: string, stage: StageName) => {
    const timestamp = nowIso();

    setState((current) => ({
      ...current,
      ideas: current.ideas.map((idea) =>
        idea.id === ideaId
          ? {
              ...idea,
              status: "active",
              current_stage: stage,
              archived_at: null,
              updated_at: timestamp,
            }
          : idea,
      ),
      stageHistory: [
        {
          id: crypto.randomUUID(),
          idea_id: ideaId,
          from_stage: "Archive",
          to_stage: stage,
          moved_by_profile_id: current.currentUserId,
          note: "Idea restored from archive.",
          created_at: timestamp,
        },
        ...current.stageHistory,
      ],
    }));
  }, []);

  const updateSetting = useCallback((key: string, value: Record<string, unknown>) => {
    const timestamp = nowIso();

    setState((current) => {
      const existing = current.settings.find((setting) => setting.key === key);
      const nextSetting: AppSetting = {
        id: existing?.id ?? crypto.randomUUID(),
        key,
        value,
        updated_at: timestamp,
      };

      return {
        ...current,
        settings: [nextSetting, ...current.settings.filter((setting) => setting.key !== key)],
      };
    });
  }, []);

  const value = useMemo(
    () => ({
      state,
      hydrated,
      authError,
      signup,
      createIdea,
      updateIdea,
      moveIdea,
      moveIdeaToTeam,
      updateStageData,
      updateScore,
      addComment,
      archiveIdea,
      restoreIdea,
      updateSetting,
      login,
      logout,
    }),
    [
      addComment,
      archiveIdea,
      authError,
      createIdea,
      hydrated,
      login,
      logout,
      moveIdea,
      moveIdeaToTeam,
      restoreIdea,
      signup,
      state,
      updateIdea,
      updateScore,
      updateSetting,
      updateStageData,
    ],
  );

  return <FishTankContext.Provider value={value}>{children}</FishTankContext.Provider>;
}

export function useFishTankContext() {
  const context = useContext(FishTankContext);

  if (!context) {
    throw new Error("useFishTankContext must be used inside FishTankProvider");
  }

  return context;
}
