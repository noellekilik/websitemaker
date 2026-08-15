"use client";

import { useState } from "react";
import type { Question } from "@/lib/types";
import { DIFFICULTY_LABELS } from "@/lib/types";
import type { AnswerValue } from "@/lib/grading";
import { gradeAnswer, isChoiceType, isNumericType, isOpenType } from "@/lib/grading";
import { ExhibitView } from "./ExhibitView";

interface QuestionCardProps {
  question: Question;
  onAnswered: (result: { answer: AnswerValue; correct: boolean; hintsUsed: number }) => void;
}

export function QuestionCard({ question: q, onAnswered }: QuestionCardProps) {
  const [selectedIndexes, setSelectedIndexes] = useState<number[]>([]);
  const [numericValue, setNumericValue] = useState("");
  const [order, setOrder] = useState<number[]>(() => q.orderItems?.map((_, i) => i) ?? []);
  const [matchSelections, setMatchSelections] = useState<Record<number, string>>({});
  const [openText, setOpenText] = useState("");
  const [showSample, setShowSample] = useState(false);
  const [hintsRevealed, setHintsRevealed] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const multi = q.type === "select-all";

  function toggleChoice(i: number) {
    if (multi) {
      setSelectedIndexes((cur) => (cur.includes(i) ? cur.filter((x) => x !== i) : [...cur, i]));
    } else {
      setSelectedIndexes([i]);
    }
  }

  function moveOrder(i: number, dir: -1 | 1) {
    setOrder((cur) => {
      const next = [...cur];
      const j = i + dir;
      if (j < 0 || j >= next.length) return cur;
      [next[i], next[j]] = [next[j], next[i]];
      return next;
    });
  }

  function submitChoice() {
    if (selectedIndexes.length === 0) {
      setError("Select an answer first.");
      return;
    }
    const answer: AnswerValue = { kind: "choice", indexes: selectedIndexes };
    onAnswered({ answer, correct: gradeAnswer(q, answer), hintsUsed: hintsRevealed });
  }

  function submitNumeric() {
    const value = numericValue.trim() === "" ? null : Number(numericValue);
    if (value === null || Number.isNaN(value)) {
      setError("Enter a number first.");
      return;
    }
    const answer: AnswerValue = { kind: "numeric", value };
    onAnswered({ answer, correct: gradeAnswer(q, answer), hintsUsed: hintsRevealed });
  }

  function submitOrdering() {
    const answer: AnswerValue = { kind: "ordering", order };
    onAnswered({ answer, correct: gradeAnswer(q, answer), hintsUsed: hintsRevealed });
  }

  function submitMatching() {
    if (Object.keys(matchSelections).length < (q.matchingPairs?.length ?? 0)) {
      setError("Match every item first.");
      return;
    }
    const answer: AnswerValue = { kind: "matching", selections: matchSelections };
    onAnswered({ answer, correct: gradeAnswer(q, answer), hintsUsed: hintsRevealed });
  }

  function selfAssess(correct: boolean) {
    const answer: AnswerValue = { kind: "open", text: openText, selfAssessedCorrect: correct };
    onAnswered({ answer, correct, hintsUsed: hintsRevealed });
  }

  const unitLabel = q.unit && q.unit !== "$" ? q.unit : "";
  const currencyPrefix = q.unit === "$" ? "$" : "";

  return (
    <div className="animate-fade-in rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <span className="rounded-full bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-800">
          Level {q.difficulty} · {DIFFICULTY_LABELS[q.difficulty]}
        </span>
      </div>

      {q.context && <p className="mb-3 whitespace-pre-line text-sm leading-relaxed text-slate-600">{q.context}</p>}
      {q.exhibit && <ExhibitView exhibit={q.exhibit} />}

      <p className="mb-5 text-lg font-medium leading-snug text-slate-900">{q.prompt}</p>

      {isChoiceType(q.type) && (
        <div className="mb-5 flex flex-col gap-2">
          {q.choices?.map((choice, i) => (
            <button
              key={i}
              onClick={() => {
                setError(null);
                toggleChoice(i);
              }}
              className={`rounded-lg border px-4 py-3 text-left text-sm transition-colors ${
                selectedIndexes.includes(i)
                  ? "border-blue-600 bg-blue-50 text-blue-900"
                  : "border-slate-200 text-slate-700 hover:border-slate-300 hover:bg-slate-50"
              }`}
            >
              <span className="mr-2 inline-block h-4 w-4 shrink-0 align-middle">
                {multi ? (
                  <span className={`inline-block h-4 w-4 rounded border ${selectedIndexes.includes(i) ? "border-blue-600 bg-blue-600" : "border-slate-300"}`} />
                ) : (
                  <span className={`inline-block h-4 w-4 rounded-full border ${selectedIndexes.includes(i) ? "border-blue-600 bg-blue-600" : "border-slate-300"}`} />
                )}
              </span>
              {choice}
            </button>
          ))}
        </div>
      )}

      {isNumericType(q.type) && (
        <div className="mb-5 flex items-center gap-2">
          {currencyPrefix && <span className="text-lg font-medium text-slate-500">{currencyPrefix}</span>}
          <input
            type="number"
            inputMode="decimal"
            value={numericValue}
            onChange={(e) => {
              setError(null);
              setNumericValue(e.target.value);
            }}
            placeholder="Type your answer"
            className="w-48 rounded-lg border border-slate-300 px-3 py-2 text-lg focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
          {unitLabel && <span className="text-lg font-medium text-slate-500">{unitLabel}</span>}
        </div>
      )}

      {q.type === "ordering" && (
        <div className="mb-5 flex flex-col gap-2">
          {order.map((itemIdx, pos) => (
            <div key={itemIdx} className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-100 text-xs font-semibold text-slate-600">{pos + 1}</span>
              <span className="flex-1 text-sm text-slate-700">{q.orderItems?.[itemIdx]}</span>
              <div className="flex gap-1">
                <button onClick={() => moveOrder(pos, -1)} disabled={pos === 0} className="rounded px-1.5 py-0.5 text-slate-500 hover:bg-slate-100 disabled:opacity-30">
                  ↑
                </button>
                <button onClick={() => moveOrder(pos, 1)} disabled={pos === order.length - 1} className="rounded px-1.5 py-0.5 text-slate-500 hover:bg-slate-100 disabled:opacity-30">
                  ↓
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {q.type === "matching" && (
        <div className="mb-5 flex flex-col gap-3">
          {q.matchingPairs?.map((pair, i) => (
            <div key={i} className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-3">
              <span className="text-sm font-medium text-slate-800 sm:w-56 sm:shrink-0">{pair.left}</span>
              <select
                value={matchSelections[i] ?? ""}
                onChange={(e) => {
                  setError(null);
                  setMatchSelections((cur) => ({ ...cur, [i]: e.target.value }));
                }}
                className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
              >
                <option value="" disabled>
                  Select a match...
                </option>
                {q.matchingPairs?.map((p, j) => (
                  <option key={j} value={p.right}>
                    {p.right}
                  </option>
                ))}
              </select>
            </div>
          ))}
        </div>
      )}

      {isOpenType(q.type) && (
        <div className="mb-5">
          <textarea
            value={openText}
            onChange={(e) => setOpenText(e.target.value)}
            disabled={showSample}
            rows={4}
            placeholder="Type your answer..."
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 disabled:bg-slate-50"
          />
          {showSample && (
            <div className="mt-3 rounded-lg border border-blue-100 bg-blue-50 p-4">
              <div className="mb-1 text-xs font-semibold uppercase tracking-wide text-blue-800">Sample Strong Answer</div>
              <p className="text-sm leading-relaxed text-blue-950">{q.sampleAnswer}</p>
            </div>
          )}
        </div>
      )}

      {q.hints.length > 0 && (
        <div className="mb-5">
          {hintsRevealed < q.hints.length && (
            <button
              onClick={() => setHintsRevealed((n) => n + 1)}
              className="text-sm font-medium text-amber-700 underline decoration-dotted underline-offset-4 hover:text-amber-800"
            >
              💡 Show hint {hintsRevealed + 1} of {q.hints.length} {hintsRevealed > 0 && "(reduces mastery points earned)"}
            </button>
          )}
          {hintsRevealed > 0 && (
            <ul className="mt-2 flex flex-col gap-1.5">
              {q.hints.slice(0, hintsRevealed).map((hint, i) => (
                <li key={i} className="rounded-md bg-amber-50 px-3 py-2 text-sm text-amber-900">
                  {hint}
                </li>
              ))}
            </ul>
          )}
        </div>
      )}

      {error && <p className="mb-3 text-sm font-medium text-red-600">{error}</p>}

      <div className="flex flex-wrap gap-3">
        {isChoiceType(q.type) && (
          <button onClick={submitChoice} className="rounded-lg bg-blue-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-800">
            Submit Answer
          </button>
        )}
        {isNumericType(q.type) && (
          <button onClick={submitNumeric} className="rounded-lg bg-blue-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-800">
            Submit Answer
          </button>
        )}
        {q.type === "ordering" && (
          <button onClick={submitOrdering} className="rounded-lg bg-blue-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-800">
            Submit Order
          </button>
        )}
        {q.type === "matching" && (
          <button onClick={submitMatching} className="rounded-lg bg-blue-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-800">
            Submit Matches
          </button>
        )}
        {isOpenType(q.type) && !showSample && (
          <button onClick={() => setShowSample(true)} className="rounded-lg bg-blue-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-800">
            Compare to Sample Answer
          </button>
        )}
        {isOpenType(q.type) && showSample && (
          <>
            <button onClick={() => selfAssess(true)} className="rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-700">
              My answer covered this well
            </button>
            <button onClick={() => selfAssess(false)} className="rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50">
              I need more practice on this
            </button>
          </>
        )}
      </div>
    </div>
  );
}
