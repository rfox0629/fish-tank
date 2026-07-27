"use client";

import { useMemo } from "react";
import { useFishTankContext } from "@/components/app/fish-tank-provider";

export function useFishTank() {
  const context = useFishTankContext();

  return useMemo(() => {
    const { state } = context;
    const currentUser = state.currentUserId
      ? state.profiles.find((profile) => profile.id === state.currentUserId) ?? null
      : null;
    const accessibleWorkspaceIds = state.workspaceMembers
      .filter((member) => member.user_id === state.currentUserId)
      .map((member) => member.workspace_id);
    const personalWorkspace = state.workspaces.find(
      (workspace) => workspace.type === "personal" && workspace.created_by_user_id === state.currentUserId,
    ) ?? null;
    const teamWorkspace = state.workspaces.find((workspace) => workspace.type === "team") ?? null;

    return {
      ...context,
      currentUser,
      profilesById: Object.fromEntries(state.profiles.map((profile) => [profile.id, profile])),
      workspacesById: Object.fromEntries(state.workspaces.map((workspace) => [workspace.id, workspace])),
      ideasBySlug: Object.fromEntries(
        state.ideas
          .filter((idea) => accessibleWorkspaceIds.includes(idea.workspace_id))
          .map((idea) => [idea.slug, idea]),
      ),
      accessibleWorkspaceIds,
      personalWorkspace,
      teamWorkspace,
      personalIdeas: personalWorkspace
        ? state.ideas.filter((idea) => idea.workspace_id === personalWorkspace.id)
        : [],
      teamIdeas: teamWorkspace ? state.ideas.filter((idea) => idea.workspace_id === teamWorkspace.id) : [],
    };
  }, [context]);
}
