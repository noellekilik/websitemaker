import Link from "next/link";
import { MINI_CASES } from "@/lib/curriculum/cases";

const CATEGORY_LABELS: Record<string, string> = {
  profitability: "Profitability",
  "market-sizing": "Market Sizing",
  growth: "Growth",
  "market-entry": "Market Entry",
  pricing: "Pricing",
  operations: "Operations",
  ma: "M&A",
};

export default function CaseGymPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold tracking-tight text-blue-950 sm:text-3xl">Case Gym</h1>
        <p className="mt-1 text-slate-500">Full mini case simulations with progressive data reveal. Make decisions like a real interview.</p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {MINI_CASES.map((c) => (
          <Link key={c.id} href={`/case-gym/${c.id}`} className="flex flex-col gap-2 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-colors hover:border-blue-300">
            <span className="w-fit rounded-full bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-800">{CATEGORY_LABELS[c.category]}</span>
            <h2 className="text-lg font-semibold text-slate-900">{c.title}</h2>
            <p className="line-clamp-3 text-sm text-slate-500">{c.clientBrief}</p>
            <span className="mt-1 text-xs font-medium text-slate-400">Difficulty {c.difficulty} · {c.stages.length} stages</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
