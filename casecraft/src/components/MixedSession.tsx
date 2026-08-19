"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Attempt, DifficultyLevel, Question, Skill } from "@/lib/types";
import { useStore } from "@/lib/store";
import { nextQuestionForSkill } from "@/lib/practiceEngine";
import QuestionRenderer, { AnsweredResult } from "./QuestionRenderer";

function randInt(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export default function MixedSession({
  skillPool,
  count,
  mode,
  levelRange,
}: {
  skillPool: Skill[];
  count: number | null;
  mode: Attempt["mode"];
  levelRange?: [DifficultyLevel, DifficultyLevel];
}) {
  const getMastery = useStore((s) => s.getMastery);
  const recordAttempt = useStore((s) => s.recordAttempt);

  const [current, setCurrent] = useState<{ skill: Skill; question: Question } | null>(null);
  const [stats, setStats] = useState({ correct: 0, total: 0 });
  const [wrongSkillIds, setWrongSkillIds] = useState<Set<string>>(new Set());
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    loadNext();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function pickSkill(): Skill {
    return skillPool[randInt(0, skillPool.length - 1)];
  }

  function loadNext() {
    if (skillPool.length === 0) {
      setCurrent(null);
      return;
    }
    let attempts = 0;
    let skill = pickSkill();
    let q: Question | null = null;
    while (attempts < 6 && !q) {
      skill = pickSkill();
      const level = levelRange ? (randInt(levelRange[0], levelRange[1]) as DifficultyLevel) : getMastery(skill.id).currentLevel;
      q = nextQuestionForSkill(skill, level, []);
      attempts++;
    }
    if (q) setCurrent({ skill, question: q });
  }

  function handleAnswered(result: AnsweredResult) {
    if (!current) return;
    recordAttempt({ question: current.question, skillName: current.skill.name, userAnswer: result.userAnswerDisplay, correct: result.correct, hintsUsed: result.hintsUsed, mode });
    setStats((s) => ({ correct: s.correct + (result.correct ? 1 : 0), total: s.total + 1 }));
    if (!result.correct) {
      setWrongSkillIds((prev) => new Set(prev).add(current.skill.id));
    }
  }

  function handleNext() {
    const nextTotal = stats.total;
    if (count && nextTotal >= count) {
      setFinished(true);
      return;
    }
    loadNext();
  }

  if (finished || (count === null && stats.total > 0 && !current)) {
    const pct = stats.total > 0 ? Math.round((stats.correct / stats.total) * 100) : 0;
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center max-w-xl mx-auto">
        <p className="text-lg font-bold text-slate-900">Session complete!</p>
        <p className="text-slate-600 mt-1">
          {stats.correct} / {stats.total} correct ({pct}%)
        </p>
        {wrongSkillIds.size > 0 && (
          <div className="mt-5 text-left">
            <p className="text-sm font-semibold text-slate-800 mb-2">Recommended review:</p>
            <ul className="flex flex-col gap-1.5">
              {Array.from(wrongSkillIds)
                .slice(0, 6)
                .map((id) => {
                  const skill = skillPool.find((s) => s.id === id);
                  if (!skill) return null;
                  return (
                    <li key={id}>
                      <Link href={`/learn/${id}`} className="text-sm text-blue-600 hover:underline">
                        {skill.name} →
                      </Link>
                    </li>
                  );
                })}
            </ul>
          </div>
        )}
        <button
          onClick={() => {
            setFinished(false);
            setStats({ correct: 0, total: 0 });
            setWrongSkillIds(new Set());
            loadNext();
          }}
          className="mt-5 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
        >
          Start Another Session
        </button>
      </div>
    );
  }

  if (!current) {
    return <p className="text-center text-slate-500">No questions available for this selection.</p>;
  }

  return (
    <div className="flex flex-col gap-4 max-w-2xl mx-auto">
      <div className="flex items-center justify-between text-sm">
        <span className="text-slate-500">
          Question {stats.total + 1}
          {count ? ` / ${count}` : ""} · {current.skill.name}
        </span>
        <span className="text-slate-400">
          {stats.correct}/{stats.total} correct
        </span>
      </div>
      <QuestionRenderer key={current.question.id} question={current.question} onAnswered={handleAnswered} onNext={handleNext} />
    </div>
  );
}
