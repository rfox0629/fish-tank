"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Clock3, KanbanSquare, ListTodo } from "lucide-react";
import { PipelineBoard } from "@/components/ideas/pipeline-board";
import { ACTIVE_STAGES } from "@/lib/constants";
import { Idea, IdeaScore, Profile, StageName } from "@/types/fish-tank";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const scoreTone = (score: number) =>
  score >= 75
    ? "border-emerald-200 bg-emerald-50 text-emerald-700"
    : score >= 50
      ? "border-amber-200 bg-amber-50 text-amber-700"
      : "border-rose-200 bg-rose-50 text-rose-700";

const formatCompactDue = (value: string | null | undefined, currentTime: number) => {
  if (!value) {
    return "No due";
  }

  const diffMs = new Date(value).getTime() - currentTime;
  const diffDays = Math.ceil(diffMs / (1000 * 60 * 60 * 24));

  if (diffDays === 0) {
    return "Today";
  }

  if (diffDays < 0) {
    return `${Math.abs(diffDays)}d late`;
  }

  return `${diffDays}d`;
};

const scoreLabel = (score: number) => `${score.toFixed(0)}`;

interface WorkspaceIdeasViewProps {
  ideas: Idea[];
  profilesById: Record<string, Profile>;
  scoresByIdea: Record<string, IdeaScore | undefined>;
  onMoveStage: (ideaId: string, stage: StageName) => void;
  title: string;
  description: string;
  view: "list" | "board";
  searchQuery: string;
}

export function WorkspaceIdeasView({
  ideas,
  profilesById,
  scoresByIdea,
  onMoveStage,
  title,
  description,
  view,
  searchQuery,
}: WorkspaceIdeasViewProps) {
  const [currentTime] = useState(() => Date.now());
  const router = useRouter();
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredIdeas = ideas.filter((idea) => {
    if (!normalizedQuery) {
      return true;
    }

    const ownerName = profilesById[idea.owner_profile_id ?? ""]?.full_name ?? "";
    return [idea.title, idea.one_liner, idea.current_stage, ownerName]
      .join(" ")
      .toLowerCase()
      .includes(normalizedQuery);
  });

  const dueSoonCount = filteredIdeas.filter((idea) => {
    if (!idea.next_action_due_at) {
      return false;
    }
    return new Date(idea.next_action_due_at).getTime() <= currentTime + 7 * 24 * 60 * 60 * 1000;
  }).length;
  const buildCount = filteredIdeas.filter((idea) => ["Validation", "Build"].includes(idea.current_stage)).length;
  const sortedIdeas = [...filteredIdeas].sort((a, b) => {
    const dueA = a.next_action_due_at ? new Date(a.next_action_due_at).getTime() : Number.MAX_SAFE_INTEGER;
    const dueB = b.next_action_due_at ? new Date(b.next_action_due_at).getTime() : Number.MAX_SAFE_INTEGER;
    if (dueA !== dueB) {
      return dueA - dueB;
    }
    return new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime();
  });

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-1.5 overflow-x-auto whitespace-nowrap">
          <div className="inline-flex items-center gap-1 rounded-full border border-[#E2E8F0] bg-white px-2.5 py-1 text-[11px] text-[#64748B]">
            <ListTodo className="h-4 w-4 text-[#4F46E5]" />
            <span>{filteredIdeas.length} ideas</span>
          </div>
          <div className="inline-flex items-center gap-1 rounded-full border border-[#E2E8F0] bg-white px-2.5 py-1 text-[11px] text-[#64748B]">
            <Clock3 className="h-3.5 w-3.5 text-[#4F46E5]" />
            <span>{dueSoonCount} due soon</span>
          </div>
          <div className="inline-flex items-center gap-1 rounded-full border border-[#E2E8F0] bg-white px-2.5 py-1 text-[11px] text-[#64748B]">
            <KanbanSquare className="h-3.5 w-3.5 text-[#4F46E5]" />
            <span>{buildCount} in validation or build</span>
          </div>
      </div>

      {view === "list" ? (
        <div className="overflow-hidden rounded-[24px] border border-[#E2E8F0] bg-white shadow-[0_16px_32px_-26px_rgba(15,23,42,0.26)]">
          <div className="flex items-center justify-between gap-4 border-b border-[#E2E8F0] px-4 py-3 sm:px-5 sm:py-4">
            <div>
              <h2 className="text-[15px] font-semibold text-[#0F172A]">{title}</h2>
              <p className="mt-1 text-[13px] leading-5 text-[#64748B] sm:text-sm">{description}</p>
            </div>
          </div>

          <div className="divide-y divide-[#E2E8F0] md:hidden">
            {sortedIdeas.map((idea) => {
              const score = scoresByIdea[idea.id]?.weighted_score ?? 0;

              return (
                <button
                  key={idea.id}
                  type="button"
                  onClick={() => router.push(`/ideas/${idea.slug}`)}
                  className="w-full space-y-2.5 px-4 py-3 text-left transition-colors hover:bg-[#F8FAFC]"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="truncate text-sm font-semibold text-[#0F172A]">{idea.title}</div>
                      <div className="mt-0.5 line-clamp-2 text-[13px] leading-5 text-[#64748B]">
                        {idea.one_liner || "No summary added yet."}
                      </div>
                    </div>
                    <span
                      className={`inline-flex shrink-0 items-center justify-center rounded-full border px-2 py-0.5 text-[10px] font-medium ${scoreTone(score)}`}
                    >
                      {scoreLabel(score)}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-[11px] text-[#64748B]">
                    <div className="min-w-0">
                      <div className="text-[10px] uppercase tracking-[0.12em] text-[#94A3B8]">Owner</div>
                      <div className="mt-0.5 truncate">
                        {profilesById[idea.owner_profile_id ?? ""]?.full_name ?? "Unassigned"}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-[10px] uppercase tracking-[0.12em] text-[#94A3B8]">Due</div>
                      <div className="mt-0.5">{formatCompactDue(idea.next_action_due_at, currentTime)}</div>
                    </div>
                  </div>

                  <div onClick={(event) => event.stopPropagation()}>
                    <Select value={idea.current_stage} onValueChange={(value) => onMoveStage(idea.id, value as StageName)}>
                      <SelectTrigger
                        size="sm"
                        className="h-7 w-full rounded-lg border-[#E2E8F0] bg-[#F8FAFC] px-2.5 text-[12px] font-medium text-[#475569] shadow-none"
                      >
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {ACTIVE_STAGES.map((stage) => (
                          <SelectItem key={stage} value={stage}>
                            {stage}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="hidden md:block">
            <Table className="table-fixed">
              <TableHeader>
                <TableRow className="border-[#E2E8F0] hover:bg-transparent">
                  <TableHead className="h-10 w-[48%] px-4 text-[11px] font-medium uppercase tracking-[0.14em] text-[#94A3B8]">
                    Idea
                  </TableHead>
                  <TableHead className="w-[26%] px-2 text-[11px] font-medium uppercase tracking-[0.14em] text-[#94A3B8]">
                    Stage
                  </TableHead>
                  <TableHead className="w-[14%] px-2 text-[11px] font-medium uppercase tracking-[0.14em] text-[#94A3B8]">
                    Owner
                  </TableHead>
                  <TableHead className="w-[12%] px-4 text-[11px] font-medium uppercase tracking-[0.14em] text-[#94A3B8] text-right">
                    Score
                  </TableHead>
                  <TableHead className="hidden w-[12%] px-4 text-[11px] font-medium uppercase tracking-[0.14em] text-[#94A3B8] text-right xl:table-cell">
                    Due
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {sortedIdeas.map((idea) => (
                  <TableRow
                    key={idea.id}
                    className="cursor-pointer border-[#E2E8F0] hover:bg-[#F8FAFC]/90"
                    onClick={() => router.push(`/ideas/${idea.slug}`)}
                  >
                    <TableCell className="px-4 py-3 whitespace-normal align-top">
                      <div className="text-sm font-semibold text-[#0F172A]">{idea.title}</div>
                      <div className="mt-1 max-w-[52ch] truncate text-[13px] leading-5 text-[#64748B]">
                        {idea.one_liner || "No summary added yet."}
                      </div>
                    </TableCell>
                    <TableCell className="px-2 py-3 align-middle">
                      <Select value={idea.current_stage} onValueChange={(value) => onMoveStage(idea.id, value as StageName)}>
                        <SelectTrigger
                          size="sm"
                          className="h-8 w-full min-w-0 max-w-[170px] rounded-lg border-transparent bg-[#F8FAFC] px-2.5 text-[12px] font-medium text-[#475569] shadow-none hover:border-[#E2E8F0]"
                          onClick={(event) => event.stopPropagation()}
                        >
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {ACTIVE_STAGES.map((stage) => (
                            <SelectItem key={stage} value={stage}>
                              {stage}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </TableCell>
                    <TableCell className="px-2 py-3 text-[13px] text-[#64748B] align-middle">
                      <span className="block truncate">{profilesById[idea.owner_profile_id ?? ""]?.full_name ?? "Unassigned"}</span>
                    </TableCell>
                    <TableCell className="px-4 py-3 text-right align-middle">
                      <span
                        className={`inline-flex min-w-[46px] items-center justify-center rounded-full border px-2 py-0.5 text-[10px] font-medium ${scoreTone(scoresByIdea[idea.id]?.weighted_score ?? 0)}`}
                      >
                        {scoreLabel(scoresByIdea[idea.id]?.weighted_score ?? 0)}
                      </span>
                    </TableCell>
                    <TableCell className="hidden px-4 py-3 text-right text-[13px] text-[#64748B] align-middle xl:table-cell">
                      {formatCompactDue(idea.next_action_due_at, currentTime)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {sortedIdeas.length === 0 ? (
            <div className="px-5 py-14 text-center">
              <p className="text-base font-medium text-[#0F172A]">No ideas here yet</p>
              <p className="mt-2 text-sm text-[#64748B]">Create or move an idea to start filling this workspace.</p>
            </div>
          ) : null}
        </div>
      ) : (
        <PipelineBoard
          ideas={sortedIdeas}
          scoresByIdea={scoresByIdea}
          profilesById={profilesById}
          onMoveStage={onMoveStage}
        />
      )}
    </div>
  );
}
