"use client";

import { useState } from "react";
import { Lightbulb } from "lucide-react";
import { WorkspaceIdeasView } from "@/components/ideas/workspace-ideas-view";
import { AppShell } from "@/components/layout/app-shell";
import { EmptyState } from "@/components/state/empty-state";
import { LoadingState } from "@/components/state/loading-state";
import { useFishTank } from "@/hooks/use-fish-tank";
import { StageName } from "@/types/fish-tank";
import { Button } from "@/components/ui/button";

export default function MyIdeasPage() {
  const { hydrated, personalIdeas, profilesById, moveIdea, state, personalWorkspace } = useFishTank();
  const [view, setView] = useState<"list" | "board">("list");
  const [searchQuery, setSearchQuery] = useState("");

  if (!hydrated) {
    return (
      <AppShell title="My Ideas" subtitle="Private ideas in your personal workspace.">
        <LoadingState title="Loading personal ideas" />
      </AppShell>
    );
  }

  const scoresByIdea = Object.fromEntries(state.scores.map((score) => [score.idea_id, score]));
  const activeIdeas = personalIdeas.filter((idea) => idea.status === "active");

  return (
    <AppShell
      title="My Ideas"
      subtitle={`Private ideas in ${personalWorkspace?.name ?? "your"} workspace. Move strong candidates to Team when ready.`}
      workspaceScope="personal"
      searchQuery={searchQuery}
      onSearchQueryChange={setSearchQuery}
      view={view}
      onViewChange={setView}
    >
      {activeIdeas.length === 0 ? (
        <EmptyState
          icon={Lightbulb}
          title="No personal ideas yet"
          description="Capture an idea here to keep it private until it is ready for the shared team workspace."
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
          title="My ideas"
          description="Private ideas you can shape before moving them into Team."
          view={view}
          searchQuery={searchQuery}
        />
      )}
    </AppShell>
  );
}
