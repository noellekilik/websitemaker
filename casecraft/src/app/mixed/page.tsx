"use client";

import { useState } from "react";
import HydrationGate from "@/components/HydrationGate";
import { ALL_SKILLS } from "@/lib/curriculum";
import MixedSession from "@/components/MixedSession";
import { DifficultyLevel } from "@/lib/types";

type DifficultyFilter = "beginner" | "intermediate" | "advanced" | "all";
type CategoryFilter = "math" | "strategy" | "fundamentals" | "all";
type CountFilter = 5 | 10 | 20 | null;

const MATH_MODULES = ["m1", "m2"];
const STRATEGY_MODULES = ["m6", "m7", "m8", "m9", "m15", "m16", "m17", "m18"];
const FUNDAMENTALS_MODULES = ["m3", "m4", "m19"];

const LEVEL_RANGES: Record<DifficultyFilter, [DifficultyLevel, DifficultyLevel] | undefined> = {
  beginner: [1, 2],
  intermediate: [3, 3],
  advanced: [4, 5],
  all: undefined,
};

function MixedSetup({ onStart }: { onStart: (args: { skillIds: string[]; count: CountFilter; range?: [DifficultyLevel, DifficultyLevel] }) => void }) {
  const [difficulty, setDifficulty] = useState<DifficultyFilter>("all");
  const [category, setCategory] = useState<CategoryFilter>("all");
  const [count, setCount] = useState<CountFilter>(10);

  function buildPool(): string[] {
    let modIds: string[] | null = null;
    if (category === "math") modIds = MATH_MODULES;
    else if (category === "strategy") modIds = STRATEGY_MODULES;
    else if (category === "fundamentals") modIds = FUNDAMENTALS_MODULES;

    return ALL_SKILLS.filter((s) => (modIds ? modIds.includes(s.moduleId) : true))
      .filter((s) => s.questions.length > 0 || s.generatorIds.length > 0)
      .map((s) => s.id);
  }

  return (
    <div className="max-w-2xl mx-auto flex flex-col gap-6">
      <div>
        <h1 className="text-xl font-bold text-slate-900">Mixed Practice</h1>
        <p className="text-slate-500 text-sm mt-1">Random questions across categories, at your chosen difficulty.</p>
      </div>

      <div>
        <p className="text-xs font-semibold text-slate-500 uppercase mb-2">Difficulty</p>
        <div className="flex gap-2 flex-wrap">
          {(["beginner", "intermediate", "advanced", "all"] as DifficultyFilter[]).map((d) => (
            <button
              key={d}
              onClick={() => setDifficulty(d)}
              className={`rounded-full px-4 py-1.5 text-sm font-medium border ${
                difficulty === d ? "bg-blue-600 border-blue-600 text-white" : "border-slate-200 text-slate-600 hover:bg-slate-50"
              }`}
            >
              {d === "all" ? "Everything" : d.charAt(0).toUpperCase() + d.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="text-xs font-semibold text-slate-500 uppercase mb-2">Category</p>
        <div className="flex gap-2 flex-wrap">
          {([
            ["math", "Math Only"],
            ["strategy", "Strategy Only"],
            ["fundamentals", "Business Fundamentals"],
            ["all", "Everything"],
          ] as [CategoryFilter, string][]).map(([c, label]) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={`rounded-full px-4 py-1.5 text-sm font-medium border ${
                category === c ? "bg-blue-600 border-blue-600 text-white" : "border-slate-200 text-slate-600 hover:bg-slate-50"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="text-xs font-semibold text-slate-500 uppercase mb-2">Question Count</p>
        <div className="flex gap-2 flex-wrap">
          {[5, 10, 20, null].map((c) => (
            <button
              key={String(c)}
              onClick={() => setCount(c as CountFilter)}
              className={`rounded-full px-4 py-1.5 text-sm font-medium border ${
                count === c ? "bg-blue-600 border-blue-600 text-white" : "border-slate-200 text-slate-600 hover:bg-slate-50"
              }`}
            >
              {c === null ? "Unlimited" : c}
            </button>
          ))}
        </div>
      </div>

      <button
        onClick={() => onStart({ skillIds: buildPool(), count, range: LEVEL_RANGES[difficulty] })}
        className="self-start rounded-lg bg-blue-700 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-800"
      >
        Start Practice
      </button>
    </div>
  );
}

function MixedContent() {
  const [config, setConfig] = useState<{ skillIds: string[]; count: CountFilter; range?: [DifficultyLevel, DifficultyLevel] } | null>(null);

  if (!config) return <MixedSetup onStart={setConfig} />;

  const skills = ALL_SKILLS.filter((s) => config.skillIds.includes(s.id));
  return <MixedSession skillPool={skills} count={config.count} mode="mixed" levelRange={config.range} />;
}

export default function MixedPage() {
  return (
    <HydrationGate>
      <div className="mx-auto max-w-4xl px-4 sm:px-6 py-8">
        <MixedContent />
      </div>
    </HydrationGate>
  );
}
