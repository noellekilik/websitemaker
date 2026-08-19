"use client";

import Link from "next/link";
import HydrationGate from "@/components/HydrationGate";
import { ALL_CASES } from "@/lib/cases";
import { useStore } from "@/lib/store";

const CASE_TYPE_LABELS: Record<string, string> = {
  profitability: "Profitability",
  "market-sizing": "Market Sizing",
  growth: "Growth",
  "market-entry": "Market Entry",
  pricing: "Pricing",
  operations: "Operations",
  ma: "M&A",
};

function GymContent() {
  const completed = useStore((s) => s.progress.completedCaseIds);

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 py-8 flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Case Gym</h1>
        <p className="text-slate-500 text-sm mt-1">
          Full mini case simulations. Data reveals progressively as you make decisions — just like a real interview.
        </p>
      </div>
      <div className="grid sm:grid-cols-2 gap-4">
        {ALL_CASES.map((c) => (
          <Link
            key={c.id}
            href={`/gym/${c.id}`}
            className="flex flex-col gap-2 rounded-2xl border border-slate-200 bg-white p-5 hover:border-blue-300 hover:shadow-sm transition-all"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wide text-blue-600 bg-blue-50 rounded-full px-2.5 py-1">
                {CASE_TYPE_LABELS[c.caseType]}
              </span>
              {completed.includes(c.id) && <span className="text-xs font-medium text-emerald-600">✓ Completed</span>}
            </div>
            <p className="font-bold text-slate-900">{c.title}</p>
            <p className="text-xs text-slate-400">
              {c.clientName} · {c.industry} · Level {c.difficulty}
            </p>
            <p className="text-sm text-slate-600 line-clamp-3">{c.briefing}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default function GymPage() {
  return (
    <HydrationGate>
      <GymContent />
    </HydrationGate>
  );
}
