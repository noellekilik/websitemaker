"use client";

import { useMemo, useState } from "react";
import { useProgressStore } from "@/lib/store";
import { getSkill } from "@/lib/curriculum";
import { PracticeSession } from "@/components/practice/PracticeSession";
import type { MistakeType } from "@/lib/types";

const MISTAKE_LABELS: Record<MistakeType, string> = {
  arithmetic: "Arithmetic",
  "formula-selection": "Formula Selection",
  units: "Units",
  "business-judgment": "Business Judgment",
  structure: "Structure",
  interpretation: "Interpretation",
  assumption: "Assumption",
  communication: "Communication",
};

export default function ErrorLogPage() {
  const errorLog = useProgressStore((s) => s.errorLog);
  const [filter, setFilter] = useState<MistakeType | "all">("all");
  const [practicing, setPracticing] = useState(false);

  const filtered = useMemo(() => (filter === "all" ? errorLog : errorLog.filter((e) => e.mistakeType === filter)), [errorLog, filter]);
  const uniqueSkillIds = useMemo(() => Array.from(new Set(errorLog.map((e) => e.skillId))), [errorLog]);
  const mistakeCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const e of errorLog) counts[e.mistakeType] = (counts[e.mistakeType] ?? 0) + 1;
    return counts;
  }, [errorLog]);

  if (practicing) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6">
        <h1 className="mb-6 text-xl font-bold text-blue-950">Practice My Mistakes</h1>
        <PracticeSession source={{ mode: "mixed", skillIds: uniqueSkillIds, count: Math.min(15, Math.max(5, uniqueSkillIds.length * 2)) }} title="Reviewing your mistakes" />
        <button onClick={() => setPracticing(false)} className="mt-4 text-sm font-medium text-slate-500 hover:underline">
          ← Back to error log
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-blue-950 sm:text-3xl">Error Log</h1>
          <p className="mt-1 text-slate-500">{errorLog.length} mistakes logged &middot; automatically saved every time you miss a question.</p>
        </div>
        {errorLog.length > 0 && (
          <button onClick={() => setPracticing(true)} className="rounded-lg bg-blue-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800">
            Practice My Mistakes →
          </button>
        )}
      </div>

      {errorLog.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center text-slate-500 shadow-sm">No mistakes yet - keep practicing to build your log.</div>
      ) : (
        <>
          <div className="mb-4 flex flex-wrap gap-2">
            <button
              onClick={() => setFilter("all")}
              className={`rounded-lg border px-3 py-1.5 text-xs font-medium ${filter === "all" ? "border-blue-600 bg-blue-50 text-blue-900" : "border-slate-200 bg-white text-slate-600"}`}
            >
              All ({errorLog.length})
            </button>
            {(Object.keys(MISTAKE_LABELS) as MistakeType[])
              .filter((k) => mistakeCounts[k])
              .map((k) => (
                <button
                  key={k}
                  onClick={() => setFilter(k)}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-medium ${filter === k ? "border-blue-600 bg-blue-50 text-blue-900" : "border-slate-200 bg-white text-slate-600"}`}
                >
                  {MISTAKE_LABELS[k]} ({mistakeCounts[k]})
                </button>
              ))}
          </div>

          <div className="flex flex-col gap-3">
            {filtered.map((entry) => (
              <div key={entry.id} className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-slate-400">
                    {getSkill(entry.skillId)?.name ?? entry.skillId} &middot; {new Date(entry.date).toLocaleDateString()}
                  </span>
                  <span className="rounded-full bg-red-50 px-2 py-0.5 text-[11px] font-semibold text-red-700">{MISTAKE_LABELS[entry.mistakeType]}</span>
                </div>
                <p className="mb-2 text-sm font-medium text-slate-800">{entry.questionPrompt}</p>
                <div className="mb-2 grid grid-cols-1 gap-2 text-xs sm:grid-cols-2">
                  <div className="rounded bg-red-50 px-2 py-1.5 text-red-700">
                    <span className="font-semibold">Your answer: </span>
                    {entry.userAnswer || "(none)"}
                  </div>
                  <div className="rounded bg-emerald-50 px-2 py-1.5 text-emerald-700">
                    <span className="font-semibold">Correct: </span>
                    {entry.correctAnswer}
                  </div>
                </div>
                <p className="text-xs leading-relaxed text-slate-500">{entry.explanation}</p>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
