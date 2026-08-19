"use client";

import Link from "next/link";
import { Skill } from "@/lib/types";
import { useStore } from "@/lib/store";
import MasteryBadge from "./MasteryBadge";

export default function SkillCard({ skill }: { skill: Skill }) {
  const mastery = useStore((s) => s.progress.mastery[skill.id]);
  const score = mastery?.score ?? 0;

  return (
    <Link
      href={`/learn/${skill.id}`}
      className="flex flex-col gap-2 rounded-xl border border-slate-200 bg-white p-4 hover:border-blue-300 hover:shadow-sm transition-all"
    >
      <div className="flex items-start justify-between gap-2">
        <span className="text-xs font-mono text-slate-400">{skill.code}</span>
        <MasteryBadge score={score} size="sm" />
      </div>
      <p className="font-semibold text-slate-900 text-sm leading-snug">{skill.name}</p>
      <p className="text-xs text-slate-500 line-clamp-2">{skill.summary}</p>
      {mastery && mastery.attempts > 0 && (
        <p className="text-[11px] text-slate-400 mt-1">
          {mastery.correct}/{mastery.attempts} correct
        </p>
      )}
    </Link>
  );
}
