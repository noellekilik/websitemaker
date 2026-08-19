"use client";

import Link from "next/link";
import { useStore } from "@/lib/store";
import HydrationGate from "@/components/HydrationGate";
import StatCard from "@/components/StatCard";
import MasteryBadge from "@/components/MasteryBadge";
import BeginnerModeToggle from "@/components/BeginnerModeToggle";
import { ALL_SKILLS } from "@/lib/curriculum";
import { overallReadiness } from "@/lib/mastery";
import { bandForScore } from "@/lib/types";
import { recommendedSkill, weakestSkills } from "@/lib/practiceEngine";

function DashboardContent() {
  const progress = useStore((s) => s.progress);
  const mastery = progress.mastery;

  const readiness = overallReadiness(mastery, ALL_SKILLS.length);
  const masteredCount = Object.values(mastery).filter((m) => m.score >= 90).length;
  const inProgressCount = Object.values(mastery).filter((m) => m.score > 0 && m.score < 90).length;
  const accuracyToday = progress.questionsToday > 0 ? Math.round((progress.correctToday / progress.questionsToday) * 100) : 0;

  const weakest = weakestSkills(mastery, 5);
  const nextSkill = recommendedSkill(mastery);
  const recentMistakes = [...progress.errorLog].reverse().slice(0, 5);
  const dailyGoal = progress.studyPlan?.tasks.reduce((sum, t) => sum + (t.targetCount ?? 0), 0) || 20;

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-8 flex flex-col gap-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Welcome back</h1>
          <p className="text-slate-500 text-sm mt-1">Here&apos;s where your case interview prep stands today.</p>
        </div>
        <BeginnerModeToggle />
      </div>

      {/* Today */}
      <section className="rounded-2xl border border-blue-100 bg-blue-50/60 p-5">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-bold uppercase tracking-wide text-blue-700">Today</h2>
          <span className="text-sm font-semibold text-blue-700">
            {progress.questionsToday} / {dailyGoal} questions completed
          </span>
        </div>
        <div className="h-2.5 w-full rounded-full bg-blue-100 overflow-hidden mb-4">
          <div
            className="h-full rounded-full bg-blue-600 transition-all"
            style={{ width: `${Math.min(100, (progress.questionsToday / dailyGoal) * 100)}%` }}
          />
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div>
            <p className="text-xs text-slate-500">Current Focus</p>
            <p className="text-sm font-semibold text-slate-800">{nextSkill.name}</p>
          </div>
          <div>
            <p className="text-xs text-slate-500">Readiness Score</p>
            <p className="text-sm font-semibold text-slate-800">{readiness}</p>
          </div>
          <div>
            <p className="text-xs text-slate-500">Recommended next</p>
            <Link href={`/learn/${nextSkill.id}`} className="text-sm font-semibold text-blue-700 hover:underline">
              {nextSkill.name} →
            </Link>
          </div>
          <div>
            <p className="text-xs text-slate-500">Weak area</p>
            <p className="text-sm font-semibold text-slate-800">{weakest[0]?.skill.name ?? "Take the diagnostic!"}</p>
          </div>
        </div>
      </section>

      {/* Stat grid */}
      <section className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <StatCard label="Current Streak" value={`${progress.streakDays} 🔥`} sub="consecutive active days" />
        <StatCard label="Questions Today" value={progress.questionsToday} sub={`${progress.correctToday} correct`} />
        <StatCard label="Accuracy Today" value={`${accuracyToday}%`} />
        <StatCard label="Consulting Readiness" value={`${readiness}%`} sub={bandForScore(readiness)} />
        <StatCard label="Skills Mastered" value={masteredCount} sub={`of ${ALL_SKILLS.length} total`} />
        <StatCard label="Skills In Progress" value={inProgressCount} />
        <StatCard label="Total Answered" value={progress.totalQuestionsAnswered} />
        <StatCard label="Overall Accuracy" value={progress.totalQuestionsAnswered > 0 ? `${Math.round((progress.totalCorrect / progress.totalQuestionsAnswered) * 100)}%` : "—"} />
      </section>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Weakest skills */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5">
          <h2 className="text-sm font-bold text-slate-800 mb-3">Weakest Skills</h2>
          {weakest.length === 0 ? (
            <p className="text-sm text-slate-500">No practice data yet — take the Diagnostic to get started.</p>
          ) : (
            <ul className="flex flex-col gap-2.5">
              {weakest.map(({ skill, score }) => (
                <li key={skill.id} className="flex items-center justify-between gap-2">
                  <Link href={`/learn/${skill.id}`} className="text-sm text-slate-700 hover:text-blue-700 hover:underline truncate">
                    {skill.name}
                  </Link>
                  <MasteryBadge score={score} size="sm" />
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* Recent mistakes */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-bold text-slate-800">Recent Mistakes</h2>
            <Link href="/errors" className="text-xs font-medium text-blue-600 hover:underline">
              View error log →
            </Link>
          </div>
          {recentMistakes.length === 0 ? (
            <p className="text-sm text-slate-500">No mistakes logged yet. Keep it that way!</p>
          ) : (
            <ul className="flex flex-col gap-2.5">
              {recentMistakes.map((e) => (
                <li key={e.id} className="text-sm">
                  <p className="text-slate-700 line-clamp-1">{e.questionPrompt}</p>
                  <p className="text-xs text-red-500">{e.mistakeType}</p>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      {/* Quick links */}
      <section className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <Link href="/diagnostic" className="rounded-xl border border-slate-200 bg-white p-4 text-center hover:border-blue-300 hover:shadow-sm">
          <p className="font-semibold text-sm text-slate-800">Take Diagnostic</p>
          <p className="text-xs text-slate-500 mt-1">Find your baseline</p>
        </Link>
        <Link href="/mixed" className="rounded-xl border border-slate-200 bg-white p-4 text-center hover:border-blue-300 hover:shadow-sm">
          <p className="font-semibold text-sm text-slate-800">Mixed Practice</p>
          <p className="text-xs text-slate-500 mt-1">Random questions</p>
        </Link>
        <Link href="/gym" className="rounded-xl border border-slate-200 bg-white p-4 text-center hover:border-blue-300 hover:shadow-sm">
          <p className="font-semibold text-sm text-slate-800">Case Gym</p>
          <p className="text-xs text-slate-500 mt-1">Full mini cases</p>
        </Link>
        <Link href="/plan" className="rounded-xl border border-slate-200 bg-white p-4 text-center hover:border-blue-300 hover:shadow-sm">
          <p className="font-semibold text-sm text-slate-800">Study Plan</p>
          <p className="text-xs text-slate-500 mt-1">Today&apos;s tasks</p>
        </Link>
      </section>
    </div>
  );
}

export default function HomePage() {
  return (
    <HydrationGate>
      <DashboardContent />
    </HydrationGate>
  );
}
