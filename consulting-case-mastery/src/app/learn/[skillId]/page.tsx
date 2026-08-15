"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useMemo, useState } from "react";
import { getModule, getQuestionForSkill, getSkill } from "@/lib/curriculum";
import { useProgressStore } from "@/lib/store";
import { QuestionCard } from "@/components/practice/QuestionCard";
import { FeedbackPanel } from "@/components/practice/FeedbackPanel";
import { MasteryBar } from "@/components/mastery/MasteryBar";
import type { AnswerValue } from "@/lib/grading";
import { formatCorrectAnswer, formatUserAnswer } from "@/lib/grading";

export default function LessonPage() {
  const params = useParams<{ skillId: string }>();
  const skillId = params.skillId;
  const skill = getSkill(skillId);
  const beginnerMode = useProgressStore((s) => s.beginnerMode);
  const mastery = useProgressStore((s) => s.mastery[skillId]);
  const recordAttempt = useProgressStore((s) => s.recordAttempt);

  const [pending, setPending] = useState<{ answer: AnswerValue; correct: boolean; hintsUsed: number } | null>(null);

  const fallbackQuestion = useMemo(() => {
    if (skill?.lesson) return skill.lesson.yourTurnQuestion;
    return getQuestionForSkill(skillId, 1, { beginnerMode });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [skillId]);

  if (!skill) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center">
        <p className="text-slate-500">Skill not found.</p>
        <Link href="/learn" className="text-blue-700 hover:underline">
          Back to skill map
        </Link>
      </div>
    );
  }

  const moduleInfo = getModule(skill.moduleId);
  const lesson = skill.lesson;

  function handleAnswered(result: { answer: AnswerValue; correct: boolean; hintsUsed: number }) {
    const question = lesson?.yourTurnQuestion ?? fallbackQuestion;
    if (!question) return;
    setPending(result);
    recordAttempt({
      skillId,
      questionId: question.id,
      questionPrompt: question.prompt,
      difficulty: question.difficulty,
      correct: result.correct,
      hintsUsed: result.hintsUsed,
      userAnswer: formatUserAnswer(question, result.answer),
      correctAnswer: formatCorrectAnswer(question),
      explanation: question.explanationSteps.map((s) => `${s.label}: ${s.detail}`).join(" "),
      mistakeType: question.mistakeType,
      timeMs: 0,
    });
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
      <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-400">
        {moduleInfo?.title} &middot; {skill.code}
      </div>
      <div className="mb-2 flex items-start justify-between gap-3">
        <h1 className="text-2xl font-bold tracking-tight text-blue-950 sm:text-3xl">{skill.name}</h1>
      </div>
      <p className="mb-4 text-slate-600">{skill.shortDescription}</p>
      <div className="mb-8 max-w-xs">
        <MasteryBar score={mastery?.score ?? 0} />
      </div>

      {lesson ? (
        <div className="flex flex-col gap-6">
          <LessonSectionCard title="What is it?" number={1}>
            <p className="text-slate-700">{lesson.whatIsIt}</p>
          </LessonSectionCard>

          <LessonSectionCard title="Why does it matter in a case?" number={2}>
            <p className="text-slate-700">{lesson.whyItMatters}</p>
          </LessonSectionCard>

          {lesson.formula && (
            <LessonSectionCard title="Formula / Structure" number={3}>
              <div className="rounded-lg bg-blue-950 px-4 py-3 font-mono text-sm text-blue-50">{lesson.formula}</div>
            </LessonSectionCard>
          )}

          <LessonSectionCard title="Worked Example" number={4}>
            <ol className="flex flex-col gap-2">
              {lesson.workedExample.map((step, i) => (
                <li key={i} className="rounded-lg bg-slate-50 px-3 py-2 text-sm">
                  <span className="font-semibold text-slate-800">{step.label}: </span>
                  <span className="text-slate-700">{step.detail}</span>
                </li>
              ))}
            </ol>
          </LessonSectionCard>

          <LessonSectionCard title="Common Trap" number={5}>
            <p className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-900">{lesson.commonTrap}</p>
          </LessonSectionCard>

          <LessonSectionCard title="Your Turn" number={6}>
            {!pending && <QuestionCard key={fallbackQuestion?.id} question={lesson.yourTurnQuestion} onAnswered={handleAnswered} />}
            {pending && fallbackQuestion && (
              <FeedbackPanel question={lesson.yourTurnQuestion} answer={pending.answer} correct={pending.correct} onNext={() => setPending(null)} nextLabel="Try Another" />
            )}
          </LessonSectionCard>
        </div>
      ) : (
        <div className="flex flex-col gap-6">
          <LessonSectionCard title="Quick Overview" number={1}>
            <p className="text-slate-700">{skill.shortDescription}</p>
          </LessonSectionCard>
          <LessonSectionCard title="Your Turn" number={2}>
            {fallbackQuestion && !pending && <QuestionCard key={fallbackQuestion.id} question={fallbackQuestion} onAnswered={handleAnswered} />}
            {pending && fallbackQuestion && (
              <FeedbackPanel question={fallbackQuestion} answer={pending.answer} correct={pending.correct} onNext={() => setPending(null)} nextLabel="Try Another" />
            )}
          </LessonSectionCard>
        </div>
      )}

      <div className="mt-8 flex justify-center">
        <Link href={`/practice/${skillId}`} className="rounded-xl bg-blue-900 px-8 py-3 text-base font-semibold text-white shadow-sm transition-colors hover:bg-blue-800">
          Start Practice →
        </Link>
      </div>
    </div>
  );
}

function LessonSectionCard({ title, number, children }: { title: string; number: number; children: React.ReactNode }) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-3 flex items-center gap-2">
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-900 text-xs font-bold text-white">{number}</span>
        <h2 className="text-base font-semibold text-slate-900">{title}</h2>
      </div>
      {children}
    </section>
  );
}
