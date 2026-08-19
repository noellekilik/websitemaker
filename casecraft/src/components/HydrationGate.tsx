"use client";

import { useStore } from "@/lib/store";
import { useEffect } from "react";

export default function HydrationGate({ children }: { children: React.ReactNode }) {
  const hydrated = useStore((s) => s._hydrated);
  const ensureToday = useStore((s) => s.ensureToday);

  useEffect(() => {
    if (hydrated) ensureToday();
  }, [hydrated, ensureToday]);

  if (!hydrated) {
    return (
      <div className="flex h-[60vh] items-center justify-center text-sm text-slate-400">
        Loading your progress...
      </div>
    );
  }

  return <>{children}</>;
}
