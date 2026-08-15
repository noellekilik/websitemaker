"use client";

import { useMemo, useState } from "react";
import type { DifficultyLevel, ModuleId } from "@/lib/types";
import { SKILLS } from "@/lib/curriculum/modules";
import { PracticeSession } from "@/components/practice/PracticeSession";

const CATEGORY_GROUPS: { id: string; label: string; moduleIds: ModuleId[] | "all" }[] = [
  { id: "everything", label: "Everything", moduleIds: "all" },
  { id: "math", label: "Math Only", moduleIds: ["mental-math", "case-math"] },
  { id: "strategy", label: "Strategy Only", moduleIds: ["growth-strategy", "market-entry", "structuring", "brainstorming", "synthesis", "recommendations"] },
  { id: "case-types", label: "Case Types", moduleIds: ["profitability", "market-sizing", "pricing", "operations", "ma-investment", "marketing-economics"] },
  { id: "fundamentals", label: "Business Fundamentals", moduleIds: ["business-fundamentals", "segmentation", "revenue-growth", "exhibits", "industry-intuition", "behavioral"] },
];

const DIFFICULTY_BANDS: { id: string; label: string; range: [DifficultyLevel, DifficultyLevel] | null }[] = [
  { id: "all", label: "All Levels", range: null },
  { id: "beginner", label: "Beginner (1-2)", range: [1, 2] },
  { id: "intermediate", label: "Intermediate (3)", range: [3, 3] },
  { id: "advanced", label: "Advanced (4-5)", range: [4, 5] },
];

const COUNT_OPTIONS = [5, 10, 20];

export default function MixedPracticePage() {
  const [categoryId, setCategoryId] = useState("everything");
  const [difficultyId, setDifficultyId] = useState("all");
  const [count, setCount] = useState<number | null>(10);
  const [started, setStarted] = useState(false);

  const category = CATEGORY_GROUPS.find((c) => c.id === categoryId)!;
  const difficulty = DIFFICULTY_BANDS.find((d) => d.id === difficultyId)!;

  const skillIds = useMemo(() => {
    const list = category.moduleIds === "all" ? SKILLS : SKILLS.filter((s) => (category.moduleIds as ModuleId[]).includes(s.moduleId));
    return list.map((s) => s.id);
  }, [category]);

  if (started) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6">
        <h1 className="mb-6 text-xl font-bold text-blue-950">Mixed Practice</h1>
        <PracticeSession
          source={{ mode: "mixed", skillIds, count: count ?? undefined, difficultyRange: difficulty.range ?? undefined }}
          title={`${category.label} · ${difficulty.label}`}
        />
        <button onClick={() => setStarted(false)} className="mt-4 text-sm font-medium text-slate-500 hover:underline">
          ← Change filters
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold tracking-tight text-blue-950 sm:text-3xl">Mixed Practice</h1>
        <p className="mt-1 text-slate-500">Random questions across categories - a great warm-up or review session.</p>
      </div>

      <FilterGroup label="Category">
        {CATEGORY_GROUPS.map((c) => (
          <FilterButton key={c.id} active={categoryId === c.id} onClick={() => setCategoryId(c.id)}>
            {c.label}
          </FilterButton>
        ))}
      </FilterGroup>

      <FilterGroup label="Difficulty">
        {DIFFICULTY_BANDS.map((d) => (
          <FilterButton key={d.id} active={difficultyId === d.id} onClick={() => setDifficultyId(d.id)}>
            {d.label}
          </FilterButton>
        ))}
      </FilterGroup>

      <FilterGroup label="Number of Questions">
        {COUNT_OPTIONS.map((c) => (
          <FilterButton key={c} active={count === c} onClick={() => setCount(c)}>
            {c}
          </FilterButton>
        ))}
        <FilterButton active={count === null} onClick={() => setCount(null)}>
          Unlimited
        </FilterButton>
      </FilterGroup>

      <button onClick={() => setStarted(true)} className="mt-4 rounded-xl bg-blue-900 px-8 py-3 text-base font-semibold text-white shadow-sm hover:bg-blue-800">
        Start Mixed Practice →
      </button>
    </div>
  );
}

function FilterGroup({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="mb-6">
      <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">{label}</div>
      <div className="flex flex-wrap gap-2">{children}</div>
    </div>
  );
}

function FilterButton({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      className={`rounded-lg border px-4 py-2 text-sm font-medium transition-colors ${
        active ? "border-blue-600 bg-blue-50 text-blue-900" : "border-slate-200 bg-white text-slate-600 hover:border-slate-300"
      }`}
    >
      {children}
    </button>
  );
}
