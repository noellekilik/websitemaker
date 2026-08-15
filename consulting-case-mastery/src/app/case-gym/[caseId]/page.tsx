"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { getCase } from "@/lib/curriculum/cases";
import { CaseSimulator } from "@/components/casegym/CaseSimulator";

export default function CaseGymDetailPage() {
  const params = useParams<{ caseId: string }>();
  const caseData = getCase(params.caseId);

  if (!caseData) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center">
        <p className="text-slate-500">Case not found.</p>
        <Link href="/case-gym" className="text-blue-700 hover:underline">
          Back to Case Gym
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6">
      <Link href="/case-gym" className="mb-3 inline-block text-sm font-medium text-slate-500 hover:underline">
        ← Case Gym
      </Link>
      <h1 className="mb-2 text-xl font-bold text-blue-950">{caseData.title}</h1>
      <p className="mb-6 rounded-xl border border-slate-200 bg-white p-4 text-sm leading-relaxed text-slate-700 shadow-sm">
        <span className="font-semibold text-slate-900">Client Brief: </span>
        {caseData.clientBrief}
      </p>
      <CaseSimulator caseData={caseData} />
    </div>
  );
}
