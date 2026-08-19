"use client";

import { MODULES } from "@/lib/curriculum/modules";
import { skillsForModule } from "@/lib/curriculum";
import HydrationGate from "@/components/HydrationGate";
import SkillCard from "@/components/SkillCard";

function PracticeHubContent() {
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-8 flex flex-col gap-10">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Practice</h1>
        <p className="text-slate-500 text-sm mt-1">Pick a skill to jump straight into adaptive practice questions.</p>
      </div>
      {MODULES.map((mod) => {
        const skills = skillsForModule(mod.id);
        if (skills.length === 0) return null;
        return (
          <section key={mod.id} className="flex flex-col gap-3">
            <h2 className="text-lg font-bold text-slate-900">
              {mod.number}. {mod.name}
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {skills.map((skill) => (
                <SkillCard key={skill.id} skill={skill} />
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}

export default function PracticeHubPage() {
  return (
    <HydrationGate>
      <PracticeHubContent />
    </HydrationGate>
  );
}
