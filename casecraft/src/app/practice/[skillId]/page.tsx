"use client";

import { useParams, notFound } from "next/navigation";
import Link from "next/link";
import { getSkill } from "@/lib/curriculum";
import HydrationGate from "@/components/HydrationGate";
import PracticeSession from "@/components/PracticeSession";

function PracticeContent({ skillId }: { skillId: string }) {
  const skill = getSkill(skillId);
  if (!skill) return notFound();

  return (
    <div className="mx-auto max-w-2xl px-4 sm:px-6 py-8">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <Link href={`/learn/${skill.id}`} className="text-xs font-medium text-blue-600 hover:underline">
            ← {skill.name} Lesson
          </Link>
          <h1 className="text-xl font-bold text-slate-900 mt-1">Practice: {skill.name}</h1>
        </div>
      </div>
      <PracticeSession skill={skill} mode="practice" />
    </div>
  );
}

export default function PracticePage() {
  const params = useParams<{ skillId: string }>();
  return (
    <HydrationGate>
      <PracticeContent skillId={params.skillId} />
    </HydrationGate>
  );
}
