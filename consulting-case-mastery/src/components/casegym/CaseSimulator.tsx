"use client";

import { useState } from "react";
import Link from "next/link";
import type { MiniCase } from "@/lib/types";
import { ExhibitView } from "@/components/practice/ExhibitView";

export function CaseSimulator({ caseData }: { caseData: MiniCase }) {
  const [stageId, setStageId] = useState(caseData.startStageId);
  const [chosenId, setChosenId] = useState<string | null>(null);
  const [freeText, setFreeText] = useState("");
  const [revealedSample, setRevealedSample] = useState(false);
  const [visitedCount, setVisitedCount] = useState(1);

  const stage = caseData.stages.find((s) => s.id === stageId);
  if (!stage) return null;

  const isFinal = !stage.choices && !stage.freeResponsePrompt && !stage.nextStageId;
  const chosen = stage.choices?.find((c) => c.id === chosenId);

  function goTo(nextId?: string) {
    if (!nextId) return;
    setStageId(nextId);
    setChosenId(null);
    setFreeText("");
    setRevealedSample(false);
    setVisitedCount((n) => n + 1);
  }

  function restart() {
    setStageId(caseData.startStageId);
    setChosenId(null);
    setFreeText("");
    setRevealedSample(false);
    setVisitedCount(1);
  }

  return (
    <div>
      <div className="mb-4 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
        <div className="h-full rounded-full bg-blue-800 transition-all" style={{ width: `${Math.min(100, (visitedCount / caseData.stages.length) * 100)}%` }} />
      </div>

      <div className="animate-fade-in rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="mb-4 flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-900 text-sm font-bold text-white">I</span>
          <span className="text-xs font-semibold uppercase tracking-wide text-slate-400">Interviewer</span>
        </div>
        <p className="mb-5 whitespace-pre-line text-base leading-relaxed text-slate-800">{stage.interviewerText}</p>

        {stage.exhibit && <ExhibitView exhibit={stage.exhibit} />}

        {stage.choices && !chosen && (
          <div className="flex flex-col gap-2">
            {stage.choices.map((choice) => (
              <button
                key={choice.id}
                onClick={() => setChosenId(choice.id)}
                className="rounded-lg border border-slate-200 px-4 py-3 text-left text-sm text-slate-700 transition-colors hover:border-blue-300 hover:bg-blue-50/40"
              >
                {choice.label}
              </button>
            ))}
          </div>
        )}

        {chosen && (
          <div className="animate-fade-in">
            <div
              className={`mb-4 rounded-lg border p-4 text-sm ${
                chosen.isRecommended ? "border-emerald-200 bg-emerald-50 text-emerald-900" : "border-amber-200 bg-amber-50 text-amber-900"
              }`}
            >
              <span className="font-semibold">{chosen.isRecommended ? "Strong choice. " : "Feedback: "}</span>
              {chosen.feedback}
            </div>
            <button onClick={() => goTo(chosen.nextStageId)} className="rounded-lg bg-blue-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800">
              Continue →
            </button>
          </div>
        )}

        {stage.freeResponsePrompt && (
          <div>
            <textarea
              value={freeText}
              onChange={(e) => setFreeText(e.target.value)}
              disabled={revealedSample}
              rows={4}
              placeholder={stage.freeResponsePrompt}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 disabled:bg-slate-50"
            />
            {!revealedSample && (
              <button onClick={() => setRevealedSample(true)} className="mt-3 rounded-lg bg-blue-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800">
                Compare to a Strong Answer
              </button>
            )}
            {revealedSample && (
              <div className="animate-fade-in mt-3">
                <div className="mb-4 rounded-lg border border-blue-100 bg-blue-50 p-4 text-sm text-blue-950">
                  <div className="mb-1 text-xs font-semibold uppercase tracking-wide text-blue-800">Strong Answer Would Include</div>
                  {stage.freeResponseSample}
                </div>
                <button onClick={() => goTo(stage.nextStageId)} className="rounded-lg bg-blue-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800">
                  Continue →
                </button>
              </div>
            )}
          </div>
        )}

        {!stage.choices && !stage.freeResponsePrompt && stage.nextStageId && (
          <button onClick={() => goTo(stage.nextStageId)} className="rounded-lg bg-blue-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800">
            Continue →
          </button>
        )}

        {isFinal && (
          <div className="flex flex-wrap gap-3">
            <Link href="/case-gym" className="rounded-lg bg-blue-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800">
              Back to Case Gym
            </Link>
            <button onClick={restart} className="rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50">
              Restart This Case
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
