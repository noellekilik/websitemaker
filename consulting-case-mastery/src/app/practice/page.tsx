"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { getAllModulesWithSkills } from "@/lib/curriculum";
import { useProgressStore } from "@/lib/store";
import { MasteryBar } from "@/components/mastery/MasteryBar";

export default function PracticePickerPage() {
  const mastery = useProgressStore((s) => s.mastery);
  const [query, setQuery] = useState("");
  const modulesWithSkills = getAllModulesWithSkills();

  const filtered = useMemo(() => {
    if (!query.trim()) return modulesWithSkills;
    const q = query.toLowerCase();
    return modulesWithSkills
      .map(({ module, skills }) => ({ module, skills: skills.filter((s) => s.name.toLowerCase().includes(q) || module.title.toLowerCase().includes(q)) }))
      .filter(({ skills }) => skills.length > 0);
  }, [query, modulesWithSkills]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold tracking-tight text-blue-950 sm:text-3xl">Practice</h1>
        <p className="mt-1 text-slate-500">Pick a skill for unlimited, adaptive practice questions.</p>
      </div>

      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search skills..."
        className="mb-6 w-full max-w-md rounded-lg border border-slate-300 px-4 py-2.5 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
      />

      <div className="flex flex-col gap-6">
        {filtered.map(({ module, skills }) => (
          <div key={module.id}>
            <h2 className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-500">
              <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: module.color }} />
              {module.title}
            </h2>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {skills.map((skill) => {
                const score = mastery[skill.id]?.score ?? 0;
                return (
                  <Link key={skill.id} href={`/practice/${skill.id}`} className="rounded-lg border border-slate-200 bg-white p-3 shadow-sm transition-colors hover:border-blue-300">
                    <div className="mb-2 text-sm font-medium text-slate-800">{skill.name}</div>
                    <MasteryBar score={score} size="sm" />
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
