"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, CalendarRange } from "lucide-react";
import { AppShell } from "@/components/layout/app-shell";
import { LoadingState } from "@/components/state/loading-state";
import { useFishTank } from "@/hooks/use-fish-tank";
import { formatDate, formatRelativeDays } from "@/lib/format";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const filters = [
  { key: "all", label: "All active" },
  { key: "stale", label: "Stale" },
  { key: "due", label: "Due soon" },
  { key: "green", label: "Green score" },
  { key: "build", label: "Build candidates" },
] as const;

export default function WeeklyReviewPage() {
  const { state, hydrated } = useFishTank();
  const [filter, setFilter] = useState<(typeof filters)[number]["key"]>("all");
  const [currentTime] = useState(() => Date.now());

  if (!hydrated) {
    return (
      <AppShell
        title="Weekly review"
        subtitle="Review the portfolio with filters built for the decision rhythm, not generic browsing."
      >
        <LoadingState title="Loading weekly review" />
      </AppShell>
    );
  }

  const activeIdeas = state.ideas.filter((idea) => idea.status === "active");
  const scoresByIdea = Object.fromEntries(state.scores.map((score) => [score.idea_id, score]));

  const filteredIdeas = activeIdeas.filter((idea) => {
    const score = scoresByIdea[idea.id];
    const reviewedDays =
      idea.last_reviewed_at == null
        ? Infinity
        : (currentTime - new Date(idea.last_reviewed_at).getTime()) / (1000 * 60 * 60 * 24);
    const dueSoon =
      idea.next_action_due_at != null &&
      new Date(idea.next_action_due_at).getTime() <= currentTime + 7 * 24 * 60 * 60 * 1000;
    const buildCandidate = ["Score Review", "Validation", "Build"].includes(idea.current_stage);

    switch (filter) {
      case "stale":
        return reviewedDays >= 7;
      case "due":
        return dueSoon;
      case "green":
        return (score?.weighted_score ?? 0) >= 75;
      case "build":
        return buildCandidate;
      default:
        return true;
    }
  });

  return (
    <AppShell
      title="Weekly review"
      subtitle="Filter the active portfolio by urgency, score, and readiness so review time turns into decisions."
    >
      <div className="flex flex-wrap gap-3">
        {filters.map((item) => (
          <Button
            key={item.key}
            variant={filter === item.key ? "default" : "outline"}
            size="sm"
            className="rounded-full"
            onClick={() => setFilter(item.key)}
          >
            {item.label}
          </Button>
        ))}
      </div>

      <div className="mt-6 grid gap-4 xl:grid-cols-2">
        {filteredIdeas.map((idea) => (
          <Card key={idea.id}>
            <CardHeader className="flex flex-row items-start justify-between gap-4 border-b border-[#E2E8F0]">
              <div>
                <CardTitle>{idea.title}</CardTitle>
                <p className="mt-2 text-sm leading-6 text-[#64748B]">{idea.one_liner}</p>
              </div>
              <div className="rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1.5 text-sm font-medium text-[#0F172A]">
                {(scoresByIdea[idea.id]?.weighted_score ?? 0).toFixed(2)}
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-2 text-sm text-[#64748B]">
                <div>Stage: {idea.current_stage}</div>
                <div>Next action: {idea.next_action}</div>
                <div>Due: {formatRelativeDays(idea.next_action_due_at)}</div>
                <div>Reviewed: {formatDate(idea.last_reviewed_at)}</div>
              </div>
              <Link href={`/ideas/${idea.slug}`} className="inline-flex items-center gap-2 text-sm font-medium text-[#4F46E5]">
                Open idea
                <ArrowRight className="h-4 w-4" />
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredIdeas.length === 0 ? (
        <div className="mt-8">
          <div className="rounded-[28px] border border-dashed border-[#E2E8F0] bg-white px-8 py-14 text-center shadow-[0_16px_32px_-26px_rgba(15,23,42,0.26)]">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EEF2FF]">
              <CalendarRange className="h-6 w-6 text-[#4F46E5]" />
            </div>
            <h3 className="mt-5 text-xl font-semibold text-[#0F172A]">No ideas match this review filter</h3>
            <p className="mt-3 text-sm leading-7 text-[#64748B]">
              Try another filter to change the weekly review lens.
            </p>
          </div>
        </div>
      ) : null}
    </AppShell>
  );
}
