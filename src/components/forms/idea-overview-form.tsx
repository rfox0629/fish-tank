"use client";

import { useState } from "react";
import { Idea, Profile } from "@/types/fish-tank";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

interface IdeaOverviewFormProps {
  idea: Idea;
  profiles: Profile[];
  onSave: (
    input: Partial<Idea> & {
      id: string;
    },
  ) => void;
}

export function IdeaOverviewForm({ idea, profiles, onSave }: IdeaOverviewFormProps) {
  const [form, setForm] = useState({
    title: idea.title,
    one_liner: idea.one_liner,
    description: idea.description,
    source: idea.source,
    priority: idea.priority,
    tags: idea.tags.join(", "),
    owner_profile_id: idea.owner_profile_id ?? "none",
    secondary_owner_profile_id: idea.secondary_owner_profile_id ?? "none",
  });

  return (
    <Card className="rounded-2xl border-border bg-white shadow-sm">
      <CardHeader>
        <CardTitle className="text-[#0F172A]">Overview</CardTitle>
      </CardHeader>
      <CardContent>
        <form
          className="grid gap-5"
          onSubmit={(event) => {
            event.preventDefault();
            onSave({
              id: idea.id,
              title: form.title,
              one_liner: form.one_liner,
              description: form.description,
              source: form.source,
              priority: form.priority,
              tags: form.tags.split(",").map((tag) => tag.trim()).filter(Boolean),
              owner_profile_id: form.owner_profile_id === "none" ? null : form.owner_profile_id,
              secondary_owner_profile_id:
                form.secondary_owner_profile_id === "none" ? null : form.secondary_owner_profile_id,
            });
          }}
        >
          <div className="grid gap-2">
            <Label htmlFor="overview-title">Title</Label>
            <Input
              id="overview-title"
              value={form.title}
              onChange={(event) => setForm((current) => ({ ...current, title: event.target.value }))}
            />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="overview-one-liner">One-liner</Label>
            <Input
              id="overview-one-liner"
              value={form.one_liner}
              onChange={(event) => setForm((current) => ({ ...current, one_liner: event.target.value }))}
            />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="overview-description">Description</Label>
            <Textarea
              id="overview-description"
              value={form.description}
              onChange={(event) => setForm((current) => ({ ...current, description: event.target.value }))}
              className="min-h-36"
            />
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <div className="grid gap-2">
              <Label htmlFor="overview-source">Source</Label>
              <Input
                id="overview-source"
                value={form.source}
                onChange={(event) => setForm((current) => ({ ...current, source: event.target.value }))}
              />
            </div>
            <div className="grid gap-2">
              <Label>Priority</Label>
              <Select
                value={form.priority}
                onValueChange={(value) => setForm((current) => ({ ...current, priority: value as Idea["priority"] }))}
              >
                <SelectTrigger className="w-full border-border bg-white text-[#0F172A]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="low">Low</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <div className="grid gap-2">
              <Label>Primary owner</Label>
              <Select
                value={form.owner_profile_id}
                onValueChange={(value) => setForm((current) => ({ ...current, owner_profile_id: value ?? "none" }))}
              >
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
              <Label>Secondary owner</Label>
              <Select
                value={form.secondary_owner_profile_id}
                onValueChange={(value) =>
                  setForm((current) => ({
                    ...current,
                    secondary_owner_profile_id: value ?? "none",
                  }))
                }
              >
                <SelectTrigger className="w-full border-border bg-white text-[#0F172A]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">None</SelectItem>
                  {profiles.map((profile) => (
                    <SelectItem key={profile.id} value={profile.id}>
                      {profile.full_name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid gap-2">
            <Label htmlFor="overview-tags">Tags</Label>
            <Input
              id="overview-tags"
              value={form.tags}
              onChange={(event) => setForm((current) => ({ ...current, tags: event.target.value }))}
              placeholder="ai, operations, monetization"
            />
          </div>

          <div className="flex justify-end">
            <Button type="submit">Save overview</Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
