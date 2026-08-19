"use client";

import { useParams, notFound } from "next/navigation";
import Link from "next/link";
import { getCase } from "@/lib/cases";
import HydrationGate from "@/components/HydrationGate";
import CaseGymPlayer from "@/components/CaseGymPlayer";

function CaseContent({ caseId }: { caseId: string }) {
  const miniCase = getCase(caseId);
  if (!miniCase) return notFound();

  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 py-8">
      <Link href="/gym" className="text-xs font-medium text-blue-600 hover:underline">
        ← Case Gym
      </Link>
      <h1 className="text-2xl font-bold text-slate-900 mt-2">{miniCase.title}</h1>
      <p className="text-slate-500 text-sm mt-1 mb-6">
        {miniCase.clientName} · {miniCase.industry}
      </p>
      <CaseGymPlayer miniCase={miniCase} />
    </div>
  );
}

export default function CaseGymPage() {
  const params = useParams<{ caseId: string }>();
  return (
    <HydrationGate>
      <CaseContent caseId={params.caseId} />
    </HydrationGate>
  );
}
