import { formatDateTime } from "@/lib/format";
import { IdeaStageHistory, Profile } from "@/types/fish-tank";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface StageHistoryTimelineProps {
  entries: IdeaStageHistory[];
  profilesById: Record<string, Profile>;
}

export function StageHistoryTimeline({ entries, profilesById }: StageHistoryTimelineProps) {
  return (
    <Card>
      <CardHeader className="border-b border-[#E2E8F0]">
        <CardTitle className="text-[#0F172A]">Stage history</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {entries.length === 0 ? (
            <div className="rounded-[22px] border border-dashed border-[#E2E8F0] bg-[#F8FAFC] px-4 py-8 text-sm text-[#64748B]">
              No movement recorded yet.
            </div>
          ) : (
            entries.map((entry) => (
              <div key={entry.id} className="grid gap-2 rounded-[22px] border border-[#E2E8F0] bg-[#FCFDFE] p-4">
                <div className="flex flex-wrap items-center gap-2 text-sm">
                  <span className="font-medium text-[#0F172A]">{entry.from_stage ?? "Start"}</span>
                  <span className="text-[#64748B]">→</span>
                  <span className="font-medium text-[#0F172A]">{entry.to_stage}</span>
                </div>
                <div className="text-xs uppercase tracking-[0.12em] text-[#64748B]">
                  {profilesById[entry.moved_by_profile_id ?? ""]?.full_name ?? "Unknown"} ·{" "}
                  {formatDateTime(entry.created_at)}
                </div>
                {entry.note ? <p className="text-sm leading-6 text-[#64748B]">{entry.note}</p> : null}
              </div>
            ))
          )}
        </div>
      </CardContent>
    </Card>
  );
}
