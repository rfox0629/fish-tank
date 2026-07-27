"use client";

import Link from "next/link";
import { formatDate } from "@/lib/format";
import { Idea, StageName } from "@/types/fish-tank";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface ArchiveTableProps {
  ideas: Idea[];
  onRestore: (ideaId: string, stage: StageName) => void;
  restoreStageByIdea: Record<string, StageName>;
}

export function ArchiveTable({ ideas, onRestore, restoreStageByIdea }: ArchiveTableProps) {
  return (
    <Card className="overflow-hidden">
      <CardHeader className="border-b border-[#E2E8F0]">
        <CardTitle>Archived ideas</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="h-11 px-4 text-xs font-medium uppercase tracking-[0.14em] text-[#94A3B8]">
                Idea
              </TableHead>
              <TableHead className="px-4 text-xs font-medium uppercase tracking-[0.14em] text-[#94A3B8]">
                Reason
              </TableHead>
              <TableHead className="px-4 text-xs font-medium uppercase tracking-[0.14em] text-[#94A3B8]">
                Archived
              </TableHead>
              <TableHead className="px-4 text-xs font-medium uppercase tracking-[0.14em] text-[#94A3B8]">
                Restore to
              </TableHead>
              <TableHead className="text-right">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {ideas.map((idea) => (
              <TableRow key={idea.id} className="border-[#E2E8F0] hover:bg-[#F8FAFC]">
                <TableCell className="max-w-[240px] whitespace-normal px-4 py-4">
                  <Link href={`/ideas/${idea.slug}`} className="font-semibold text-[#0F172A]">
                    {idea.title}
                  </Link>
                  <div className="mt-1 text-sm leading-6 text-[#64748B]">{idea.one_liner}</div>
                </TableCell>
                <TableCell className="max-w-[260px] whitespace-normal px-4 py-4 text-[#64748B]">
                  {idea.park_reason || idea.kill_reason || "No reason recorded"}
                </TableCell>
                <TableCell className="px-4 py-4 text-[#64748B]">{formatDate(idea.archived_at)}</TableCell>
                <TableCell className="px-4 py-4">
                  <span className="rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1 text-[11px] font-medium text-[#64748B]">
                    {restoreStageByIdea[idea.id]}
                  </span>
                </TableCell>
                <TableCell className="px-4 py-4 text-right">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onRestore(idea.id, restoreStageByIdea[idea.id])}
                  >
                    Restore
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
