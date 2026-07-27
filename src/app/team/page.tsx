"use client";

import { useState } from "react";
import { Users } from "lucide-react";
import { AppShell } from "@/components/layout/app-shell";
import { EmptyState } from "@/components/state/empty-state";
import { LoadingState } from "@/components/state/loading-state";
import { WorkspaceIdeasView } from "@/components/ideas/workspace-ideas-view";
import { useFishTank } from "@/hooks/use-fish-tank";
import { StageName } from "@/types/fish-tank";
import { Button } from "@/components/ui/button";

export default function TeamPage() {
  const { hydrated, teamIdeas, profilesById, moveIdea, state } = useFishTank();
  const [view, setView] = useState<"list" | "board">("list");
  const [searchQuery, setSearchQuery] = useState("");

  if (!hydrated) {
    return (
      <AppShell title="Team" subtitle="Shared team ideas and collaborative opportunities.">
        <LoadingState title="Loading team workspace" />
      </AppShell>
    );
  }

  const scoresByIdea = Object.fromEntries(state.scores.map((score) => [score.idea_id, score]));
  const activeIdeas = teamIdeas.filter((idea) => idea.status === "active");

  return (
    <AppShell
      title="Team"
      subtitle="Shared collaborative ideas visible to every team member."
      workspaceScope="team"
      searchQuery={searchQuery}
      onSearchQueryChange={setSearchQuery}
      view={view}
      onViewChange={setView}
    >
      {activeIdeas.length === 0 ? (
        <EmptyState
          icon={Users}
          title="No team ideas yet"
          description="Move a personal idea to Team or capture one directly into the shared workspace."
          actions={
            <Button type="button" onClick={() => window.dispatchEvent(new Event("fish-tank:capture-idea"))}>
              Capture idea
            </Button>
          }
        />
      ) : (
        <WorkspaceIdeasView
          ideas={activeIdeas}
          profilesById={profilesById}
          scoresByIdea={scoresByIdea}
          onMoveStage={(ideaId, stage) => moveIdea(ideaId, stage as StageName, `Moved to ${stage}.`)}
          title="Team ideas"
          description="Shared opportunities the team can evaluate and move together."
          view={view}
          searchQuery={searchQuery}
        />
      )}
    </AppShell>
  );
}
