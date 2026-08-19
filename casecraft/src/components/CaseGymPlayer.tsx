"use client";

import { useState } from "react";
import Link from "next/link";
import { MiniCase, Question } from "@/lib/types";
import TableView from "./TableView";
import ChartView from "./ChartView";
import QuestionRenderer, { AnsweredResult } from "./QuestionRenderer";
import { useStore } from "@/lib/store";

function stageToQuestion(caseId: string, stageIndex: number, stage: MiniCase["stages"][number]): Question {
  return {
    id: `${caseId}-stage${stageIndex}`,
    skillId: `case-gym-${caseId}`,
    kind: stage.question.kind,
    level: 4,
    prompt: stage.question.prompt,
    options: stage.question.options,
    answer: stage.question.answer,
    tolerance: stage.question.tolerance,
    hints: [],
    explanationSteps: [stage.question.explanation],
    mistakeType: "Business Judgment",
  };
}

export default function CaseGymPlayer({ miniCase }: { miniCase: MiniCase }) {
  const markCaseComplete = useStore((s) => s.markCaseComplete);
  const [phase, setPhase] = useState<"briefing" | "stages" | "final" | "done">("briefing");
  const [stageIndex, setStageIndex] = useState(0);
  const [finalAnswer, setFinalAnswer] = useState("");
  const [finalRevealed, setFinalRevealed] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);

  const stage = miniCase.stages[stageIndex];

  function handleAnswered(result: AnsweredResult) {
    if (result.correct) setCorrectCount((c) => c + 1);
  }

  function handleStageNext() {
    if (stageIndex + 1 >= miniCase.stages.length) {
      setPhase("final");
    } else {
      setStageIndex((i) => i + 1);
    }
  }

  function handleFinish() {
    markCaseComplete(miniCase.id);
    setPhase("done");
  }

  if (phase === "briefing") {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-6">
        <p className="text-xs font-semibold uppercase tracking-wide text-blue-600 mb-2">Client Briefing</p>
        <p className="text-slate-800 leading-relaxed">{miniCase.briefing}</p>
        <button
          onClick={() => setPhase("stages")}
          className="mt-5 rounded-lg bg-blue-700 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-800"
        >
          Begin Case →
        </button>
      </div>
    );
  }

  if (phase === "stages" && stage) {
    const q = stageToQuestion(miniCase.id, stageIndex, stage);
    return (
      <div className="flex flex-col gap-4">
        <p className="text-xs text-slate-400">
          Stage {stageIndex + 1} of {miniCase.stages.length}
        </p>
        <div className="rounded-2xl border border-slate-200 bg-slate-900 text-slate-50 p-5">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-400 mb-2">Interviewer</p>
          <p className="leading-relaxed">{stage.interviewerPrompt}</p>
        </div>
        {stage.exhibit?.table && <TableView table={stage.exhibit.table} />}
        {stage.exhibit?.chart && <ChartView chart={stage.exhibit.chart} />}
        <QuestionRenderer key={q.id} question={q} onAnswered={handleAnswered} onNext={handleStageNext} />
      </div>
    );
  }

  if (phase === "final") {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-6 flex flex-col gap-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-blue-600">Final Recommendation</p>
        <p className="text-slate-800 font-medium">{miniCase.finalPrompt}</p>
        <textarea
          value={finalAnswer}
          onChange={(e) => setFinalAnswer(e.target.value)}
          disabled={finalRevealed}
          rows={5}
          placeholder="Answer → Support → Risk → Next Step..."
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
        />
        {!finalRevealed ? (
          <button
            onClick={() => setFinalRevealed(true)}
            disabled={finalAnswer.trim().length === 0}
            className="self-start rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:bg-slate-200"
          >
            Reveal Model Answer
          </button>
        ) : (
          <>
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
              <p className="text-sm font-semibold text-emerald-800 mb-1">Strong recommendation looks like:</p>
              <p className="text-sm text-emerald-800 leading-relaxed">{miniCase.finalGuidance}</p>
            </div>
            <button
              onClick={handleFinish}
              className="self-start rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
            >
              Finish Case
            </button>
          </>
        )}
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center">
      <p className="text-lg font-bold text-slate-900">Case complete!</p>
      <p className="text-slate-600 mt-1">
        {correctCount} / {miniCase.stages.length} data-driven questions correct along the way.
      </p>
      <Link href="/gym" className="mt-4 inline-block rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800">
        Back to Case Gym
      </Link>
    </div>
  );
}
