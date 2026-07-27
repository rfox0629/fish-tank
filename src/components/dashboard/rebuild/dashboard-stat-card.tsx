import { LucideIcon } from "lucide-react";

interface DashboardStatCardProps {
  icon: LucideIcon;
  label: string;
  value: string;
  note: string;
}

export function DashboardStatCard({ icon: Icon, label, value, note }: DashboardStatCardProps) {
  return (
    <div className="rounded-[28px] border border-[#E2E8F0] bg-white p-5 shadow-[0_16px_32px_-26px_rgba(15,23,42,0.26)]">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#94A3B8]">{label}</p>
          <p className="mt-3 text-[30px] font-semibold leading-none tracking-[-0.03em] text-[#0F172A]">{value}</p>
          <p className="mt-3 text-sm leading-6 text-[#64748B]">{note}</p>
        </div>
        <div className="rounded-2xl border border-[#E0E7FF] bg-[#EEF2FF] p-3">
          <Icon className="h-5 w-5 text-[#4F46E5]" />
        </div>
      </div>
    </div>
  );
}
