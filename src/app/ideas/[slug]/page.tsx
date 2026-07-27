"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import { FolderOpen } from "lucide-react";
import { StageDataForm } from "@/components/forms/stage-data-form";
import { IdeaOverviewForm } from "@/components/forms/idea-overview-form";
import { CommentThread } from "@/components/ideas/comment-thread";
import { IdeaHeader } from "@/components/ideas/idea-header";
import { NextActionCard } from "@/components/ideas/next-action-card";
import { ScorePanel } from "@/components/ideas/score-panel";
import { StageHistoryTimeline } from "@/components/ideas/stage-history-timeline";
import { AppShell } from "@/components/layout/app-shell";
import { EmptyState } from "@/components/state/empty-state";
import { LoadingState } from "@/components/state/loading-state";
import { useFishTank } from "@/hooks/use-fish-tank";
import { IdeaScore, StageName } from "@/types/fish-tank";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

export default function IdeaDetailPage() {
  const params = useParams<{ slug: string }>();
  const [moveDialogOpen, setMoveDialogOpen] = useState(false);
  const {
    state,
    hydrated,
    ideasBySlug,
    profilesById,
    updateIdea,
    moveIdea,
    moveIdeaToTeam,
    archiveIdea,
    restoreIdea,
    updateStageData,
    updateScore,
    addComment,
    personalWorkspace,
    teamWorkspace,
    workspacesById,
  } = useFishTank();

  if (!hydrated) {
    return (
      <AppShell
        title="Idea detail"
        subtitle="Loading the full record, score, notes, and decision trail."
      >
        <LoadingState title="Loading idea" />
      </AppShell>
    );
  }

  const idea = ideasBySlug[params.slug];

  if (!idea) {
    return (
      <AppShell
        title="Idea detail"
        subtitle="Every Fish Tank idea keeps a full trail of evidence, owners, score, and comments."
      >
        <EmptyState
          icon={FolderOpen}
          title="Idea not found"
          description="This idea may have been removed from local demo storage or the slug has changed."
        />
      </AppShell>
    );
  }

  const score =
    state.scores.find((entry) => entry.idea_id === idea.id) ??
    ({
      id: `score-${idea.id}`,
      idea_id: idea.id,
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
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    } satisfies IdeaScore);

  const stageData = state.stageData.find(
    (entry) => entry.idea_id === idea.id && entry.stage_name === idea.current_stage,
  );
  const comments = state.comments
    .filter((entry) => entry.idea_id === idea.id)
    .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
  const history = state.stageHistory
    .filter((entry) => entry.idea_id === idea.id)
    .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());

  const restoreStage =
    history.find((entry) => entry.to_stage === "Archive")?.from_stage ?? ("Idea" as StageName);

  return (
    <AppShell
      title="Idea detail"
      subtitle="Keep idea context, score, next actions, and stage evidence in one calm working surface."
    >
      <div className="space-y-6">
        <IdeaHeader
          idea={idea}
          owner={idea.owner_profile_id ? profilesById[idea.owner_profile_id] ?? null : null}
          secondaryOwner={
            idea.secondary_owner_profile_id ? profilesById[idea.secondary_owner_profile_id] ?? null : null
          }
          workspaceLabel={workspacesById[idea.workspace_id]?.type === "team" ? "Team" : "Personal"}
          showMoveToTeam={Boolean(personalWorkspace && teamWorkspace && idea.workspace_id === personalWorkspace.id)}
          onMoveStage={(ideaId, stage) => moveIdea(ideaId, stage, `Moved to ${stage}.`)}
          onMoveToTeam={() => setMoveDialogOpen(true)}
          onArchive={(ideaId) => {
            const reason = window.prompt("Why is this idea being archived?");
            if (!reason) {
              return;
            }
            archiveIdea(ideaId, reason);
          }}
          onRestore={(ideaId) => restoreIdea(ideaId, restoreStage)}
        />

        <div className="grid gap-6 xl:grid-cols-[minmax(0,1.35fr)_minmax(320px,0.65fr)]">
          <div className="space-y-6">
            <IdeaOverviewForm
              key={`${idea.id}-${idea.updated_at}`}
              idea={idea}
              profiles={state.profiles}
              onSave={updateIdea}
            />
            <StageDataForm
              key={`${idea.id}-${idea.current_stage}-${stageData?.updated_at ?? "empty"}`}
              stage={idea.current_stage}
              stageData={stageData}
              onSave={(data, completed) => updateStageData(idea.id, idea.current_stage, data, completed)}
            />
            <CommentThread
              comments={comments}
              profilesById={profilesById}
              onComment={(body) => addComment(idea.id, body)}
            />
            <StageHistoryTimeline entries={history} profilesById={profilesById} />
          </div>

          <div className="space-y-6">
            <ScorePanel
              key={`${idea.id}-${score.updated_at}`}
              score={score}
              onSave={(nextScore) =>
                updateScore({
                  ideaId: idea.id,
                  pain_score: nextScore.pain_score,
                  market_score: nextScore.market_score,
                  speed_to_revenue_score: nextScore.speed_to_revenue_score,
                  advantage_score: nextScore.advantage_score,
                  complexity_score: nextScore.complexity_score,
                  strategic_fit_score: nextScore.strategic_fit_score,
                  notes: nextScore.notes,
                })
              }
            />
            <NextActionCard
              key={`${idea.id}-${idea.updated_at}`}
              idea={idea}
              profiles={state.profiles}
              onSave={updateIdea}
            />
          </div>
        </div>
      </div>

      <Dialog open={moveDialogOpen} onOpenChange={setMoveDialogOpen}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Move to Team</DialogTitle>
            <DialogDescription>
              This transfers the idea from your private workspace into Team. It will not create a duplicate.
            </DialogDescription>
          </DialogHeader>
          <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3 text-sm leading-6 text-[#64748B]">
            After moving, this idea will disappear from My Ideas and show up in the Team workspace for shared editing.
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setMoveDialogOpen(false)}>
              Cancel
            </Button>
            <Button
              onClick={() => {
                moveIdeaToTeam(idea.id);
                setMoveDialogOpen(false);
              }}
            >
              Move to Team
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </AppShell>
  );
}
