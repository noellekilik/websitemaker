import { Question } from "@/lib/types";

export default function SelectAll({
  question,
  value,
  onChange,
  disabled,
  submitted,
}: {
  question: Question;
  value: string[];
  onChange: (v: string[]) => void;
  disabled: boolean;
  submitted: boolean;
}) {
  const correctSet = new Set(Array.isArray(question.answer) ? question.answer : []);

  function toggle(id: string) {
    if (value.includes(id)) onChange(value.filter((v) => v !== id));
    else onChange([...value, id]);
  }

  return (
    <div className="flex flex-col gap-2">
      {question.options?.map((opt) => {
        const isSelected = value.includes(opt.id);
        const isCorrectOpt = correctSet.has(opt.id);
        let cls = "border-slate-200 hover:border-slate-300 bg-white";
        if (submitted && isCorrectOpt) cls = "border-emerald-400 bg-emerald-50";
        else if (submitted && isSelected && !isCorrectOpt) cls = "border-red-300 bg-red-50";
        else if (isSelected) cls = "border-blue-400 bg-blue-50";

        return (
          <button
            key={opt.id}
            type="button"
            disabled={disabled}
            onClick={() => toggle(opt.id)}
            className={`flex items-center gap-3 text-left rounded-lg border px-4 py-3 text-sm text-slate-800 transition-colors ${cls} disabled:cursor-default`}
          >
            <span
              className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                isSelected ? "border-blue-500 bg-blue-500 text-white" : "border-slate-300"
              }`}
            >
              {isSelected && "✓"}
            </span>
            {opt.label}
            {submitted && isCorrectOpt && <span className="ml-auto text-emerald-600 text-xs font-medium">Correct</span>}
          </button>
        );
      })}
      <p className="text-xs text-slate-400 mt-1">Select all that apply.</p>
    </div>
  );
}
