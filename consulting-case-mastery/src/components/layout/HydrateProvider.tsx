"use client";

import { useEffect } from "react";
import { useProgressStore } from "@/lib/store";

/** Loads saved progress from localStorage into the zustand store on first
 * mount (client-only, so server and client render identically before this
 * runs and no hydration mismatch occurs). */
export function HydrateProvider({ children }: { children: React.ReactNode }) {
  const hydrate = useProgressStore((s) => s.hydrate);
  const hydrated = useProgressStore((s) => s.hydrated);

  useEffect(() => {
    hydrate();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!hydrated) {
    return <div className="flex-1 flex items-center justify-center text-slate-400 text-sm">Loading your progress...</div>;
  }

  return <>{children}</>;
}
