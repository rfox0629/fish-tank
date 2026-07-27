import { ACTIVE_STAGES } from "@/lib/constants";
import { Idea, IdeaScore, Profile, StageName } from "@/types/fish-tank";
import { StageColumn } from "@/components/ideas/stage-column";

interface PipelineBoardProps {
  ideas: Idea[];
  scoresByIdea: Record<string, IdeaScore | undefined>;
  profilesById: Record<string, Profile>;
  onMoveStage: (ideaId: string, stage: StageName) => void;
}

export function PipelineBoard({ ideas, scoresByIdea, profilesById, onMoveStage }: PipelineBoardProps) {
  return (
    <div className="overflow-x-auto pb-4">
      <div className="flex min-w-max gap-4">
        {ACTIVE_STAGES.map((stage) => (
          <StageColumn
            key={stage}
            stage={stage}
            ideas={ideas
              .filter((idea) => idea.current_stage === stage && idea.status === "active")
              .map((idea) => ({ ...idea, score: scoresByIdea[idea.id] }))}
            profilesById={profilesById}
            onMoveStage={onMoveStage}
          />
        ))}
      </div>
    </div>
  );
}
