"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ChevronDown, Plus, Search } from "lucide-react";
import { useFishTank } from "@/hooks/use-fish-tank";
import { ACTIVE_STAGES } from "@/lib/constants";
import { initials } from "@/lib/format";
import { StageName, WorkspaceScope } from "@/types/fish-tank";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

interface DashboardTopBarProps {
  title?: string;
  workspaceScope?: WorkspaceScope;
  searchQuery?: string;
  onSearchQueryChange?: (value: string) => void;
  view?: "list" | "board";
  onViewChange?: (value: "list" | "board") => void;
  workspaceOptions?: { id: string; label: string }[];
}

export function DashboardTopBar({
  title = "Ideas",
  workspaceScope,
  searchQuery,
  onSearchQueryChange,
  view,
  onViewChange,
  workspaceOptions = [],
}: DashboardTopBarProps) {
  const router = useRouter();
  const pathname = usePathname();
  const { currentUser, createIdea, personalWorkspace, teamWorkspace } = useFishTank();
  const [open, setOpen] = useState(false);
  const [ideaTitle, setIdeaTitle] = useState("");
  const [oneLiner, setOneLiner] = useState("");
  const [description, setDescription] = useState("");
  const [stage, setStage] = useState<StageName>("Idea");
  const [workspaceId, setWorkspaceId] = useState("");

  const defaultWorkspaceId = useMemo(() => {
    if (workspaceScope === "team") {
      return teamWorkspace?.id ?? workspaceOptions[0]?.id ?? "";
    }
    return personalWorkspace?.id ?? workspaceOptions[0]?.id ?? "";
  }, [personalWorkspace?.id, teamWorkspace?.id, workspaceOptions, workspaceScope]);

  useEffect(() => {
    const openCapture = () => setOpen(true);
    window.addEventListener("fish-tank:capture-idea", openCapture);
    return () => window.removeEventListener("fish-tank:capture-idea", openCapture);
  }, []);

  const handleCreate = () => {
    if (!ideaTitle.trim()) {
      return;
    }

    const slug = createIdea({
      title: ideaTitle.trim(),
      one_liner: oneLiner.trim(),
      description: description.trim(),
      source: workspaceScope === "team" ? "Team capture" : "Personal capture",
      current_stage: stage,
      workspace_id: workspaceId || defaultWorkspaceId || undefined,
    });

    setIdeaTitle("");
    setOneLiner("");
    setDescription("");
    setStage("Idea");
    setOpen(false);
    router.push(`/ideas/${slug}`);
  };

  return (
    <header className="w-full border-b border-[#E2E8F0] bg-white">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-2.5 px-3 py-3 sm:px-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex min-w-0 items-center gap-3">
          <div className="min-w-0">
            <h1 className="text-xl font-semibold text-[#111827]">{title}</h1>
          </div>

          {onSearchQueryChange ? (
            <div className="relative hidden min-w-[260px] flex-1 lg:block">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#94A3B8]" />
              <Input
                value={searchQuery ?? ""}
                onChange={(event) => onSearchQueryChange(event.target.value)}
                placeholder={`Search ${title.toLowerCase()}`}
                className="h-9 rounded-xl border-[#E2E8F0] bg-[#F8FAFC] pl-9"
              />
            </div>
          ) : null}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {onSearchQueryChange ? (
            <div className="relative w-full min-w-0 lg:hidden">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#94A3B8]" />
              <Input
                value={searchQuery ?? ""}
                onChange={(event) => onSearchQueryChange(event.target.value)}
                placeholder={`Search ${title.toLowerCase()}`}
                className="h-8 rounded-xl border-[#E2E8F0] bg-[#F8FAFC] pl-9 text-sm"
              />
            </div>
          ) : null}

          {view && onViewChange ? (
            <div className="inline-flex rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-0.5">
              {(["list", "board"] as const).map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => onViewChange(item)}
                  className={
                    view === item
                      ? "rounded-[10px] bg-white px-3 py-1.5 text-sm font-medium text-[#0F172A] shadow-sm"
                      : "rounded-[10px] px-3 py-1.5 text-sm text-[#64748B]"
                  }
                >
                  {item === "list" ? "List" : "Board"}
                </button>
              ))}
            </div>
          ) : null}

          <Dialog
            open={open}
            onOpenChange={(nextOpen) => {
              setOpen(nextOpen);
              if (nextOpen) {
                setWorkspaceId(defaultWorkspaceId);
              }
            }}
          >
            <DialogTrigger
              render={
                <Button className="h-8 rounded-xl bg-indigo-600 px-3 text-sm font-medium text-white hover:bg-indigo-700 sm:h-9 sm:px-3.5" />
              }
            >
              <Plus className="h-4 w-4" />
              Capture Idea
            </DialogTrigger>
            <DialogContent className="sm:max-w-xl">
              <DialogHeader>
                <DialogTitle>Capture idea</DialogTitle>
                <DialogDescription>
                  Add a new idea to the right workspace and start moving it immediately.
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="idea-title">Title</Label>
                  <Input
                    id="idea-title"
                    value={ideaTitle}
                    onChange={(event) => setIdeaTitle(event.target.value)}
                    placeholder="Revenue ops assistant for field teams"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="idea-one-liner">One-liner</Label>
                  <Input
                    id="idea-one-liner"
                    value={oneLiner}
                    onChange={(event) => setOneLiner(event.target.value)}
                    placeholder="What is the simplest version of the idea?"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="idea-description">Description</Label>
                  <Textarea
                    id="idea-description"
                    value={description}
                    onChange={(event) => setDescription(event.target.value)}
                    placeholder="Add any extra context, notes, or early assumptions."
                    className="min-h-[110px]"
                  />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label>Starting stage</Label>
                    <Select value={stage} onValueChange={(value) => setStage(value as StageName)}>
                      <SelectTrigger className="w-full">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {ACTIVE_STAGES.map((item) => (
                          <SelectItem key={item} value={item}>
                            {item}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Workspace</Label>
                    <Select value={workspaceId} onValueChange={(value) => setWorkspaceId(value ?? "")}>
                      <SelectTrigger className="w-full">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {workspaceOptions.map((option) => (
                          <SelectItem key={option.id} value={option.id}>
                            {option.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              <DialogFooter>
                <Button variant="outline" onClick={() => setOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleCreate}>Create idea</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          {currentUser ? (
            <Link
              href={pathname === "/settings" ? "/settings" : "/settings"}
              className="flex items-center gap-2 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-2 py-1 transition-colors hover:bg-white"
            >
              <Avatar size="sm" className="h-6 w-6">
                <AvatarFallback>{initials(currentUser.full_name)}</AvatarFallback>
              </Avatar>
              <span className="text-sm text-[#334155]">{currentUser.full_name}</span>
              <ChevronDown className="h-4 w-4 text-[#94A3B8]" />
            </Link>
          ) : null}
        </div>
      </div>
    </header>
  );
}
