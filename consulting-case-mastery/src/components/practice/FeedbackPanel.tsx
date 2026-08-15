import type { Question } from "@/lib/types";
import type { AnswerValue } from "@/lib/grading";
import { formatCorrectAnswer, formatUserAnswer } from "@/lib/grading";

interface FeedbackPanelProps {
  question: Question;
  answer: AnswerValue;
  correct: boolean;
  onNext: () => void;
  nextLabel?: string;
}

export function FeedbackPanel({ question: q, answer, correct, onNext, nextLabel = "Next Question" }: FeedbackPanelProps) {
  const isOpen = answer.kind === "open";

  return (
    <div className="animate-fade-in mt-4 rounded-2xl border p-6 shadow-sm sm:p-8" style={{ borderColor: correct ? "#a7f3d0" : "#fecaca", backgroundColor: correct ? "#f0fdf4" : "#fef2f2" }}>
      <div className="mb-4 flex items-center gap-2">
        <span className={`flex h-8 w-8 items-center justify-center rounded-full text-white ${correct ? "bg-emerald-600" : "bg-red-500"}`}>
          {correct ? "✓" : "✕"}
        </span>
        <span className={`text-lg font-bold ${correct ? "text-emerald-800" : "text-red-700"}`}>
          {correct ? (isOpen ? "Nice work" : "Correct!") : isOpen ? "Keep practicing this one" : "Not quite"}
        </span>
      </div>

      {!isOpen && (
        <div className="mb-4 grid gap-3 sm:grid-cols-2">
          <div className="rounded-lg bg-white/70 p-3">
            <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">Your answer</div>
            <div className="mt-0.5 text-sm text-slate-800">{formatUserAnswer(q, answer)}</div>
          </div>
          <div className="rounded-lg bg-white/70 p-3">
            <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">Correct answer</div>
            <div className="mt-0.5 text-sm font-medium text-slate-900">{formatCorrectAnswer(q)}</div>
          </div>
        </div>
      )}

      {q.explanationSteps.length > 0 && (
        <div className="mb-4">
          <div className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-slate-500">Step-by-step</div>
          <ol className="flex flex-col gap-2">
            {q.explanationSteps.map((step, i) => (
              <li key={i} className="rounded-lg bg-white/70 p-3 text-sm">
                <span className="font-semibold text-slate-800">{step.label}: </span>
                <span className="text-slate-700">{step.detail}</span>
              </li>
            ))}
          </ol>
        </div>
      )}

      {q.whyItMatters && (
        <div className="mb-3 text-sm text-slate-700">
          <span className="font-semibold text-slate-900">Why it matters: </span>
          {q.whyItMatters}
        </div>
      )}

      {q.commonTrap && !correct && (
        <div className="mb-3 rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900">
          <span className="font-semibold">Common trap: </span>
          {q.commonTrap}
        </div>
      )}

      {q.mentalShortcut && (
        <div className="mb-4 rounded-lg border border-blue-100 bg-blue-50 p-3 text-sm text-blue-900">
          <span className="font-semibold">⚡ Mental shortcut: </span>
          {q.mentalShortcut}
        </div>
      )}

      <button onClick={onNext} className="rounded-lg bg-blue-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-800">
        {nextLabel} →
      </button>
    </div>
  );
}
