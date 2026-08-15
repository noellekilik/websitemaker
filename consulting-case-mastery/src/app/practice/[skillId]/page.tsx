"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { getSkill, getModule } from "@/lib/curriculum";
import { PracticeSession } from "@/components/practice/PracticeSession";

export default function SkillPracticePage() {
  const params = useParams<{ skillId: string }>();
  const skillId = params.skillId;
  const skill = getSkill(skillId);

  if (!skill) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center">
        <p className="text-slate-500">Skill not found.</p>
      </div>
    );
  }

  const moduleInfo = getModule(skill.moduleId);

  return (
    <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <div className="text-xs font-semibold uppercase tracking-wide text-slate-400">{moduleInfo?.title}</div>
          <h1 className="text-xl font-bold text-blue-950">{skill.name}</h1>
        </div>
        <Link href={`/learn/${skillId}`} className="text-sm font-medium text-blue-700 hover:underline">
          View Lesson
        </Link>
      </div>

      <PracticeSession source={{ mode: "skill", skillId }} title={skill.name} />
    </div>
  );
}
