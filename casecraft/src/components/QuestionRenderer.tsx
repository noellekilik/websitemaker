"use client";

import { useState } from "react";
import { Question } from "@/lib/types";
import { gradeAuto, gradingModeFor } from "@/lib/grading";
import TableView from "./TableView";
import ChartView from "./ChartView";
import HintPanel from "./HintPanel";
import FeedbackPanel from "./FeedbackPanel";
import NumericInput from "./question-types/NumericInput";
import MultipleChoice from "./question-types/MultipleChoice";
import SelectAll from "./question-types/SelectAll";
import ShortAnswerInput from "./question-types/ShortAnswerInput";
import OrderingInput from "./question-types/OrderingInput";
import MatchingInput from "./question-types/MatchingInput";

function shuffled<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export interface AnsweredResult {
  correct: boolean;
  hintsUsed: number;
  userAnswerDisplay: string;
}

export default function QuestionRenderer({
  question,
  onAnswered,
  onNext,
  showNext = true,
}: {
  question: Question;
  onAnswered: (r: AnsweredResult) => void;
  onNext: () => void;
  showNext?: boolean;
}) {
  const [numericValue, setNumericValue] = useState("");
  const [mcValue, setMcValue] = useState<string | null>(null);
  const [selectAllValue, setSelectAllValue] = useState<string[]>([]);
  const [shortAnswerValue, setShortAnswerValue] = useState("");
  const [orderValue, setOrderValue] = useState<string[]>(() => shuffled(question.orderItems ?? []));
  const [matchValue, setMatchValue] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [correct, setCorrect] = useState(false);
  const [hintsRevealed, setHintsRevealed] = useState(0);
  const [selfGraded, setSelfGraded] = useState<null | boolean>(null);

  const mode = gradingModeFor(question);

  // Options are kept in their authored order (deliberate — some questions rely on it).
  const shuffledOptions = question.options ?? [];

  function currentDisplayValue(): string {
    switch (question.kind) {
      case "numeric":
      case "percent":
      case "dollar":
      case "fill-equation":
        return numericValue;
      case "select-all":
        return selectAllValue.join(", ");
      case "ordering":
        return orderValue.join(" → ");
      case "matching":
        return Object.entries(matchValue)
          .map(([k, v]) => `${k}→${v}`)
          .join("; ");
      case "short-answer":
      case "structure-building":
      case "recommendation":
        return shortAnswerValue;
      default:
        return mcValue ?? shortAnswerValue;
    }
  }

  function canSubmit(): boolean {
    switch (question.kind) {
      case "numeric":
      case "percent":
      case "dollar":
      case "fill-equation":
        return numericValue.trim() !== "";
      case "select-all":
        return selectAllValue.length > 0;
      case "ordering":
        return orderValue.length > 0;
      case "matching":
        return Object.keys(matchValue).length === (question.matchPairs?.length ?? 0);
      case "short-answer":
      case "structure-building":
      case "recommendation":
        return shortAnswerValue.trim().length > 0;
      default:
        return question.options ? mcValue !== null : shortAnswerValue.trim().length > 0;
    }
  }

  function handleSubmit() {
    if (mode === "auto") {
      let value: string | string[] | Record<string, string> | null;
      switch (question.kind) {
        case "numeric":
        case "percent":
        case "dollar":
        case "fill-equation":
          value = numericValue;
          break;
        case "select-all":
          value = selectAllValue;
          break;
        case "ordering":
          value = orderValue;
          break;
        case "matching":
          value = matchValue;
          break;
        default:
          value = mcValue;
      }
      const isCorrect = gradeAuto(question, value);
      setCorrect(isCorrect);
      setSubmitted(true);
      onAnswered({ correct: isCorrect, hintsUsed: hintsRevealed, userAnswerDisplay: currentDisplayValue() });
    } else {
      setSubmitted(true);
    }
  }

  function handleSelfGrade(wasCorrect: boolean) {
    setSelfGraded(wasCorrect);
    setCorrect(wasCorrect);
    onAnswered({ correct: wasCorrect, hintsUsed: hintsRevealed, userAnswerDisplay: currentDisplayValue() });
  }

  const disabled = submitted;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-semibold uppercase tracking-wide text-blue-600 bg-blue-50 rounded-full px-2.5 py-1">
          Level {question.level}
        </span>
        {question.mistakeType && (
          <span className="text-xs text-slate-400">{question.mistakeType}</span>
        )}
      </div>

      {question.context && <p className="text-sm text-slate-500 italic mb-3">{question.context}</p>}

      {question.table && (
        <div className="mb-4">
          <TableView table={question.table} />
        </div>
      )}
      {question.chart && (
        <div className="mb-4">
          <ChartView chart={question.chart} />
        </div>
      )}

      <p className="text-base font-medium text-slate-900 mb-4">{question.prompt}</p>

      {!submitted && (
        <>
          {(question.kind === "numeric" || question.kind === "percent" || question.kind === "dollar" || question.kind === "fill-equation") && (
            <NumericInput question={question} value={numericValue} onChange={setNumericValue} disabled={disabled} />
          )}
          {question.kind === "select-all" && (
            <SelectAll question={{ ...question, options: shuffledOptions }} value={selectAllValue} onChange={setSelectAllValue} disabled={disabled} submitted={submitted} />
          )}
          {question.kind === "ordering" && <OrderingInput items={orderValue} onChange={setOrderValue} disabled={disabled} />}
          {question.kind === "matching" && question.matchPairs && (
            <MatchingInput pairs={question.matchPairs} value={matchValue} onChange={setMatchValue} disabled={disabled} submitted={submitted} />
          )}
          {(question.kind === "short-answer" || question.kind === "structure-building" || question.kind === "recommendation") && (
            <ShortAnswerInput value={shortAnswerValue} onChange={setShortAnswerValue} disabled={disabled} />
          )}
          {(question.kind === "multiple-choice" ||
            question.kind === "table-interpretation" ||
            question.kind === "chart-interpretation" ||
            question.kind === "case-prompt" ||
            question.kind === "error-identification") &&
            (question.options ? (
              <MultipleChoice question={{ ...question, options: shuffledOptions }} value={mcValue} onChange={setMcValue} disabled={disabled} submitted={submitted} />
            ) : (
              <ShortAnswerInput value={shortAnswerValue} onChange={setShortAnswerValue} disabled={disabled} />
            ))}

          <HintPanel hints={question.hints} revealedCount={hintsRevealed} onReveal={() => setHintsRevealed((h) => h + 1)} disabled={disabled} />

          <button
            type="button"
            disabled={!canSubmit()}
            onClick={handleSubmit}
            className="mt-4 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:bg-slate-200 disabled:text-slate-400"
          >
            Submit Answer
          </button>
        </>
      )}

      {submitted && mode === "auto" && (
        <>
          {(question.kind === "select-all") && (
            <SelectAll question={{ ...question, options: shuffledOptions }} value={selectAllValue} onChange={() => {}} disabled submitted />
          )}
          {question.kind === "matching" && question.matchPairs && (
            <MatchingInput pairs={question.matchPairs} value={matchValue} onChange={() => {}} disabled submitted />
          )}
          {(question.kind === "multiple-choice" ||
            question.kind === "table-interpretation" ||
            question.kind === "chart-interpretation" ||
            question.kind === "case-prompt" ||
            question.kind === "error-identification") &&
            question.options && <MultipleChoice question={{ ...question, options: shuffledOptions }} value={mcValue} onChange={() => {}} disabled submitted />}
          {question.kind === "ordering" && <p className="text-sm text-slate-500 mb-2">Your order: {orderValue.join(" → ")}</p>}
          {(question.kind === "numeric" || question.kind === "percent" || question.kind === "dollar" || question.kind === "fill-equation") && (
            <p className="text-sm text-slate-500 mb-2">
              Your answer: <span className="font-semibold text-slate-700">{numericValue}{question.kind === "percent" ? "%" : ""}</span>
            </p>
          )}
          <FeedbackPanel question={question} correct={correct} />
        </>
      )}

      {submitted && mode === "self" && (
        <>
          <p className="text-sm text-slate-500 mb-2 whitespace-pre-wrap">Your answer: <span className="text-slate-700">{shortAnswerValue}</span></p>
          <div className="rounded-xl border border-blue-200 bg-blue-50 p-4 mb-3">
            <p className="text-sm font-medium text-blue-900 mb-1">Model answer / key points:</p>
            <p className="text-sm text-blue-800">
              {Array.isArray(question.answer) ? question.answer.join(" · ") : String(question.answer)}
            </p>
          </div>
          {selfGraded === null ? (
            <div className="flex flex-col gap-2">
              <p className="text-sm text-slate-600">Compare your answer to the model above. Did you get the key idea right?</p>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => handleSelfGrade(true)}
                  className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700"
                >
                  I got it right
                </button>
                <button
                  type="button"
                  onClick={() => handleSelfGrade(false)}
                  className="rounded-lg bg-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-300"
                >
                  I need practice on this
                </button>
              </div>
            </div>
          ) : (
            <FeedbackPanel question={question} correct={correct} />
          )}
        </>
      )}

      {submitted && (mode === "auto" || selfGraded !== null) && showNext && (
        <button
          type="button"
          onClick={onNext}
          className="mt-4 rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
        >
          Next Question →
        </button>
      )}
    </div>
  );
}
