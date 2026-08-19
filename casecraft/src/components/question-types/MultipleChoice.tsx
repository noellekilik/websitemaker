import { Question } from "@/lib/types";

export default function MultipleChoice({
  question,
  value,
  onChange,
  disabled,
  submitted,
}: {
  question: Question;
  value: string | null;
  onChange: (v: string) => void;
  disabled: boolean;
  submitted: boolean;
}) {
  return (
    <div className="flex flex-col gap-2">
      {question.options?.map((opt) => {
        const isSelected = value === opt.id;
        const isCorrectOpt = submitted && opt.id === question.answer;
        const isWrongSelected = submitted && isSelected && opt.id !== question.answer;

        let cls = "border-slate-200 hover:border-slate-300 bg-white";
        if (isCorrectOpt) cls = "border-emerald-400 bg-emerald-50";
        else if (isWrongSelected) cls = "border-red-300 bg-red-50";
        else if (isSelected) cls = "border-blue-400 bg-blue-50";

        return (
          <button
            key={opt.id}
            type="button"
            disabled={disabled}
            onClick={() => onChange(opt.id)}
            className={`text-left rounded-lg border px-4 py-3 text-sm text-slate-800 transition-colors ${cls} disabled:cursor-default`}
          >
            {opt.label}
            {isCorrectOpt && <span className="ml-2 text-emerald-600 font-medium">✓ Correct</span>}
            {isWrongSelected && <span className="ml-2 text-red-500 font-medium">✗ Your answer</span>}
          </button>
        );
      })}
    </div>
  );
}
