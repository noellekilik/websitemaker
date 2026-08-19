import { Question } from "@/lib/types";
import { formatCorrectAnswer } from "@/lib/grading";

export default function FeedbackPanel({ question, correct }: { question: Question; correct: boolean }) {
  return (
    <div
      className={`mt-4 rounded-xl border p-4 ${
        correct ? "border-emerald-200 bg-emerald-50" : "border-red-200 bg-red-50"
      }`}
    >
      <p className={`font-semibold text-sm mb-2 ${correct ? "text-emerald-700" : "text-red-700"}`}>
        {correct ? "✓ Correct!" : "✗ Not quite."}
      </p>

      {!correct && (
        <p className="text-sm text-slate-700 mb-2">
          <span className="font-medium">Correct answer:</span> {formatCorrectAnswer(question)}
        </p>
      )}

      <div className="text-sm text-slate-700">
        <p className="font-medium mb-1">Step by step:</p>
        <ol className="list-decimal list-inside space-y-1 text-slate-600">
          {question.explanationSteps.map((s, i) => (
            <li key={i}>{s}</li>
          ))}
        </ol>
      </div>

      {question.whyItMatters && (
        <p className="text-sm text-slate-600 mt-3">
          <span className="font-medium text-slate-800">Why it matters: </span>
          {question.whyItMatters}
        </p>
      )}

      {question.commonTrap && !correct && (
        <p className="text-sm text-amber-800 bg-amber-50 border border-amber-100 rounded-lg px-3 py-2 mt-3">
          <span className="font-semibold">Common trap: </span>
          {question.commonTrap}
        </p>
      )}

      {question.mentalShortcut && (
        <p className="text-sm text-blue-800 bg-blue-50 border border-blue-100 rounded-lg px-3 py-2 mt-2">
          <span className="font-semibold">Mental shortcut: </span>
          {question.mentalShortcut}
        </p>
      )}
    </div>
  );
}
