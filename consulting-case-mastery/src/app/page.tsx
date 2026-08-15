"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useProgressStore } from "@/lib/store";
import { todayIso } from "@/lib/storage";
import { readinessPercent, recommendedNextSkillId, skillsInProgressCount, skillsMasteredCount, weakestSkills } from "@/lib/analytics";
import { getSkill } from "@/lib/curriculum";
import { generateStudyPlan } from "@/lib/studyPlan";
import { MasteryBar } from "@/components/mastery/MasteryBar";

const MINUTE_OPTIONS = [15, 30, 45, 60, 90];

export default function HomePage() {
  const mastery = useProgressStore((s) => s.mastery);
  const streak = useProgressStore((s) => s.streakDays);
  const dailyActivity = useProgressStore((s) => s.dailyActivity);
  const errorLog = useProgressStore((s) => s.errorLog);
  const studyPlan = useProgressStore((s) => s.studyPlan);
  const setStudyPlan = useProgressStore((s) => s.setStudyPlan);
  const toggleStudyTask = useProgressStore((s) => s.toggleStudyTask);
  const diagnosticTaken = useProgressStore((s) => s.diagnosticTaken);

  const [pickerOpen, setPickerOpen] = useState(!studyPlan || studyPlan.date !== todayIso());

  const today = dailyActivity[todayIso()] ?? { questionsAnswered: 0, correct: 0, minutesStudied: 0 };
  const accuracyToday = today.questionsAnswered > 0 ? Math.round((today.correct / today.questionsAnswered) * 100) : null;

  const weak = useMemo(() => weakestSkills(mastery, 5), [mastery]);
  const readiness = readinessPercent(mastery);
  const mastered = skillsMasteredCount(mastery);
  const inProgress = skillsInProgressCount(mastery);
  const recommendedSkillId = recommendedNextSkillId(mastery);
  const recommendedSkill = getSkill(recommendedSkillId);
  const recentMistakes = errorLog.slice(0, 3);

  function startPlan(minutes: number) {
    const plan = generateStudyPlan(minutes, weak.map((w) => w.skillId), mastery, errorLog.length > 0);
    setStudyPlan(plan);
    setPickerOpen(false);
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <div className="mb-8">
        <h1 className="text-2xl font-bold tracking-tight text-blue-950 sm:text-3xl">Welcome back</h1>
        <p className="mt-1 text-slate-500">Here&rsquo;s where your case prep stands today.</p>
      </div>

      {/* Top stat row */}
      <div className="mb-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <StatCard label="Current Streak" value={`${streak} day${streak === 1 ? "" : "s"}`} accent="text-orange-600" />
        <StatCard label="Questions Today" value={String(today.questionsAnswered)} accent="text-blue-800" />
        <StatCard label="Accuracy Today" value={accuracyToday === null ? "—" : `${accuracyToday}%`} accent="text-emerald-600" />
        <StatCard label="Readiness" value={`${readiness}%`} accent="text-blue-900" />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Study plan */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-slate-900">Today&rsquo;s Plan</h2>
            {studyPlan && !pickerOpen && (
              <button onClick={() => setPickerOpen(true)} className="text-xs font-medium text-blue-700 hover:underline">
                Change study time
              </button>
            )}
          </div>

          {pickerOpen && (
            <div>
              <p className="mb-3 text-sm text-slate-600">How much time do you have today?</p>
              <div className="flex flex-wrap gap-2">
                {MINUTE_OPTIONS.map((m) => (
                  <button
                    key={m}
                    onClick={() => startPlan(m)}
                    className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:border-blue-500 hover:bg-blue-50 hover:text-blue-800"
                  >
                    {m} min
                  </button>
                ))}
              </div>
            </div>
          )}

          {!pickerOpen && studyPlan && (
            <div>
              <p className="mb-3 text-sm text-slate-500">{studyPlan.minutesGoal}-minute plan &middot; {studyPlan.tasks.filter((t) => t.done).length}/{studyPlan.tasks.length} complete</p>
              <ul className="flex flex-col gap-2">
                {studyPlan.tasks.map((task) => (
                  <li key={task.id} className="flex items-center gap-3 rounded-lg border border-slate-100 px-3 py-2.5">
                    <button
                      onClick={() => toggleStudyTask(task.id)}
                      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded border ${task.done ? "border-emerald-600 bg-emerald-600 text-white" : "border-slate-300"}`}
                    >
                      {task.done && "✓"}
                    </button>
                    <span className={`flex-1 text-sm ${task.done ? "text-slate-400 line-through" : "text-slate-800"}`}>{task.label}</span>
                    <TaskLink task={task} />
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Recommended next */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="mb-3 text-lg font-semibold text-slate-900">Recommended Next</h2>
          {recommendedSkill ? (
            <div>
              <div className="mb-1 text-xs font-semibold uppercase tracking-wide text-blue-700">{recommendedSkill.code}</div>
              <div className="mb-3 text-base font-medium text-slate-900">{recommendedSkill.name}</div>
              <p className="mb-4 text-sm text-slate-500">{recommendedSkill.shortDescription}</p>
              <Link href={`/learn/${recommendedSkill.id}`} className="inline-block rounded-lg bg-blue-900 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-800">
                Start Lesson →
              </Link>
            </div>
          ) : (
            <p className="text-sm text-slate-500">Complete the diagnostic to get a personalized recommendation.</p>
          )}

          {!diagnosticTaken && (
            <Link href="/diagnostic" className="mt-4 block rounded-lg border border-dashed border-blue-300 bg-blue-50/60 px-4 py-3 text-sm font-medium text-blue-800 hover:bg-blue-50">
              📋 Take the Diagnostic Test to build your learning path
            </Link>
          )}
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Skills mastered / in progress */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-lg font-semibold text-slate-900">Skill Progress</h2>
          <div className="mb-2 flex items-center justify-between text-sm">
            <span className="text-slate-600">Skills Mastered</span>
            <span className="font-semibold text-emerald-700">{mastered}</span>
          </div>
          <div className="mb-4 flex items-center justify-between text-sm">
            <span className="text-slate-600">Skills In Progress</span>
            <span className="font-semibold text-blue-700">{inProgress}</span>
          </div>
          <Link href="/progress" className="text-sm font-medium text-blue-700 hover:underline">
            View full progress →
          </Link>
        </div>

        {/* Weak areas */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-lg font-semibold text-slate-900">Weakest Skills</h2>
          {weak.length === 0 ? (
            <p className="text-sm text-slate-500">Start practicing to see your weak areas here.</p>
          ) : (
            <ul className="flex flex-col gap-3">
              {weak.map((w) => (
                <li key={w.skillId}>
                  <Link href={`/practice/${w.skillId}`} className="block">
                    <div className="mb-1 flex items-center justify-between text-sm">
                      <span className="text-slate-700">{w.name}</span>
                      <span className="font-medium text-slate-500">{Math.round(w.score)}</span>
                    </div>
                    <MasteryBar score={w.score} showLabel={false} size="sm" />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Recent mistakes */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-lg font-semibold text-slate-900">Recent Mistakes</h2>
          {recentMistakes.length === 0 ? (
            <p className="text-sm text-slate-500">No mistakes logged yet - nice work.</p>
          ) : (
            <ul className="flex flex-col gap-3">
              {recentMistakes.map((m) => (
                <li key={m.id} className="rounded-lg bg-red-50/60 px-3 py-2 text-sm">
                  <div className="line-clamp-2 text-slate-700">{m.questionPrompt}</div>
                  <div className="mt-1 text-xs font-medium text-red-600">{m.mistakeType.replace("-", " ")}</div>
                </li>
              ))}
            </ul>
          )}
          <Link href="/errors" className="mt-3 inline-block text-sm font-medium text-blue-700 hover:underline">
            View error log →
          </Link>
        </div>
      </div>
    </div>
  );
}

function StatCard({ label, value, accent }: { label: string; value: string; accent: string }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white px-4 py-4 shadow-sm">
      <div className="text-xs font-medium text-slate-500">{label}</div>
      <div className={`mt-1 text-2xl font-bold ${accent}`}>{value}</div>
    </div>
  );
}

function TaskLink({ task }: { task: { kind: string; targetId: string } }) {
  if (task.kind === "lesson") return <Link href={`/learn/${task.targetId}`} className="text-xs font-medium text-blue-700 hover:underline">Go →</Link>;
  if (task.kind === "practice" && task.targetId === "mixed") return <Link href="/mixed" className="text-xs font-medium text-blue-700 hover:underline">Go →</Link>;
  if (task.kind === "practice") return <Link href={`/practice/${task.targetId}`} className="text-xs font-medium text-blue-700 hover:underline">Go →</Link>;
  if (task.kind === "review") return <Link href="/errors" className="text-xs font-medium text-blue-700 hover:underline">Go →</Link>;
  if (task.kind === "case") return <Link href="/case-gym" className="text-xs font-medium text-blue-700 hover:underline">Go →</Link>;
  return null;
}
