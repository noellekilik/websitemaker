"use client";

import { useState } from "react";
import HydrationGate from "@/components/HydrationGate";
import { useStore } from "@/lib/store";
import { ALL_SKILLS } from "@/lib/curriculum";
import MixedSession from "@/components/MixedSession";

function ErrorLogContent() {
  const errorLog = useStore((s) => s.progress.errorLog);
  const resolveErrorLogEntry = useStore((s) => s.resolveErrorLogEntry);
  const [practicing, setPracticing] = useState(false);
  const [showResolved, setShowResolved] = useState(false);

  const visible = [...errorLog].reverse().filter((e) => showResolved || !e.resolved);

  const mistakeSkillIds = Array.from(new Set(errorLog.filter((e) => !e.resolved).map((e) => e.skillId)));
  const mistakeSkills = ALL_SKILLS.filter((s) => mistakeSkillIds.includes(s.id));

  if (practicing) {
    return (
      <div className="mx-auto max-w-2xl px-4 sm:px-6 py-8">
        <button onClick={() => setPracticing(false)} className="text-xs font-medium text-blue-600 hover:underline mb-4">
          ← Back to Error Log
        </button>
        <MixedSession skillPool={mistakeSkills} count={mistakeSkills.length > 0 ? Math.min(20, mistakeSkills.length * 2) : 10} mode="review" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 py-8 flex flex-col gap-6">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Error Log</h1>
          <p className="text-slate-500 text-sm mt-1">Every missed question, with the mistake type and explanation.</p>
        </div>
        <button
          disabled={mistakeSkills.length === 0}
          onClick={() => setPracticing(true)}
          className="rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800 disabled:bg-slate-200"
        >
          Practice My Mistakes
        </button>
      </div>

      <label className="flex items-center gap-2 text-sm text-slate-600 self-start">
        <input type="checkbox" checked={showResolved} onChange={(e) => setShowResolved(e.target.checked)} className="rounded border-slate-300" />
        Show resolved mistakes too
      </label>

      {visible.length === 0 ? (
        <p className="text-sm text-slate-500 rounded-2xl border border-slate-200 bg-white p-8 text-center">No mistakes here — nice work!</p>
      ) : (
        <div className="flex flex-col gap-3">
          {visible.map((e) => {
            const skill = ALL_SKILLS.find((s) => s.id === e.skillId);
            return (
              <div key={e.id} className={`rounded-xl border p-4 ${e.resolved ? "border-slate-200 bg-slate-50" : "border-red-200 bg-red-50/40"}`}>
                <div className="flex items-center justify-between flex-wrap gap-2 mb-2">
                  <span className="text-xs font-semibold text-slate-600">{skill?.name ?? e.skillId}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-medium text-red-500 bg-red-100 rounded-full px-2 py-0.5">{e.mistakeType}</span>
                    <span className="text-xs text-slate-400">{new Date(e.timestamp).toLocaleDateString()}</span>
                  </div>
                </div>
                <p className="text-sm font-medium text-slate-800 mb-1.5">{e.questionPrompt}</p>
                <p className="text-xs text-slate-500">
                  Your answer: <span className="text-red-600 font-medium">{e.userAnswer}</span> · Correct: <span className="text-emerald-600 font-medium">{e.correctAnswer}</span>
                </p>
                <p className="text-xs text-slate-600 mt-1.5">{e.explanation}</p>
                {!e.resolved && (
                  <button onClick={() => resolveErrorLogEntry(e.id)} className="mt-2 text-xs font-medium text-blue-600 hover:underline">
                    Mark as resolved
                  </button>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default function ErrorLogPage() {
  return (
    <HydrationGate>
      <ErrorLogContent />
    </HydrationGate>
  );
}
