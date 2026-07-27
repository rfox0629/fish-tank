import { Idea, IdeaScore, Profile, StageName } from "@/types/fish-tank";
import { IdeaCard } from "@/components/ideas/idea-card";

type StageIdea = Idea & {
  score?: IdeaScore;
};

interface StageColumnProps {
  stage: StageName;
  ideas: StageIdea[];
  profilesById: Record<string, Profile>;
  onMoveStage: (ideaId: string, stage: StageName) => void;
}

export function StageColumn({ stage, ideas, profilesById, onMoveStage }: StageColumnProps) {
  return (
    <section className="min-w-[260px] rounded-2xl border border-border bg-white p-3 shadow-sm">
      <div className="mb-3 border-b border-border pb-3">
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-sm font-semibold text-foreground">{stage}</h3>
          <span className="rounded-full border border-border bg-slate-50 px-2 py-0.5 text-[11px] text-muted-foreground">
            {ideas.length}
          </span>
        </div>
      </div>

      <div className="space-y-2.5">
        {ideas.length === 0 ? (
          <div className="rounded-xl border border-dashed border-border bg-slate-50 px-3 py-6 text-center text-sm text-muted-foreground">
            No ideas in this stage yet.
          </div>
        ) : (
          ideas.map((idea) => (
            <IdeaCard
              key={idea.id}
              idea={idea}
              owner={idea.owner_profile_id ? profilesById[idea.owner_profile_id] ?? null : null}
              weightedScore={idea.score?.weighted_score}
              decisionColor={idea.score?.decision_color}
              onMoveStage={onMoveStage}
            />
          ))
        )}
      </div>
    </section>
  );
}
