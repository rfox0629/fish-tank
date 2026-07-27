"use client";

import { ShieldCheck } from "lucide-react";
import { AppShell } from "@/components/layout/app-shell";
import { LoadingState } from "@/components/state/loading-state";
import { useFishTank } from "@/hooks/use-fish-tank";
import { publicSupabaseReady } from "@/lib/env";
import { DEFAULT_SCORE_WEIGHTS } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function SettingsPage() {
  const { state, hydrated, currentUser, updateSetting, logout, workspacesById } = useFishTank();

  if (!hydrated) {
    return (
      <AppShell
        title="Settings"
        subtitle="Environment readiness, score weights, and role access for the standalone Fish Tank workspace."
      >
        <LoadingState title="Loading settings" />
      </AppShell>
    );
  }

  const weightsSetting = state.settings.find((setting) => setting.key === "score_weights");
  const weights = {
    ...DEFAULT_SCORE_WEIGHTS,
    ...(weightsSetting?.value ?? {}),
  } as Record<string, number>;
  const canEdit = currentUser?.role === "admin";
  const teamMembers = state.workspaceMembers.filter(
    (member) => workspacesById[member.workspace_id]?.type === "team",
  );

  return (
    <AppShell
      title="Settings"
      subtitle="Manage your account basics, see who is in Team, and keep Fish Tank ready for day-to-day use."
    >
      <div className="grid gap-6 xl:grid-cols-2">
        <Card>
          <CardHeader className="border-b border-[#E2E8F0]">
            <CardTitle>Account basics</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="rounded-[24px] border border-[#E2E8F0] bg-[#F8FAFC] p-4">
              <div className="text-sm font-medium text-[#0F172A]">Name</div>
              <div className="mt-2 text-sm text-[#64748B]">{currentUser?.full_name ?? "Unknown user"}</div>
            </div>
            <div className="rounded-[24px] border border-[#E2E8F0] bg-[#F8FAFC] p-4">
              <div className="text-sm font-medium text-[#0F172A]">Email</div>
              <div className="mt-2 text-sm text-[#64748B]">{currentUser?.email ?? "No email"}</div>
            </div>
            <div className="rounded-[24px] border border-[#E2E8F0] bg-[#F8FAFC] p-4">
              <div className="text-sm font-medium text-[#0F172A]">Role</div>
              <div className="mt-2 text-sm text-[#64748B]">{currentUser?.role ?? "editor"}</div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="border-b border-[#E2E8F0]">
            <CardTitle>Team members</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {teamMembers.map((member) => (
              <div key={member.id} className="rounded-[24px] border border-[#E2E8F0] bg-[#F8FAFC] p-4">
                <div className="flex items-center gap-3">
                  <ShieldCheck className="h-4 w-4 text-[#4F46E5]" />
                  <div>
                    <div className="text-sm font-medium text-[#0F172A]">
                      {state.profiles.find((profile) => profile.id === member.user_id)?.full_name ?? "Unknown member"}
                    </div>
                    <div className="text-sm text-[#64748B]">{member.role} in Team workspace</div>
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <Card className="mt-8">
        <CardHeader className="border-b border-[#E2E8F0]">
          <CardTitle>Environment readiness</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="rounded-[24px] border border-[#E2E8F0] bg-[#F8FAFC] p-4">
            <div className="text-sm font-medium text-[#0F172A]">Public Supabase vars</div>
            <div className="mt-2 text-sm text-[#64748B]">{publicSupabaseReady ? "Configured" : "Missing"}</div>
          </div>
          <div className="rounded-[24px] border border-[#E2E8F0] bg-[#F8FAFC] p-4">
            <div className="text-sm font-medium text-[#0F172A]">Service role key</div>
            <div className="mt-2 text-sm text-[#64748B]">
              Server-side only. Configure it locally and in Vercel, but never expose it to the browser.
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="mt-8">
        <CardHeader className="border-b border-[#E2E8F0]">
          <CardTitle>Score weights</CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {Object.entries(weights).map(([key, value]) => (
              <div key={key} className="grid gap-2">
                <Label htmlFor={key}>{key.replaceAll("_", " ")}</Label>
                <Input id={key} value={String(value)} disabled />
              </div>
            ))}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm text-[#64748B]">
              Only admins can update protected application settings in the real Supabase-backed version.
            </p>
            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                disabled={!canEdit}
                onClick={() =>
                  updateSetting("score_weights", DEFAULT_SCORE_WEIGHTS as unknown as Record<string, unknown>)
                }
              >
                Reset to default weights
              </Button>
              <Button variant="outline" onClick={() => logout()}>
                Sign out
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </AppShell>
  );
}
