"use client";

import { useState } from "react";
import { formatRelativeDays } from "@/lib/format";
import { Idea, Profile } from "@/types/fish-tank";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface NextActionCardProps {
  idea: Idea;
  profiles: Profile[];
  onSave: (input: {
    id: string;
    next_action: string;
    next_action_owner_profile_id: string | null;
    next_action_due_at: string | null;
    last_reviewed_at: string;
  }) => void;
}

export function NextActionCard({ idea, profiles, onSave }: NextActionCardProps) {
  const [nextAction, setNextAction] = useState(idea.next_action);
  const [ownerId, setOwnerId] = useState(idea.next_action_owner_profile_id ?? "none");
  const [dueAt, setDueAt] = useState(idea.next_action_due_at?.slice(0, 10) ?? "");

  return (
    <Card className="rounded-2xl border-border bg-white shadow-sm">
      <CardHeader>
        <CardTitle className="text-[#0F172A]">Next action</CardTitle>
      </CardHeader>
      <CardContent className="space-y-5">
        <div className="rounded-xl border border-border bg-slate-50 px-4 py-3 text-sm text-[#64748B]">
          {formatRelativeDays(idea.next_action_due_at)}
        </div>

        <div className="grid gap-2">
          <Label htmlFor="next-action">Action</Label>
          <Input id="next-action" value={nextAction} onChange={(event) => setNextAction(event.target.value)} />
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <div className="grid gap-2">
            <Label>Owner</Label>
            <Select value={ownerId} onValueChange={(value) => setOwnerId(value ?? "none")}>
              <SelectTrigger className="w-full border-border bg-white text-[#0F172A]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="none">Unassigned</SelectItem>
                {profiles.map((profile) => (
                  <SelectItem key={profile.id} value={profile.id}>
                    {profile.full_name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="grid gap-2">
            <Label htmlFor="next-action-due">Due date</Label>
            <Input
              id="next-action-due"
              type="date"
              value={dueAt}
              onChange={(event) => setDueAt(event.target.value)}
            />
          </div>
        </div>

        <div className="flex justify-end">
          <Button
            onClick={() =>
              onSave({
                id: idea.id,
                next_action: nextAction,
                next_action_owner_profile_id: ownerId === "none" ? null : ownerId,
                next_action_due_at: dueAt ? new Date(`${dueAt}T12:00:00`).toISOString() : null,
                last_reviewed_at: new Date().toISOString(),
              })
            }
          >
            Save next action
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
