"use client";

import { useState } from "react";
import HydrationGate from "@/components/HydrationGate";
import { useStore } from "@/lib/store";
import { skillsWithAnyAttempt } from "@/lib/practiceEngine";
import { getSkill } from "@/lib/curriculum";
import MixedSession from "@/components/MixedSession";
import MasteryBadge from "@/components/MasteryBadge";

function MasterySetup({ onStart }: { onStart: (skillIds: string[]) => void }) {
  const mastery = useStore((s) => s.progress.mastery);
  const practiced = skillsWithAnyAttempt(mastery);
  const [selected, setSelected] = useState<Set<string>>(new Set(practiced.map((s) => s.id)));

  function toggle(id: string) {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  if (practiced.length < 3) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center max-w-xl mx-auto">
        <h1 className="text-xl font-bold text-slate-900 mb-2">Mastery Challenge</h1>
        <p className="text-slate-600 text-sm">
          Practice at least 3 skills first (via Learn or Practice) before unlocking a Mastery Challenge — it draws
          from skills you&apos;ve already started.
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto flex flex-col gap-4">
      <div>
        <h1 className="text-xl font-bold text-slate-900">Mastery Challenge</h1>
        <p className="text-slate-500 text-sm mt-1">
          10 mixed questions drawn from skills you&apos;ve practiced, at a challenging difficulty. Strong performance
          boosts mastery quickly; struggling flags specific lessons to revisit.
        </p>
      </div>
      <div className="rounded-2xl border border-slate-200 bg-white p-4 max-h-80 overflow-y-auto">
        <p className="text-xs font-semibold text-slate-500 uppercase mb-2">Include these skills</p>
        <div className="flex flex-col gap-1.5">
          {practiced.map((skill) => (
            <label key={skill.id} className="flex items-center gap-2 text-sm cursor-pointer">
              <input type="checkbox" checked={selected.has(skill.id)} onChange={() => toggle(skill.id)} className="rounded border-slate-300" />
              <span className="flex-1 text-slate-700">{skill.name}</span>
              <MasteryBadge score={mastery[skill.id]?.score ?? 0} size="sm" />
            </label>
          ))}
        </div>
      </div>
      <button
        disabled={selected.size === 0}
        onClick={() => onStart(Array.from(selected))}
        className="self-start rounded-lg bg-blue-700 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-800 disabled:bg-slate-200"
      >
        Start Challenge ({selected.size} skills)
      </button>
    </div>
  );
}

function MasteryContent() {
  const [skillIds, setSkillIds] = useState<string[] | null>(null);

  if (!skillIds) return <MasterySetup onStart={setSkillIds} />;

  return <MasteryChallengeRunner skillIds={skillIds} />;
}

function MasteryChallengeRunner({ skillIds }: { skillIds: string[] }) {
  const skills = skillIds.map((id) => getSkill(id)).filter((s): s is NonNullable<typeof s> => Boolean(s));
  return <MixedSession skillPool={skills} count={10} mode="mastery-challenge" />;
}

export default function MasteryPage() {
  return (
    <HydrationGate>
      <div className="mx-auto max-w-4xl px-4 sm:px-6 py-8">
        <MasteryContent />
      </div>
    </HydrationGate>
  );
}
