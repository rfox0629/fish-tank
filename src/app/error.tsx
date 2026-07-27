"use client";

import { AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F8FAFC] px-6">
      <div className="max-w-xl rounded-[28px] border border-[#E2E8F0] bg-white p-8 text-center shadow-[0_16px_32px_-26px_rgba(15,23,42,0.26)]">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EEF2FF]">
          <AlertTriangle className="h-6 w-6 text-[#4F46E5]" />
        </div>
        <h1 className="mt-6 text-2xl font-semibold text-[#0F172A]">Something interrupted Fish Tank</h1>
        <p className="mt-4 text-sm leading-7 text-[#64748B]">
          {error.message || "Try again. If the problem persists, check the latest local changes or environment setup."}
        </p>
        <div className="mt-6 flex justify-center">
          <Button onClick={reset}>Try again</Button>
        </div>
      </div>
    </div>
  );
}
