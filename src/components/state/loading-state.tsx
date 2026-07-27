import { Skeleton } from "@/components/ui/skeleton";

export function LoadingState({ title = "Loading Fish Tank..." }: { title?: string }) {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm uppercase tracking-[0.14em] text-muted-foreground">{title}</p>
        <div className="mt-3 h-px w-full bg-border" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Skeleton className="h-28 rounded-2xl bg-white" />
        <Skeleton className="h-28 rounded-2xl bg-white" />
        <Skeleton className="h-28 rounded-2xl bg-white" />
        <Skeleton className="h-28 rounded-2xl bg-white" />
      </div>
      <Skeleton className="h-[420px] rounded-2xl bg-white" />
    </div>
  );
}
