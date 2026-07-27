"use client";

import { useMemo, useState } from "react";
import { DECISION_COPY } from "@/lib/constants";
import { IdeaScore } from "@/types/fish-tank";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

interface ScorePanelProps {
  score: IdeaScore;
  onSave: (score: IdeaScore) => void;
}

export function ScorePanel({ score, onSave }: ScorePanelProps) {
  const [form, setForm] = useState(score);

  const colorClass = useMemo(() => {
    switch (score.decision_color) {
      case "green":
        return "border-emerald-200 bg-emerald-50 text-emerald-900";
      case "yellow":
        return "border-amber-200 bg-amber-50 text-amber-900";
      default:
        return "border-rose-200 bg-rose-50 text-rose-900";
    }
  }, [score.decision_color]);

  const fields = [
    { key: "pain_score", label: "Pain score" },
    { key: "market_score", label: "Market score" },
    { key: "speed_to_revenue_score", label: "Speed to revenue" },
    { key: "advantage_score", label: "Advantage score" },
    { key: "complexity_score", label: "Complexity score" },
    { key: "strategic_fit_score", label: "Strategic fit" },
  ] as const;

  return (
    <Card className="rounded-2xl border-border bg-white shadow-sm xl:sticky xl:top-24">
      <CardHeader>
        <CardTitle className="text-[#0F172A]">Score</CardTitle>
      </CardHeader>
      <CardContent className="space-y-5">
        <div className={`rounded-xl border px-4 py-5 ${colorClass}`}>
          <div className="text-xs uppercase tracking-[0.18em]">Weighted score</div>
          <div className="mt-2 text-4xl font-semibold">{score.weighted_score.toFixed(2)}</div>
          <p className="mt-3 text-sm leading-6">{DECISION_COPY[score.decision_color]}</p>
        </div>

        <div className="grid gap-4">
          {fields.map((field) => (
            <div key={field.key} className="grid gap-2">
              <Label htmlFor={field.key}>{field.label}</Label>
              <Input
                id={field.key}
                type="number"
                min={0}
                max={100}
                value={form[field.key]}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    [field.key]: Number(event.target.value),
                  }))
                }
              />
            </div>
          ))}
        </div>

        <div className="grid gap-2">
          <Label htmlFor="score-notes">Notes</Label>
          <Textarea
            id="score-notes"
            value={form.notes}
            onChange={(event) => setForm((current) => ({ ...current, notes: event.target.value }))}
            className="min-h-32"
          />
        </div>

        <Button className="w-full" onClick={() => onSave(form)}>
          Save score
        </Button>
      </CardContent>
    </Card>
  );
}
