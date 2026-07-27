import { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface DashboardPanelProps {
  title: string;
  actionHref?: string;
  actionLabel?: string;
  children: ReactNode;
}

export function DashboardPanel({ title, actionHref, actionLabel, children }: DashboardPanelProps) {
  return (
    <section className="rounded-[28px] border border-[#E2E8F0] bg-white shadow-[0_18px_36px_-28px_rgba(15,23,42,0.28)]">
      <div className="flex items-center justify-between gap-4 border-b border-[#E2E8F0] px-5 py-4">
        <h2 className="text-[15px] font-semibold text-[#0F172A]">{title}</h2>
        {actionHref && actionLabel ? (
          <Link href={actionHref} className="inline-flex items-center gap-2 text-sm font-medium text-[#4F46E5]">
            {actionLabel}
            <ArrowRight className="h-4 w-4" />
          </Link>
        ) : null}
      </div>
      <div className="p-5">{children}</div>
    </section>
  );
}
