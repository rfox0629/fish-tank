"use client";

import { Archive, RefreshCcw } from "lucide-react";
import { STAGES } from "@/lib/constants";
import { formatDate } from "@/lib/format";
import { Idea, Profile, StageName } from "@/types/fish-tank";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface IdeaHeaderProps {
  idea: Idea;
  owner: Profile | null;
  secondaryOwner: Profile | null;
  workspaceLabel?: string;
  showMoveToTeam?: boolean;
  onMoveStage: (ideaId: string, stage: StageName) => void;
  onArchive: (ideaId: string) => void;
  onRestore?: (ideaId: string) => void;
  onMoveToTeam?: (ideaId: string) => void;
}

export function IdeaHeader({
  idea,
  owner,
  secondaryOwner,
  workspaceLabel,
  showMoveToTeam = false,
  onMoveStage,
  onArchive,
  onRestore,
  onMoveToTeam,
}: IdeaHeaderProps) {
  return (
    <div className="grid gap-5 rounded-[28px] border border-[#E2E8F0] bg-white p-5 shadow-[0_16px_32px_-26px_rgba(15,23,42,0.26)] lg:grid-cols-[minmax(0,1fr)_280px] lg:items-start">
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-[0.14em] text-[#64748B]">
          <span className="rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1">{idea.current_stage}</span>
          <span className="rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1">{idea.priority} priority</span>
          {workspaceLabel ? (
            <span className="rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1">{workspaceLabel}</span>
          ) : null}
          <span>Reviewed {formatDate(idea.last_reviewed_at)}</span>
        </div>
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-[#0F172A] sm:text-3xl">{idea.title}</h1>
          {idea.description ? (
            <p className="mt-2 max-w-3xl text-sm leading-7 text-[#64748B]">{idea.description}</p>
          ) : null}
        </div>
        <div className="flex flex-wrap gap-6 text-sm text-[#64748B]">
          <div>
            <div className="text-xs uppercase tracking-[0.14em]">Primary owner</div>
            <div className="mt-1 text-[#0F172A]">{owner?.full_name ?? "Unassigned"}</div>
          </div>
          <div>
            <div className="text-xs uppercase tracking-[0.14em]">Secondary owner</div>
            <div className="mt-1 text-[#0F172A]">{secondaryOwner?.full_name ?? "None"}</div>
          </div>
          <div>
            <div className="text-xs uppercase tracking-[0.14em]">Source</div>
            <div className="mt-1 text-[#0F172A]">{idea.source || "Not recorded"}</div>
          </div>
        </div>
      </div>

      <div className="grid gap-3">
        <Select value={idea.current_stage} onValueChange={(value) => onMoveStage(idea.id, value as StageName)}>
          <SelectTrigger className="w-full border-border bg-white text-[#0F172A]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {STAGES.map((stage) => (
              <SelectItem key={stage} value={stage}>
                {stage}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {idea.status === "archived" ? (
          <Button variant="outline" onClick={() => onRestore?.(idea.id)}>
            <RefreshCcw className="h-4 w-4" />
            Restore idea
          </Button>
        ) : (
          <>
            {showMoveToTeam ? (
              <Button variant="outline" onClick={() => onMoveToTeam?.(idea.id)}>
                Move to Team
              </Button>
            ) : null}
            <Button variant="outline" onClick={() => onArchive(idea.id)}>
              <Archive className="h-4 w-4" />
              Archive idea
            </Button>
          </>
        )}
      </div>
    </div>
  );
}
