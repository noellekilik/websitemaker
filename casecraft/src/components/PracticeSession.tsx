"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Attempt, Question, Skill } from "@/lib/types";
import { useStore } from "@/lib/store";
import { nextQuestionForSkill } from "@/lib/practiceEngine";
import QuestionRenderer, { AnsweredResult } from "./QuestionRenderer";
import MasteryBadge from "./MasteryBadge";

export default function PracticeSession({
  skill,
  mode,
  sessionLength,
  onSessionComplete,
}: {
  skill: Skill;
  mode: Attempt["mode"];
  sessionLength?: number;
  onSessionComplete?: (stats: { correct: number; total: number }) => void;
}) {
  const getMastery = useStore((s) => s.getMastery);
  const recordAttempt = useStore((s) => s.recordAttempt);
  const mastery = useStore((s) => s.progress.mastery[skill.id]);

  const [question, setQuestion] = useState<Question | null>(null);
  const [seenIds, setSeenIds] = useState<string[]>([]);
  const [stats, setStats] = useState({ correct: 0, total: 0 });
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    loadNext([]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [skill.id]);

  function loadNext(exclude: string[]) {
    const level = getMastery(skill.id).currentLevel;
    const q = nextQuestionForSkill(skill, level, exclude);
    setQuestion(q);
  }

  function handleAnswered(result: AnsweredResult) {
    if (!question) return;
    recordAttempt({
      question,
      skillName: skill.name,
      userAnswer: result.userAnswerDisplay,
      correct: result.correct,
      hintsUsed: result.hintsUsed,
      mode,
    });
    setStats((s) => ({ correct: s.correct + (result.correct ? 1 : 0), total: s.total + 1 }));
  }

  function handleNext() {
    const nextSeen = question ? [...seenIds, question.id] : seenIds;
    setSeenIds(nextSeen);

    const nextTotal = stats.total;
    if (sessionLength && nextTotal >= sessionLength) {
      setFinished(true);
      onSessionComplete?.(stats);
      return;
    }
    loadNext(nextSeen);
  }

  if (finished) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center">
        <p className="text-lg font-bold text-slate-900">Session complete!</p>
        <p className="text-slate-600 mt-1">
          {stats.correct} / {stats.total} correct ({stats.total > 0 ? Math.round((stats.correct / stats.total) * 100) : 0}%)
        </p>
        <div className="flex items-center justify-center gap-3 mt-4">
          <button
            onClick={() => {
              setFinished(false);
              setStats({ correct: 0, total: 0 });
              setSeenIds([]);
              loadNext([]);
            }}
            className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
          >
            Practice Again
          </button>
          <Link href="/learn" className="rounded-lg bg-slate-100 px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-200">
            Back to Skill Map
          </Link>
        </div>
      </div>
    );
  }

  if (!question) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-slate-500">
        No practice questions available for this skill yet.
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between text-sm">
        <span className="text-slate-500">
          Question {stats.total + 1}
          {sessionLength ? ` / ${sessionLength}` : ""} · Session: {stats.correct}/{stats.total} correct
        </span>
        <MasteryBadge score={mastery?.score ?? 0} size="sm" />
      </div>
      <QuestionRenderer key={question.id} question={question} onAnswered={handleAnswered} onNext={handleNext} />
    </div>
  );
}
