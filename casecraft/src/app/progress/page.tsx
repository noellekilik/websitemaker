"use client";

import Link from "next/link";
import HydrationGate from "@/components/HydrationGate";
import StatCard from "@/components/StatCard";
import ProgressBar from "@/components/ProgressBar";
import { useStore } from "@/lib/store";
import { ALL_SKILLS } from "@/lib/curriculum";
import { MODULES } from "@/lib/curriculum/modules";
import { skillsForModule } from "@/lib/curriculum";
import { overallReadiness } from "@/lib/mastery";
import { strongestSkills, weakestSkills } from "@/lib/practiceEngine";

function ProgressContent() {
  const progress = useStore((s) => s.progress);
  const mastery = progress.mastery;

  const readiness = overallReadiness(mastery, ALL_SKILLS.length);
  const masteredCount = Object.values(mastery).filter((m) => m.score >= 90).length;
  const accuracy = progress.totalQuestionsAnswered > 0 ? Math.round((progress.totalCorrect / progress.totalQuestionsAnswered) * 100) : 0;
  const estimatedMinutes = progress.studyTimeMinutes + Math.round(progress.totalQuestionsAnswered * 0.75);

  const weakest = weakestSkills(mastery, 5);
  const strongest = strongestSkills(mastery, 5);

  const recentSkillIds = Array.from(new Set([...progress.attempts].reverse().map((a) => a.skillId))).slice(0, 6);

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 py-8 flex flex-col gap-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Progress</h1>
        <p className="text-slate-500 text-sm mt-1">Your full case interview readiness picture.</p>
      </div>

      <section className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <StatCard label="Overall Readiness" value={`${readiness}%`} />
        <StatCard label="Skills Mastered" value={`${masteredCount} / ${ALL_SKILLS.length}`} />
        <StatCard label="Questions Attempted" value={progress.totalQuestionsAnswered} />
        <StatCard label="Overall Accuracy" value={`${accuracy}%`} />
        <StatCard label="Current Streak" value={`${progress.streakDays} days`} />
        <StatCard label="Time Studied (est.)" value={`${estimatedMinutes} min`} />
        <StatCard label="Cases Completed" value={progress.completedCaseIds.length} />
        <StatCard label="Behavioral Stories" value={progress.behavioralStories.length} />
      </section>

      <section>
        <h2 className="font-bold text-slate-900 mb-3">Skill Map — Mastery by Module</h2>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 flex flex-col gap-3">
          {MODULES.map((mod) => {
            const skills = skillsForModule(mod.id);
            const avg = skills.length > 0 ? Math.round(skills.reduce((sum, s) => sum + (mastery[s.id]?.score ?? 0), 0) / skills.length) : 0;
            return <ProgressBar key={mod.id} score={avg} label={mod.name} />;
          })}
        </div>
      </section>

      <div className="grid md:grid-cols-2 gap-6">
        <section className="rounded-2xl border border-slate-200 bg-white p-5">
          <h2 className="font-bold text-slate-900 mb-3">Weakest 5 Skills</h2>
          {weakest.length === 0 ? (
            <p className="text-sm text-slate-500">No data yet.</p>
          ) : (
            <div className="flex flex-col gap-2.5">
              {weakest.map(({ skill, score }) => (
                <ProgressBar key={skill.id} score={score} label={skill.name} />
              ))}
            </div>
          )}
        </section>
        <section className="rounded-2xl border border-slate-200 bg-white p-5">
          <h2 className="font-bold text-slate-900 mb-3">Strongest 5 Skills</h2>
          {strongest.length === 0 ? (
            <p className="text-sm text-slate-500">No data yet.</p>
          ) : (
            <div className="flex flex-col gap-2.5">
              {strongest.map(({ skill, score }) => (
                <ProgressBar key={skill.id} score={score} label={skill.name} />
              ))}
            </div>
          )}
        </section>
      </div>

      <section className="rounded-2xl border border-slate-200 bg-white p-5">
        <h2 className="font-bold text-slate-900 mb-3">Recently Practiced</h2>
        {recentSkillIds.length === 0 ? (
          <p className="text-sm text-slate-500">Nothing practiced yet.</p>
        ) : (
          <div className="flex flex-col gap-2">
            {recentSkillIds.map((id) => {
              const skill = ALL_SKILLS.find((s) => s.id === id);
              if (!skill) return null;
              return (
                <Link key={id} href={`/learn/${id}`} className="flex items-center justify-between text-sm hover:text-blue-700">
                  <span className="text-slate-700">{skill.name}</span>
                  <span className="text-slate-400">{mastery[id]?.score ?? 0}</span>
                </Link>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}

export default function ProgressPage() {
  return (
    <HydrationGate>
      <ProgressContent />
    </HydrationGate>
  );
}
