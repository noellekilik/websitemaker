import { Question } from "@/lib/types";

export default function NumericInput({
  question,
  value,
  onChange,
  disabled,
}: {
  question: Question;
  value: string;
  onChange: (v: string) => void;
  disabled: boolean;
}) {
  const prefix = question.kind === "dollar" || question.unit === "$" ? "$" : "";
  const suffix = question.kind === "percent" || question.unit === "%" ? "%" : question.unit && question.unit !== "$" ? ` ${question.unit}` : "";

  return (
    <div className="flex items-center gap-2">
      {prefix && <span className="text-lg font-medium text-slate-500">{prefix}</span>}
      <input
        type="number"
        inputMode="decimal"
        step="any"
        value={value}
        disabled={disabled}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Your answer"
        className="w-48 rounded-lg border border-slate-300 px-3 py-2 text-lg font-medium text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100 disabled:bg-slate-50 disabled:text-slate-500"
      />
      {suffix && <span className="text-lg font-medium text-slate-500">{suffix}</span>}
    </div>
  );
}
