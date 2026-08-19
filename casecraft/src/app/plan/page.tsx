"use client";

import Link from "next/link";
import HydrationGate from "@/components/HydrationGate";
import { useStore } from "@/lib/store";
import { newId } from "@/lib/store";
import { recommendedSkill } from "@/lib/practiceEngine";
import { StudyPlanTask } from "@/lib/types";

const MINUTE_OPTIONS = [15, 30, 45, 60, 90];

function todayStr(): string {
  return new Date().toISOString().slice(0, 10);
}

function buildTasks(minutes: number, weakSkillId: string, weakSkillName: string, mistakeCount: number): StudyPlanTask[] {
  const questionCount = Math.max(5, Math.round(minutes * 0.7));
  const tasks: StudyPlanTask[] = [
    { id: newId(), label: `${questionCount} mixed practice questions`, kind: "practice", targetCount: questionCount, done: false },
    { id: newId(), label: `Learn: ${weakSkillName}`, kind: "lesson", targetSkillId: weakSkillId, done: false },
  ];
  if (mistakeCount > 0) {
    tasks.push({ id: newId(), label: `Review ${Math.min(mistakeCount, 8)} mistakes from your error log`, kind: "review", targetCount: Math.min(mistakeCount, 8), done: false });
  }
  if (minutes >= 45) {
    tasks.push({ id: newId(), label: "1 mini case in Case Gym", kind: "case", targetCount: 1, done: false });
  }
  return tasks;
}

function PlanContent() {
  const progress = useStore((s) => s.progress);
  const setStudyPlan = useStore((s) => s.setStudyPlan);
  const toggleStudyTask = useStore((s) => s.toggleStudyTask);

  const plan = progress.studyPlan?.date === todayStr() ? progress.studyPlan : null;
  const weak = recommendedSkill(progress.mastery);
  const unresolvedMistakes = progress.errorLog.filter((e) => !e.resolved).length;

  function startPlan(minutes: number) {
    setStudyPlan({
      date: todayStr(),
      minutesGoal: minutes,
      tasks: buildTasks(minutes, weak.id, weak.name, unresolvedMistakes),
    });
  }

  return (
    <div className="mx-auto max-w-2xl px-4 sm:px-6 py-8 flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Study Plan</h1>
        <p className="text-slate-500 text-sm mt-1">Pick how much time you have today, and we&apos;ll build your task list.</p>
      </div>

      {!plan ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <p className="text-sm font-medium text-slate-700 mb-3">How much time do you have today?</p>
          <div className="flex gap-2 flex-wrap">
            {MINUTE_OPTIONS.map((m) => (
              <button
                key={m}
                onClick={() => startPlan(m)}
                className="rounded-full border border-slate-200 px-5 py-2 text-sm font-medium text-slate-700 hover:border-blue-400 hover:bg-blue-50"
              >
                {m} min
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="rounded-2xl border border-blue-100 bg-blue-50/60 p-6">
          <div className="flex items-center justify-between mb-4">
            <p className="font-bold text-slate-900">Today&apos;s Plan ({plan.minutesGoal} min)</p>
            <button onClick={() => setStudyPlan({ ...plan, tasks: [] })} className="text-xs text-slate-400 hover:underline">
              Clear
            </button>
          </div>
          <ul className="flex flex-col gap-2">
            {plan.tasks.map((t) => (
              <li key={t.id} className="flex items-center gap-3 rounded-lg bg-white border border-slate-200 px-3 py-2.5">
                <input type="checkbox" checked={t.done} onChange={() => toggleStudyTask(t.id)} className="rounded border-slate-300" />
                <span className={`flex-1 text-sm ${t.done ? "line-through text-slate-400" : "text-slate-800"}`}>{t.label}</span>
                {t.kind === "lesson" && t.targetSkillId && (
                  <Link href={`/learn/${t.targetSkillId}`} className="text-xs font-medium text-blue-600 hover:underline">
                    Go →
                  </Link>
                )}
                {t.kind === "practice" && (
                  <Link href="/mixed" className="text-xs font-medium text-blue-600 hover:underline">
                    Go →
                  </Link>
                )}
                {t.kind === "review" && (
                  <Link href="/errors" className="text-xs font-medium text-blue-600 hover:underline">
                    Go →
                  </Link>
                )}
                {t.kind === "case" && (
                  <Link href="/gym" className="text-xs font-medium text-blue-600 hover:underline">
                    Go →
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default function PlanPage() {
  return (
    <HydrationGate>
      <PlanContent />
    </HydrationGate>
  );
}
