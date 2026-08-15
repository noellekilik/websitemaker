"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useProgressStore } from "@/lib/store";
import { practicedSkills } from "@/lib/analytics";
import { PracticeSession } from "@/components/practice/PracticeSession";
import { getSkill } from "@/lib/curriculum";

export default function MasteryChallengePage() {
  const mastery = useProgressStore((s) => s.mastery);
  const skills = useMemo(() => practicedSkills(mastery).sort((a, b) => a.score - b.score), [mastery]);

  const [selected, setSelected] = useState<string[]>([]);
  const [running, setRunning] = useState(false);
  const [result, setResult] = useState<{ correct: number; total: number } | null>(null);

  function toggle(skillId: string) {
    setSelected((cur) => (cur.includes(skillId) ? cur.filter((s) => s !== skillId) : [...cur, skillId]));
  }

  function autoSelect() {
    setSelected(skills.slice(0, 5).map((s) => s.skillId));
  }

  if (skills.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center">
        <div className="mb-3 text-4xl">🏆</div>
        <h1 className="mb-2 text-2xl font-bold text-blue-950">Mastery Challenge</h1>
        <p className="mb-6 text-slate-500">You need to practice at least one skill before starting a Mastery Challenge.</p>
        <Link href="/practice" className="rounded-lg bg-blue-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800">
          Go Practice →
        </Link>
      </div>
    );
  }

  if (running) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6">
        <h1 className="mb-6 text-xl font-bold text-blue-950">Mastery Challenge</h1>
        <PracticeSession source={{ mode: "mixed", skillIds: selected, count: 10 }} title="Mastery Challenge" onSessionComplete={setResult} />
        {result && <ChallengeResult result={result} selected={selected} />}
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold tracking-tight text-blue-950 sm:text-3xl">Mastery Challenge</h1>
        <p className="mt-1 text-slate-500">Pick skills you&rsquo;ve practiced before. You&rsquo;ll get 10 mixed questions across them.</p>
      </div>

      <button onClick={autoSelect} className="mb-4 rounded-lg border border-blue-300 bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-800 hover:bg-blue-100">
        Auto-select my 5 weakest skills
      </button>

      <div className="mb-6 grid grid-cols-1 gap-2 sm:grid-cols-2">
        {skills.map((s) => (
          <button
            key={s.skillId}
            onClick={() => toggle(s.skillId)}
            className={`flex items-center justify-between gap-2 rounded-lg border px-4 py-3 text-left text-sm ${
              selected.includes(s.skillId) ? "border-blue-600 bg-blue-50" : "border-slate-200 bg-white hover:border-slate-300"
            }`}
          >
            <span className="text-slate-800">{s.name}</span>
            <span className="text-xs font-semibold text-slate-500">{Math.round(s.score)}</span>
          </button>
        ))}
      </div>

      <button
        disabled={selected.length === 0}
        onClick={() => setRunning(true)}
        className="rounded-xl bg-blue-900 px-8 py-3 text-base font-semibold text-white shadow-sm hover:bg-blue-800 disabled:opacity-40"
      >
        Start Challenge ({selected.length} skill{selected.length === 1 ? "" : "s"}) →
      </button>
    </div>
  );
}

function ChallengeResult({ result, selected }: { result: { correct: number; total: number }; selected: string[] }) {
  const mastery = useProgressStore((s) => s.mastery);
  const pct = Math.round((result.correct / Math.max(1, result.total)) * 100);
  const strong = pct >= 70;

  const weakestInSet = [...selected].sort((a, b) => (mastery[a]?.score ?? 0) - (mastery[b]?.score ?? 0))[0];
  const weakestSkill = weakestInSet ? getSkill(weakestInSet) : undefined;

  return (
    <div className="mt-4 rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm">
      {strong ? (
        <p className="text-emerald-700">
          Strong performance ({pct}%)! Your mastery scores for these skills have increased.
        </p>
      ) : (
        <div>
          <p className="mb-3 text-amber-700">You scored {pct}% - a bit more practice will help lock this in.</p>
          {weakestSkill && (
            <Link href={`/learn/${weakestSkill.id}`} className="inline-block rounded-lg bg-blue-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800">
              Review: {weakestSkill.name} →
            </Link>
          )}
        </div>
      )}
    </div>
  );
}
