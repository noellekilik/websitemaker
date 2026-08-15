"use client";

import { useMemo } from "react";
import { useProgressStore } from "@/lib/store";
import { readinessPercent, skillsMasteredCount, strongestSkills, weakestSkills } from "@/lib/analytics";
import { getAllModulesWithSkills } from "@/lib/curriculum";
import { MasteryBar } from "@/components/mastery/MasteryBar";

export default function ProgressPage() {
  const mastery = useProgressStore((s) => s.mastery);
  const attempts = useProgressStore((s) => s.attempts);
  const streak = useProgressStore((s) => s.streakDays);
  const totalMinutes = useProgressStore((s) => s.totalMinutesStudied);

  const readiness = readinessPercent(mastery);
  const mastered = skillsMasteredCount(mastery);
  const totalAttempts = attempts.length;
  const totalCorrect = attempts.filter((a) => a.correct).length;
  const accuracy = totalAttempts > 0 ? Math.round((totalCorrect / totalAttempts) * 100) : 0;

  const weak = useMemo(() => weakestSkills(mastery, 5), [mastery]);
  const strong = useMemo(() => strongestSkills(mastery, 5), [mastery]);
  const modulesWithSkills = getAllModulesWithSkills();

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      <div className="mb-8">
        <h1 className="text-2xl font-bold tracking-tight text-blue-950 sm:text-3xl">Your Progress</h1>
        <p className="mt-1 text-slate-500">A full picture of where you stand across every module.</p>
      </div>

      <div className="mb-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        <Stat label="Readiness" value={`${readiness}%`} />
        <Stat label="Skills Mastered" value={String(mastered)} />
        <Stat label="Questions Attempted" value={String(totalAttempts)} />
        <Stat label="Accuracy" value={`${accuracy}%`} />
        <Stat label="Streak" value={`${streak}d`} />
        <Stat label="Minutes Studied" value={String(totalMinutes)} />
      </div>

      <div className="mb-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-lg font-semibold text-slate-900">Strongest Skills</h2>
          {strong.length === 0 ? (
            <p className="text-sm text-slate-500">Practice a few skills to see your strengths.</p>
          ) : (
            <ul className="flex flex-col gap-3">
              {strong.map((s) => (
                <li key={s.skillId}>
                  <div className="mb-1 flex justify-between text-sm">
                    <span className="text-slate-700">{s.name}</span>
                    <span className="font-medium text-emerald-700">{Math.round(s.score)}</span>
                  </div>
                  <MasteryBar score={s.score} showLabel={false} size="sm" />
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-lg font-semibold text-slate-900">Weakest Skills</h2>
          {weak.length === 0 ? (
            <p className="text-sm text-slate-500">Practice a few skills to see your weak spots.</p>
          ) : (
            <ul className="flex flex-col gap-3">
              {weak.map((s) => (
                <li key={s.skillId}>
                  <div className="mb-1 flex justify-between text-sm">
                    <span className="text-slate-700">{s.name}</span>
                    <span className="font-medium text-red-600">{Math.round(s.score)}</span>
                  </div>
                  <MasteryBar score={s.score} showLabel={false} size="sm" />
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="mb-4 text-lg font-semibold text-slate-900">Mastery by Module</h2>
        <div className="flex flex-col gap-4">
          {modulesWithSkills.map(({ module, skills }) => {
            const scores = skills.map((s) => mastery[s.id]?.score ?? 0);
            const avg = scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : 0;
            return (
              <div key={module.id}>
                <div className="mb-1 flex justify-between text-sm">
                  <span className="font-medium text-slate-700">{module.title}</span>
                  <span className="text-slate-500">{avg}%</span>
                </div>
                <MasteryBar score={avg} showLabel={false} />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white px-3 py-3 text-center shadow-sm">
      <div className="text-lg font-bold text-blue-950">{value}</div>
      <div className="text-[11px] font-medium text-slate-500">{label}</div>
    </div>
  );
}
