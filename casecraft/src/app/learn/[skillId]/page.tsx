"use client";

import { useParams, notFound } from "next/navigation";
import Link from "next/link";
import { getSkill } from "@/lib/curriculum";
import { MODULE_BY_ID } from "@/lib/curriculum/modules";
import HydrationGate from "@/components/HydrationGate";
import LessonView from "@/components/LessonView";
import MasteryBadge from "@/components/MasteryBadge";
import { useStore } from "@/lib/store";

function LessonContent({ skillId }: { skillId: string }) {
  const skill = getSkill(skillId);
  const mastery = useStore((s) => s.progress.mastery[skillId]);

  if (!skill) return notFound();
  const mod = MODULE_BY_ID.get(skill.moduleId);

  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 py-8">
      <div className="mb-6">
        <Link href="/learn" className="text-xs font-medium text-blue-600 hover:underline">
          ← Skill Map
        </Link>
        <p className="text-xs text-slate-400 mt-2">
          {mod?.name} · {skill.code}
        </p>
        <div className="flex items-center gap-3 mt-1">
          <h1 className="text-2xl font-bold text-slate-900">{skill.name}</h1>
          <MasteryBadge score={mastery?.score ?? 0} />
        </div>
        <p className="text-slate-500 text-sm mt-1.5">{skill.summary}</p>
      </div>
      <LessonView skill={skill} />
    </div>
  );
}

export default function LessonPage() {
  const params = useParams<{ skillId: string }>();
  return (
    <HydrationGate>
      <LessonContent skillId={params.skillId} />
    </HydrationGate>
  );
}
