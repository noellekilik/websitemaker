"use client";

import { useStore } from "@/lib/store";

export default function BeginnerModeToggle() {
  const beginnerMode = useStore((s) => s.progress.beginnerMode);
  const toggle = useStore((s) => s.toggleBeginnerMode);

  return (
    <button
      onClick={toggle}
      className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors ${
        beginnerMode ? "border-blue-200 bg-blue-50 text-blue-700" : "border-slate-200 bg-white text-slate-500"
      }`}
      title="Beginner Mode: simpler numbers, more hints, more detailed explanations"
    >
      <span className={`h-2 w-2 rounded-full ${beginnerMode ? "bg-blue-600" : "bg-slate-300"}`} />
      Beginner Mode {beginnerMode ? "On" : "Off"}
    </button>
  );
}
