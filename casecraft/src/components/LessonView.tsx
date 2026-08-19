"use client";

import { useState } from "react";
import Link from "next/link";
import { Skill } from "@/lib/types";

function checkAnswer(userInput: string, answer: string | number): boolean {
  if (typeof answer === "number") {
    const v = parseFloat(userInput);
    if (Number.isNaN(v)) return false;
    return Math.abs(v - answer) <= Math.max(Math.abs(answer) * 0.02, 0.01);
  }
  return userInput.trim().toLowerCase() === String(answer).trim().toLowerCase();
}

export default function LessonView({ skill }: { skill: Skill }) {
  const { lesson } = skill;
  const [yourTurnValue, setYourTurnValue] = useState("");
  const [yourTurnMC, setYourTurnMC] = useState<string | null>(null);
  const [checked, setChecked] = useState(false);

  const isMC = lesson.yourTurn.kind === "multiple-choice" && lesson.yourTurn.options;
  const isCorrect = checked && checkAnswer(isMC ? yourTurnMC ?? "" : yourTurnValue, lesson.yourTurn.answer);

  return (
    <div className="flex flex-col gap-6">
      <section>
        <h2 className="text-sm font-semibold uppercase tracking-wide text-blue-600 mb-1.5">1. What is it?</h2>
        <p className="text-slate-700 leading-relaxed">{lesson.whatIsIt}</p>
      </section>

      <section>
        <h2 className="text-sm font-semibold uppercase tracking-wide text-blue-600 mb-1.5">2. Why does it matter in a case?</h2>
        <p className="text-slate-700 leading-relaxed">{lesson.whyItMatters}</p>
      </section>

      {lesson.formula && (
        <section>
          <h2 className="text-sm font-semibold uppercase tracking-wide text-blue-600 mb-1.5">3. Formula / Structure</h2>
          <p className="rounded-lg bg-slate-900 text-slate-50 px-4 py-3 font-mono text-sm">{lesson.formula}</p>
          {lesson.formulaNotes && <p className="text-sm text-slate-500 mt-2">{lesson.formulaNotes}</p>}
        </section>
      )}

      <section>
        <h2 className="text-sm font-semibold uppercase tracking-wide text-blue-600 mb-1.5">4. Worked Example</h2>
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="text-sm font-medium text-slate-800 mb-2">{lesson.workedExample.setup}</p>
          <ol className="list-decimal list-inside space-y-1 text-sm text-slate-600">
            {lesson.workedExample.steps.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ol>
          <p className="mt-2 text-sm font-semibold text-emerald-700">Answer: {lesson.workedExample.answer}</p>
        </div>
      </section>

      <section>
        <h2 className="text-sm font-semibold uppercase tracking-wide text-amber-600 mb-1.5">5. Common Trap</h2>
        <p className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">{lesson.commonTrap}</p>
      </section>

      <section>
        <h2 className="text-sm font-semibold uppercase tracking-wide text-blue-600 mb-1.5">6. Your Turn</h2>
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-sm font-medium text-slate-800 mb-3">{lesson.yourTurn.prompt}</p>

          {isMC ? (
            <div className="flex flex-col gap-2">
              {lesson.yourTurn.options?.map((opt) => (
                <button
                  key={opt.id}
                  disabled={checked}
                  onClick={() => setYourTurnMC(opt.id)}
                  className={`text-left rounded-lg border px-3 py-2 text-sm ${
                    yourTurnMC === opt.id ? "border-blue-400 bg-blue-50" : "border-slate-200 bg-white hover:border-slate-300"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          ) : (
            <input
              type={typeof lesson.yourTurn.answer === "number" ? "number" : "text"}
              value={yourTurnValue}
              disabled={checked}
              onChange={(e) => setYourTurnValue(e.target.value)}
              placeholder="Your answer"
              className="w-48 rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
            />
          )}

          {!checked ? (
            <button
              onClick={() => setChecked(true)}
              disabled={isMC ? yourTurnMC === null : yourTurnValue.trim() === ""}
              className="mt-3 block rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 disabled:bg-slate-200 disabled:text-slate-400"
            >
              Check Answer
            </button>
          ) : (
            <div className={`mt-3 rounded-lg px-3 py-2.5 text-sm ${isCorrect ? "bg-emerald-50 text-emerald-800" : "bg-red-50 text-red-800"}`}>
              <p className="font-semibold">{isCorrect ? "Correct!" : "Not quite."}</p>
              <p className="mt-1">{lesson.yourTurn.explanation}</p>
            </div>
          )}
        </div>
      </section>

      <Link
        href={`/practice/${skill.id}`}
        className="self-start rounded-lg bg-blue-700 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-800"
      >
        Start Practice →
      </Link>
    </div>
  );
}
