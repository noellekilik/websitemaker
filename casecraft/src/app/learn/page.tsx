"use client";

import { MODULES } from "@/lib/curriculum/modules";
import { skillsForModule } from "@/lib/curriculum";
import HydrationGate from "@/components/HydrationGate";
import SkillCard from "@/components/SkillCard";
import { useStore } from "@/lib/store";
import ProgressBar from "@/components/ProgressBar";

function ModuleSection({ moduleId }: { moduleId: string }) {
  const mod = MODULES.find((m) => m.id === moduleId)!;
  const skills = skillsForModule(moduleId);
  const mastery = useStore((s) => s.progress.mastery);
  const avgScore =
    skills.length > 0 ? Math.round(skills.reduce((sum, sk) => sum + (mastery[sk.id]?.score ?? 0), 0) / skills.length) : 0;

  return (
    <section className="flex flex-col gap-3">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-slate-900">
            Module {mod.number}. {mod.name}
          </h2>
          <p className="text-sm text-slate-500 mt-0.5">{mod.description}</p>
        </div>
        <div className="w-40 shrink-0 pt-2">
          <ProgressBar score={avgScore} />
        </div>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {skills.map((skill) => (
          <SkillCard key={skill.id} skill={skill} />
        ))}
      </div>
    </section>
  );
}

function LearnContent() {
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-8 flex flex-col gap-10">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Skill Map</h1>
        <p className="text-slate-500 text-sm mt-1">
          20 modules, {MODULES.reduce((sum, m) => sum + skillsForModule(m.id).length, 0)} skills. Click any skill for its lesson, then practice.
        </p>
      </div>
      {MODULES.map((m) => (
        <ModuleSection key={m.id} moduleId={m.id} />
      ))}
    </div>
  );
}

export default function LearnPage() {
  return (
    <HydrationGate>
      <LearnContent />
    </HydrationGate>
  );
}
