"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { STAGES } from "@/lib/constants";
import { formatRelativeDays } from "@/lib/format";
import { Idea, Profile, StageName } from "@/types/fish-tank";
import { Card, CardContent } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface IdeaCardProps {
  idea: Idea;
  owner: Profile | null;
  weightedScore?: number;
  decisionColor?: "green" | "yellow" | "red";
  onMoveStage: (ideaId: string, stage: StageName) => void;
}

const decisionClasses = {
  green: "border-emerald-200 bg-emerald-50 text-emerald-700",
  yellow: "border-amber-200 bg-amber-50 text-amber-700",
  red: "border-rose-200 bg-rose-50 text-rose-700",
} as const;

export function IdeaCard({
  idea,
  owner,
  weightedScore = 0,
  decisionColor = "red",
  onMoveStage,
}: IdeaCardProps) {
  return (
    <Card>
      <CardContent className="space-y-3 p-3.5">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0 flex-1">
            <Link href={`/ideas/${idea.slug}`} className="group inline-flex items-center gap-2">
              <h3 className="truncate text-sm font-medium text-[#0F172A] transition-colors group-hover:text-primary">
                {idea.title}
              </h3>
              <ArrowRight className="h-3.5 w-3.5 text-[#94A3B8] transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
          <div
            className={`rounded-full border px-2 py-0.5 text-[10px] font-medium ${decisionClasses[decisionColor]}`}
          >
            {weightedScore.toFixed(0)}
          </div>
        </div>

        <div className="space-y-1 text-xs text-[#64748B]">
          {owner?.full_name ? <div>{owner.full_name}</div> : null}
          {idea.next_action_due_at ? <div>{formatRelativeDays(idea.next_action_due_at)}</div> : null}
        </div>

        <Select value={idea.current_stage} onValueChange={(value) => onMoveStage(idea.id, value as StageName)}>
          <SelectTrigger className="h-8 w-full rounded-xl border-border bg-white px-3 text-xs text-[#0F172A]">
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
      </CardContent>
    </Card>
  );
}
