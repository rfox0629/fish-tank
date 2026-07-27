"use client";

import { ReactNode, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { DashboardShell } from "@/components/dashboard/rebuild/dashboard-shell";
import { DashboardTopBar } from "@/components/dashboard/rebuild/dashboard-top-bar";
import { LoadingState } from "@/components/state/loading-state";
import { WorkspaceScope } from "@/types/fish-tank";
import { useFishTank } from "@/hooks/use-fish-tank";

interface AppShellProps {
  title: string;
  subtitle: string;
  actions?: ReactNode;
  workspaceScope?: WorkspaceScope;
  searchQuery?: string;
  onSearchQueryChange?: (value: string) => void;
  view?: "list" | "board";
  onViewChange?: (value: "list" | "board") => void;
  children: ReactNode;
}

export function AppShell({
  title,
  subtitle,
  actions,
  workspaceScope,
  searchQuery,
  onSearchQueryChange,
  view,
  onViewChange,
  children,
}: AppShellProps) {
  const router = useRouter();
  const pathname = usePathname();
  const { currentUser, hydrated, personalWorkspace, teamWorkspace } = useFishTank();

  useEffect(() => {
    if (hydrated && !currentUser && pathname !== "/login") {
      router.replace("/login");
    }
  }, [currentUser, hydrated, pathname, router]);

  if (!hydrated || !currentUser) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] px-6 py-10">
        <div className="mx-auto max-w-4xl">
          <LoadingState title={!hydrated ? "Loading workspace" : "Redirecting to login"} />
        </div>
      </div>
    );
  }

  return (
    <DashboardShell
      topBar={
        <DashboardTopBar
          title={title}
          workspaceScope={workspaceScope}
          searchQuery={searchQuery}
          onSearchQueryChange={onSearchQueryChange}
          view={view}
          onViewChange={onViewChange}
          workspaceOptions={[
            ...(personalWorkspace
              ? [
                  {
                    id: personalWorkspace.id,
                    label: "My Ideas",
                  },
                ]
              : []),
            ...(teamWorkspace
              ? [
                  {
                    id: teamWorkspace.id,
                    label: "Team",
                  },
                ]
              : []),
          ]}
        />
      }
    >
      <section className="mb-4 flex flex-col gap-2 lg:flex-row lg:items-start lg:justify-between">
        <div className="min-w-0">
          <p className="max-w-3xl text-sm leading-6 text-[#64748B]">{subtitle}</p>
        </div>
        {actions ? <div className="flex flex-wrap items-center gap-3">{actions}</div> : null}
      </section>
      {children}
    </DashboardShell>
  );
}
