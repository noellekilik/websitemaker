"use client";

import { useState } from "react";
import Link from "next/link";
import HydrationGate from "@/components/HydrationGate";
import { DIAGNOSTIC_SKILL_IDS } from "@/lib/diagnostic";
import { getSkill } from "@/lib/curriculum";
import { MODULE_BY_ID } from "@/lib/curriculum/modules";
import { useStore } from "@/lib/store";
import { nextQuestionForSkill } from "@/lib/practiceEngine";
import QuestionRenderer, { AnsweredResult } from "@/components/QuestionRenderer";
import { Question } from "@/lib/types";

function buildDiagnosticQuestions(): { skillId: string; question: Question }[] {
  return DIAGNOSTIC_SKILL_IDS.map((id) => {
    const skill = getSkill(id)!;
    const q = nextQuestionForSkill(skill, 2, []);
    return { skillId: id, question: q! };
  }).filter((x) => x.question);
}

function DiagnosticRunner() {
  const recordAttempt = useStore((s) => s.recordAttempt);
  const setDiagnosticResult = useStore((s) => s.setDiagnosticResult);
  const existingResult = useStore((s) => s.progress.diagnosticResult);

  const [started, setStarted] = useState(false);
  const [questions] = useState(() => buildDiagnosticQuestions());
  const [index, setIndex] = useState(0);
  const [moduleTally, setModuleTally] = useState<Record<string, { correct: number; total: number }>>({});
  const [done, setDone] = useState(false);

  function handleAnswered(result: AnsweredResult) {
    const { skillId, question } = questions[index];
    const skill = getSkill(skillId)!;
    recordAttempt({ question, skillName: skill.name, userAnswer: result.userAnswerDisplay, correct: result.correct, hintsUsed: result.hintsUsed, mode: "diagnostic" });

    setModuleTally((prev) => {
      const key = skill.moduleId;
      const cur = prev[key] ?? { correct: 0, total: 0 };
      return { ...prev, [key]: { correct: cur.correct + (result.correct ? 1 : 0), total: cur.total + 1 } };
    });
  }

  function handleNext() {
    if (index + 1 >= questions.length) {
      finish();
      return;
    }
    setIndex((i) => i + 1);
  }

  function finish() {
    const strong: string[] = [];
    const developing: string[] = [];
    const weak: string[] = [];
    let totalScore = 0;
    let totalCount = 0;

    for (const [moduleId, tally] of Object.entries(moduleTally)) {
      const pct = (tally.correct / tally.total) * 100;
      totalScore += tally.correct;
      totalCount += tally.total;
      if (pct >= 70) strong.push(moduleId);
      else if (pct >= 40) developing.push(moduleId);
      else weak.push(moduleId);
    }

    const weakSkillIds = DIAGNOSTIC_SKILL_IDS.filter((id) => {
      const skill = getSkill(id)!;
      return weak.includes(skill.moduleId) || developing.includes(skill.moduleId);
    }).slice(0, 8);

    setDiagnosticResult({
      timestamp: Date.now(),
      overallScore: totalCount > 0 ? Math.round((totalScore / totalCount) * 100) : 0,
      strongCategoryIds: strong,
      developingCategoryIds: developing,
      weakCategoryIds: weak,
      recommendedSkillIds: weakSkillIds,
    });
    setDone(true);
  }

  if (!started) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center max-w-xl mx-auto">
        <h1 className="text-xl font-bold text-slate-900 mb-2">Diagnostic Test</h1>
        <p className="text-slate-600 text-sm mb-4">
          {DIAGNOSTIC_SKILL_IDS.length} questions covering mental math, business math, profitability, market sizing,
          business fundamentals, structuring, and data interpretation. Takes about 20-30 minutes. This establishes
          your baseline and generates a personalized learning path.
        </p>
        {existingResult && (
          <p className="text-xs text-slate-400 mb-4">
            You last took this on {new Date(existingResult.timestamp).toLocaleDateString()}, scoring {existingResult.overallScore}%.
          </p>
        )}
        <button onClick={() => setStarted(true)} className="rounded-lg bg-blue-700 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-800">
          Start Diagnostic
        </button>
      </div>
    );
  }

  if (done) {
    return <DiagnosticResults moduleTally={moduleTally} />;
  }

  const current = questions[index];
  if (!current) return null;

  return (
    <div className="max-w-2xl mx-auto flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-500">
          Question {index + 1} of {questions.length}
        </p>
        <div className="h-1.5 w-40 rounded-full bg-slate-100 overflow-hidden">
          <div className="h-full bg-blue-600" style={{ width: `${((index + 1) / questions.length) * 100}%` }} />
        </div>
      </div>
      <QuestionRenderer key={current.question.id} question={current.question} onAnswered={handleAnswered} onNext={handleNext} />
    </div>
  );
}

function DiagnosticResults({ moduleTally }: { moduleTally: Record<string, { correct: number; total: number }> }) {
  const entries = Object.entries(moduleTally)
    .map(([moduleId, t]) => ({ moduleId, name: MODULE_BY_ID.get(moduleId)?.name ?? moduleId, pct: Math.round((t.correct / t.total) * 100) }))
    .sort((a, b) => a.pct - b.pct);

  const overall = Math.round(entries.reduce((s, e) => s + e.pct, 0) / Math.max(1, entries.length));

  return (
    <div className="max-w-2xl mx-auto flex flex-col gap-6">
      <div className="rounded-2xl border border-blue-100 bg-blue-50 p-6 text-center">
        <p className="text-sm font-medium text-blue-700 uppercase tracking-wide">Your Current Level</p>
        <p className="text-4xl font-bold text-blue-900 mt-1">{overall}%</p>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-5">
        <h2 className="font-bold text-slate-900 mb-3">By Category</h2>
        <div className="flex flex-col gap-2">
          {entries.map((e) => (
            <div key={e.moduleId} className="flex items-center justify-between text-sm">
              <span className="text-slate-700">{e.name}</span>
              <span
                className={`font-semibold ${
                  e.pct >= 70 ? "text-emerald-600" : e.pct >= 40 ? "text-amber-600" : "text-red-500"
                }`}
              >
                {e.pct}% — {e.pct >= 70 ? "Strong" : e.pct >= 40 ? "Developing" : "Weak"}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-center gap-3">
        <Link href="/learn" className="rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800">
          Start Learning
        </Link>
        <Link href="/" className="rounded-lg bg-slate-100 px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-200">
          Back Home
        </Link>
      </div>
    </div>
  );
}

export default function DiagnosticPage() {
  return (
    <HydrationGate>
      <div className="mx-auto max-w-4xl px-4 sm:px-6 py-8">
        <DiagnosticRunner />
      </div>
    </HydrationGate>
  );
}
