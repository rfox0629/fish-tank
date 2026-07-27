"use client";

import { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Archive, Lightbulb, Settings, Users } from "lucide-react";
import { cn } from "@/lib/utils";

interface DashboardShellProps {
  topBar: ReactNode;
  children: ReactNode;
}

const items = [
  { href: "/", label: "My Ideas", icon: Lightbulb, matches: ["/", "/ideas"] },
  { href: "/team", label: "Team", icon: Users },
  { href: "/archive", label: "Archive", icon: Archive },
  { href: "/settings", label: "Settings", icon: Settings },
];

export function DashboardShell({ topBar, children }: DashboardShellProps) {
  const pathname = usePathname();

  const isActive = (href: string, matches?: string[]) =>
    matches
      ? matches.some((match) => (match === "/" ? pathname === "/" : pathname.startsWith(match)))
      : pathname.startsWith(href);

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      <div className="flex min-h-screen">
        <aside className="hidden w-[220px] shrink-0 border-r border-[#E2E8F0] bg-white px-4 py-5 lg:flex lg:flex-col">
          <div className="flex items-center gap-3 rounded-2xl px-2 py-2">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#EEF2FF]">
              <div className="flex items-center gap-1">
                <span className="h-2.5 w-2.5 rounded-full bg-[#4F46E5]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#60A5FA]" />
              </div>
            </div>
            <div>
              <p className="text-sm font-semibold text-[#0F172A]">Fish Tank</p>
              <p className="text-xs text-[#64748B]">Internal workflow</p>
            </div>
          </div>

          <nav className="mt-8 flex w-full flex-col gap-2">
            {items.map((item) => {
              const active = isActive(item.href, item.matches);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 rounded-2xl border px-3 py-3 text-sm font-medium transition-colors",
                    active
                      ? "border-[#C7D2FE] bg-[#EEF2FF] text-[#3730A3]"
                      : "border-transparent bg-transparent text-[#64748B] hover:border-[#E2E8F0] hover:bg-[#F8FAFC] hover:text-[#0F172A]",
                  )}
                >
                  <div
                    className={cn(
                      "flex h-9 w-9 items-center justify-center rounded-xl",
                      active ? "bg-[#4F46E5] text-white" : "bg-[#F8FAFC] text-[#94A3B8]",
                    )}
                  >
                    <item.icon className="h-[18px] w-[18px]" />
                  </div>
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="mt-auto rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-3">
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#94A3B8]">Workflow</p>
            <p className="mt-1 text-sm text-[#64748B]">Capture ideas, move stages, keep momentum.</p>
          </div>
        </aside>

        <div className="min-w-0 flex-1">
          <div className="mx-auto flex min-h-screen w-full max-w-[1380px] flex-col px-4 py-4 sm:px-6 lg:px-8">
            {topBar}
            <nav className="mt-3 flex gap-2 overflow-x-auto pb-1 lg:hidden">
              {items.map((item) => {
                const active = isActive(item.href, item.matches);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "inline-flex shrink-0 items-center gap-2 rounded-xl border px-3 py-2 text-sm font-medium transition-colors",
                      active
                        ? "border-[#C7D2FE] bg-[#EEF2FF] text-[#3730A3]"
                        : "border-[#E2E8F0] bg-white text-[#64748B]",
                    )}
                  >
                    <item.icon className={cn("h-4 w-4", active ? "text-[#4F46E5]" : "text-[#94A3B8]")} />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>
            <main className="mt-5 flex-1">{children}</main>
          </div>
        </div>
      </div>
    </div>
  );
}
