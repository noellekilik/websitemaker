"use client";

import { useEffect, useMemo, useState } from "react";
import type { DifficultyLevel, Question } from "@/lib/types";
import type { AnswerValue } from "@/lib/grading";
import { formatCorrectAnswer, formatUserAnswer } from "@/lib/grading";
import { useProgressStore } from "@/lib/store";
import { nextDifficulty, recentAttemptsForSkill } from "@/lib/adaptive";
import { getQuestionForSkill, getSkill } from "@/lib/curriculum";
import { randInt, makeRng } from "@/lib/random";
import { QuestionCard } from "./QuestionCard";
import { FeedbackPanel } from "./FeedbackPanel";
import { MasteryBar } from "@/components/mastery/MasteryBar";

export type QuestionSource =
  | { mode: "skill"; skillId: string; count?: number }
  | { mode: "mixed"; skillIds: string[]; count?: number; difficultyRange?: [DifficultyLevel, DifficultyLevel] }
  | { mode: "fixed"; questions: Question[] };

interface PracticeSessionProps {
  source: QuestionSource;
  title?: string;
  onSessionComplete?: (stats: { correct: number; total: number }) => void;
}

interface PendingResult {
  answer: AnswerValue;
  correct: boolean;
  hintsUsed: number;
}

export function PracticeSession({ source, title, onSessionComplete }: PracticeSessionProps) {
  const attempts = useProgressStore((s) => s.attempts);
  const mastery = useProgressStore((s) => s.mastery);
  const beginnerMode = useProgressStore((s) => s.beginnerMode);
  const recordAttempt = useProgressStore((s) => s.recordAttempt);

  const [answeredCount, setAnsweredCount] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [pending, setPending] = useState<PendingResult | null>(null);
  const [fixedIndex, setFixedIndex] = useState(0);
  const [questionKey, setQuestionKey] = useState(0);

  const totalTarget = source.mode === "fixed" ? source.questions.length : source.mode === "skill" ? source.count : source.mode === "mixed" ? source.count : undefined;

  const currentQuestion = useMemo<Question | undefined>(() => {
    if (source.mode === "fixed") {
      return source.questions[fixedIndex];
    }
    if (source.mode === "skill") {
      const recent = recentAttemptsForSkill(attempts, source.skillId);
      const diff = nextDifficulty(mastery[source.skillId], recent, beginnerMode);
      return getQuestionForSkill(source.skillId, diff, { beginnerMode });
    }
    // mixed
    const skillIds = source.skillIds;
    if (skillIds.length === 0) return undefined;
    const skillId = skillIds[Math.floor(Math.random() * skillIds.length)];
    let diff: DifficultyLevel;
    if (source.difficultyRange) {
      const rng = makeRng();
      diff = randInt(rng, source.difficultyRange[0], source.difficultyRange[1]) as DifficultyLevel;
    } else {
      const recent = recentAttemptsForSkill(attempts, skillId);
      diff = nextDifficulty(mastery[skillId], recent, beginnerMode);
    }
    return getQuestionForSkill(skillId, diff, { beginnerMode });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [questionKey, source, fixedIndex]);

  const sessionDone = totalTarget !== undefined && answeredCount >= totalTarget;

  useEffect(() => {
    if (sessionDone) onSessionComplete?.({ correct: correctCount, total: answeredCount });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sessionDone]);

  function handleAnswered(result: PendingResult) {
    if (!currentQuestion) return;
    setPending(result);
    setAnsweredCount((n) => n + 1);
    if (result.correct) setCorrectCount((n) => n + 1);

    recordAttempt({
      skillId: currentQuestion.skillId,
      questionId: currentQuestion.id,
      questionPrompt: currentQuestion.prompt,
      difficulty: currentQuestion.difficulty,
      correct: result.correct,
      hintsUsed: result.hintsUsed,
      userAnswer: formatUserAnswer(currentQuestion, result.answer),
      correctAnswer: formatCorrectAnswer(currentQuestion),
      explanation: currentQuestion.explanationSteps.map((s) => `${s.label}: ${s.detail}`).join(" "),
      mistakeType: currentQuestion.mistakeType,
      timeMs: 0,
    });
  }

  function handleNext() {
    setPending(null);
    if (source.mode === "fixed") setFixedIndex((i) => i + 1);
    setQuestionKey((k) => k + 1);
  }

  if (sessionDone) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
        <div className="mb-2 text-2xl font-bold text-blue-950">Session Complete 🎉</div>
        <p className="mb-4 text-slate-600">
          You answered {correctCount} of {answeredCount} correctly ({Math.round((correctCount / Math.max(1, answeredCount)) * 100)}%).
        </p>
      </div>
    );
  }

  if (!currentQuestion) {
    return <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-slate-500 shadow-sm">No more questions available.</div>;
  }

  const skillMastery = mastery[currentQuestion.skillId];
  const skillName = getSkill(currentQuestion.skillId)?.name;

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="text-sm font-semibold text-slate-500">{title ?? skillName}</div>
          {totalTarget !== undefined && (
            <div className="text-xs text-slate-400">
              Question {answeredCount + 1} of {totalTarget}
            </div>
          )}
        </div>
        <div className="flex items-center gap-4">
          {skillMastery && (
            <div className="w-40">
              <MasteryBar score={skillMastery.score} size="sm" />
            </div>
          )}
          <div className="text-sm text-slate-500">
            <span className="font-semibold text-emerald-600">{correctCount}</span> / {answeredCount} correct
          </div>
        </div>
      </div>

      {!pending && <QuestionCard key={currentQuestion.id} question={currentQuestion} onAnswered={handleAnswered} />}

      {pending && (
        <FeedbackPanel
          question={currentQuestion}
          answer={pending.answer}
          correct={pending.correct}
          onNext={handleNext}
          nextLabel={totalTarget !== undefined && answeredCount >= totalTarget ? "See Results" : "Next Question"}
        />
      )}
    </div>
  );
}
