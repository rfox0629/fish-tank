import { LucideIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

interface MetricCardProps {
  icon: LucideIcon;
  label: string;
  value: string;
  note: string;
}

export function MetricCard({ icon: Icon, label, value, note }: MetricCardProps) {
  return (
    <Card className="min-h-[132px]">
      <CardContent className="flex items-start justify-between gap-4 p-5">
        <div className="space-y-2">
          <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#64748B]">{label}</p>
          <p className="text-[28px] font-semibold leading-none text-[#0F172A]">{value}</p>
          <p className="max-w-[15rem] text-sm leading-6 text-[#64748B]">{note}</p>
        </div>
        <div className="rounded-xl border border-[#E0E7FF] bg-[#EEF2FF] p-2.5">
          <Icon className="h-5 w-5 text-[#4F46E5]" />
        </div>
      </CardContent>
    </Card>
  );
}
