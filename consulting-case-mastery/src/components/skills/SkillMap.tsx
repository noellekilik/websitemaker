"use client";

import Link from "next/link";
import { useState } from "react";
import { getAllModulesWithSkills } from "@/lib/curriculum";
import { useProgressStore } from "@/lib/store";
import { MasteryBar } from "@/components/mastery/MasteryBar";

export function SkillMap() {
  const mastery = useProgressStore((s) => s.mastery);
  const modulesWithSkills = getAllModulesWithSkills();
  const [openModules, setOpenModules] = useState<Record<string, boolean>>({ "mental-math": true, "case-math": true });

  return (
    <div className="flex flex-col gap-4">
      {modulesWithSkills.map(({ module, skills }) => {
        const isOpen = openModules[module.id] ?? false;
        const scores = skills.map((s) => mastery[s.id]?.score ?? 0);
        const avgScore = scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : 0;

        return (
          <div key={module.id} className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
            <button
              onClick={() => setOpenModules((o) => ({ ...o, [module.id]: !isOpen }))}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left hover:bg-slate-50"
            >
              <div className="flex items-center gap-3">
                <span className="h-3 w-3 shrink-0 rounded-full" style={{ backgroundColor: module.color }} />
                <div>
                  <div className="font-semibold text-slate-900">
                    Module {module.order} · {module.title}
                  </div>
                  <div className="text-xs text-slate-500">{module.description}</div>
                </div>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <span className="hidden text-xs font-medium text-slate-400 sm:inline">{skills.length} skills</span>
                <div className="w-24">
                  <MasteryBar score={avgScore} showLabel={false} size="sm" />
                </div>
                <svg className={`h-4 w-4 text-slate-400 transition-transform ${isOpen ? "rotate-180" : ""}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </button>

            {isOpen && (
              <div className="grid grid-cols-1 gap-2 border-t border-slate-100 px-5 py-4 sm:grid-cols-2 lg:grid-cols-3">
                {skills.map((skill) => {
                  const score = mastery[skill.id]?.score ?? 0;
                  return (
                    <Link
                      key={skill.id}
                      href={`/learn/${skill.id}`}
                      className="flex flex-col gap-2 rounded-lg border border-slate-100 p-3 transition-colors hover:border-blue-200 hover:bg-blue-50/40"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="text-xs font-semibold text-slate-400">{skill.code}</span>
                      </div>
                      <div className="text-sm font-medium leading-snug text-slate-800">{skill.name}</div>
                      <MasteryBar score={score} size="sm" />
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
