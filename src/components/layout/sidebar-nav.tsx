"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Archive, LayoutDashboard, Lightbulb, LogIn, Settings, Target } from "lucide-react";
import { cn } from "@/lib/utils";

const items = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/ideas", label: "Ideas", icon: Lightbulb },
  { href: "/archive", label: "Archive", icon: Archive },
  { href: "/weekly-review", label: "Weekly Review", icon: Target },
  { href: "/settings", label: "Settings", icon: Settings },
  { href: "/login", label: "Login", icon: LogIn },
];

export function SidebarNav() {
  const pathname = usePathname();

  return (
    <aside className="hidden min-h-screen w-[88px] shrink-0 flex-col items-center border-r border-sidebar-border bg-sidebar px-3 py-5 lg:flex">
      <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-sm">
        <span className="text-sm font-semibold">FT</span>
      </div>

      <nav className="mt-8 flex w-full flex-col items-center gap-3">
        {items.map((item) => {
          const active = item.href === "/" ? pathname === item.href : pathname.startsWith(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              title={item.label}
              className={cn(
                "flex h-10 w-10 items-center justify-center rounded-xl border text-sm transition-colors",
                active
                  ? "border-primary/10 bg-accent text-primary"
                  : "border-transparent text-muted-foreground hover:border-border hover:bg-white hover:text-foreground",
              )}
            >
              <item.icon className="h-4 w-4" />
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto text-center">
        <p className="text-[11px] uppercase tracking-[0.12em] text-muted-foreground">Fish Tank</p>
      </div>
    </aside>
  );
}
