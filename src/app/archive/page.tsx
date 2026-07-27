"use client";

import { useState } from "react";
import { ArchiveX } from "lucide-react";
import { ArchiveTable } from "@/components/archive/archive-table";
import { AppShell } from "@/components/layout/app-shell";
import { EmptyState } from "@/components/state/empty-state";
import { LoadingState } from "@/components/state/loading-state";
import { useFishTank } from "@/hooks/use-fish-tank";
import { StageName } from "@/types/fish-tank";

export default function ArchivePage() {
  const { state, hydrated, restoreIdea, personalWorkspace, teamWorkspace } = useFishTank();
  const [scope, setScope] = useState<"personal" | "team">("personal");

  if (!hydrated) {
    return (
      <AppShell
        title="Archive"
        subtitle="Keep parked and killed ideas visible enough to learn from, but calm enough not to distract."
      >
        <LoadingState title="Loading archive" />
      </AppShell>
    );
  }

  const workspaceId = scope === "team" ? teamWorkspace?.id : personalWorkspace?.id;
  const archivedIdeas = state.ideas.filter(
    (idea) => idea.status === "archived" && idea.workspace_id === workspaceId,
  );
  const restoreStageByIdea = Object.fromEntries(
    archivedIdeas.map((idea) => {
      const latestArchive = state.stageHistory.find(
        (entry) => entry.idea_id === idea.id && entry.to_stage === "Archive",
      );

      return [idea.id, (latestArchive?.from_stage ?? "Idea") as StageName];
    }),
  );

  return (
    <AppShell
      title="Archive"
      subtitle="Review archived ideas by workspace and restore them when they deserve another pass."
      actions={
        <div className="inline-flex rounded-2xl border border-[#E2E8F0] bg-white p-1">
          <button
            type="button"
            onClick={() => setScope("personal")}
            className={
              scope === "personal"
                ? "rounded-xl bg-[#EEF2FF] px-3 py-1.5 text-sm font-medium text-[#3730A3]"
                : "rounded-xl px-3 py-1.5 text-sm text-[#64748B]"
            }
          >
            My Archive
          </button>
          <button
            type="button"
            onClick={() => setScope("team")}
            className={
              scope === "team"
                ? "rounded-xl bg-[#EEF2FF] px-3 py-1.5 text-sm font-medium text-[#3730A3]"
                : "rounded-xl px-3 py-1.5 text-sm text-[#64748B]"
            }
          >
            Team Archive
          </button>
        </div>
      }
    >
      {archivedIdeas.length === 0 ? (
        <EmptyState
          icon={ArchiveX}
          title="No archived ideas"
          description="When an idea is parked or killed in this workspace, it will show up here with the reason preserved."
        />
      ) : (
        <ArchiveTable
          ideas={archivedIdeas}
          restoreStageByIdea={restoreStageByIdea}
          onRestore={(ideaId, stage) => restoreIdea(ideaId, stage)}
        />
      )}
    </AppShell>
  );
}
