"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { buildDiagnostic, scoreDiagnostic, type DiagnosticAnswer } from "@/lib/curriculum/diagnostic";
import { getModule } from "@/lib/curriculum";
import { useProgressStore } from "@/lib/store";
import { QuestionCard } from "@/components/practice/QuestionCard";
import { FeedbackPanel } from "@/components/practice/FeedbackPanel";
import type { AnswerValue } from "@/lib/grading";
import { formatCorrectAnswer, formatUserAnswer } from "@/lib/grading";
import type { DiagnosticResult } from "@/lib/types";

type Stage = "intro" | "running" | "results";

export default function DiagnosticPage() {
  const [stage, setStage] = useState<Stage>("intro");
  const [slots] = useState(() => buildDiagnostic());
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<DiagnosticAnswer[]>([]);
  const [pending, setPending] = useState<{ answer: AnswerValue; correct: boolean; hintsUsed: number } | null>(null);
  const [result, setResult] = useState<DiagnosticResult | null>(null);

  const recordAttempt = useProgressStore((s) => s.recordAttempt);
  const setDiagnosticResult = useProgressStore((s) => s.setDiagnosticResult);
  const priorResult = useProgressStore((s) => s.diagnosticResult);

  const current = slots[index];

  function handleAnswered(r: { answer: AnswerValue; correct: boolean; hintsUsed: number }) {
    if (!current) return;
    setPending(r);
    recordAttempt({
      skillId: current.skillId,
      questionId: current.question.id,
      questionPrompt: current.question.prompt,
      difficulty: current.question.difficulty,
      correct: r.correct,
      hintsUsed: r.hintsUsed,
      userAnswer: formatUserAnswer(current.question, r.answer),
      correctAnswer: formatCorrectAnswer(current.question),
      explanation: current.question.explanationSteps.map((s) => `${s.label}: ${s.detail}`).join(" "),
      mistakeType: current.question.mistakeType,
      timeMs: 0,
    });
    setAnswers((prev) => [...prev, { skillId: current.skillId, moduleId: current.moduleId, correct: r.correct }]);
  }

  function handleNext() {
    setPending(null);
    if (index + 1 >= slots.length) {
      const finalAnswers = [...answers];
      const scored = scoreDiagnostic(finalAnswers);
      setDiagnosticResult(scored);
      setResult(scored);
      setStage("results");
    } else {
      setIndex((i) => i + 1);
    }
  }

  if (stage === "intro") {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center sm:px-6">
        <div className="mb-4 text-4xl">📋</div>
        <h1 className="mb-3 text-2xl font-bold text-blue-950 sm:text-3xl">Diagnostic Test</h1>
        <p className="mb-6 text-slate-600">
          {slots.length} questions spanning mental math, business math, profitability, market sizing, fundamentals, structuring, and data
          interpretation. This calibrates your starting point and builds a personalized learning path - it takes about 15-20 minutes.
        </p>
        {priorResult && (
          <p className="mb-6 text-sm text-slate-500">
            You last scored <span className="font-semibold text-blue-800">{priorResult.overallReadiness}% readiness</span> on{" "}
            {new Date(priorResult.date).toLocaleDateString()}. Taking it again will refresh your recommendations.
          </p>
        )}
        <button onClick={() => setStage("running")} className="rounded-xl bg-blue-900 px-8 py-3 text-base font-semibold text-white shadow-sm hover:bg-blue-800">
          Start Diagnostic →
        </button>
      </div>
    );
  }

  if (stage === "running" && current) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6">
        <div className="mb-4">
          <div className="mb-1 flex items-center justify-between text-xs font-medium text-slate-500">
            <span>
              Question {index + 1} of {slots.length}
            </span>
            <span>{getModule(current.moduleId)?.title}</span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
            <div className="h-full rounded-full bg-blue-800 transition-all" style={{ width: `${((index + (pending ? 1 : 0)) / slots.length) * 100}%` }} />
          </div>
        </div>

        {!pending && <QuestionCard key={current.question.id} question={current.question} onAnswered={handleAnswered} />}
        {pending && <FeedbackPanel question={current.question} answer={pending.answer} correct={pending.correct} onNext={handleNext} nextLabel={index + 1 >= slots.length ? "See Results" : "Next Question"} />}
      </div>
    );
  }

  if (stage === "results" && result) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6">
        <div className="mb-8 text-center">
          <div className="mb-2 text-sm font-semibold uppercase tracking-wide text-slate-400">Your Current Level</div>
          <div className="text-5xl font-bold text-blue-950">{result.overallReadiness}%</div>
          <div className="mt-1 text-slate-500">Overall Consulting Readiness</div>
        </div>

        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <ResultColumn title="Strong Areas" items={result.strongAreas} color="text-emerald-700" bg="bg-emerald-50" />
          <ResultColumn title="Developing Areas" items={result.developingAreas} color="text-amber-700" bg="bg-amber-50" />
          <ResultColumn title="Weak Areas" items={result.weakAreas} color="text-red-700" bg="bg-red-50" />
        </div>

        <div className="rounded-2xl border border-blue-100 bg-blue-50/60 p-6 text-center">
          <p className="mb-4 text-sm text-blue-900">
            Your recommended learning path starts with your weakest areas. Head to the Skill Map to begin, or let the Home dashboard guide you.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link href="/learn" className="rounded-lg bg-blue-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800">
              Go to Skill Map
            </Link>
            <Link href="/" className="rounded-lg border border-blue-300 px-5 py-2.5 text-sm font-semibold text-blue-800 hover:bg-blue-100">
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return null;
}

function ResultColumn({ title, items, color, bg }: { title: string; items: string[]; color: string; bg: string }) {
  return (
    <div className={`rounded-xl ${bg} p-4`}>
      <div className={`mb-2 text-xs font-semibold uppercase tracking-wide ${color}`}>{title}</div>
      {items.length === 0 ? (
        <p className="text-xs text-slate-400">None</p>
      ) : (
        <ul className="flex flex-col gap-1">
          {items.map((item) => (
            <li key={item} className="text-sm text-slate-700">
              {item}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
