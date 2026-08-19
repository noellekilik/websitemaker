import { MatchPair } from "@/lib/types";

export default function MatchingInput({
  pairs,
  value,
  onChange,
  disabled,
  submitted,
}: {
  pairs: MatchPair[];
  value: Record<string, string>;
  onChange: (v: Record<string, string>) => void;
  disabled: boolean;
  submitted: boolean;
}) {
  const rightOptions = pairs.map((p) => p.right);

  return (
    <div className="flex flex-col gap-2">
      {pairs.map((p) => {
        const chosen = value[p.left];
        const isCorrect = submitted && chosen === p.right;
        const isWrong = submitted && chosen && chosen !== p.right;
        return (
          <div key={p.left} className="flex items-center gap-3 rounded-lg border border-slate-200 bg-white px-3 py-2.5">
            <span className="flex-1 text-sm text-slate-800">{p.left}</span>
            <select
              value={chosen ?? ""}
              disabled={disabled}
              onChange={(e) => onChange({ ...value, [p.left]: e.target.value })}
              className={`rounded-lg border px-2 py-1.5 text-sm ${
                isCorrect ? "border-emerald-400 bg-emerald-50" : isWrong ? "border-red-300 bg-red-50" : "border-slate-300"
              }`}
            >
              <option value="">Select match...</option>
              {rightOptions.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
            {isCorrect && <span className="text-emerald-600 text-xs font-medium">✓</span>}
            {isWrong && <span className="text-red-500 text-xs font-medium">Correct: {p.right}</span>}
          </div>
        );
      })}
    </div>
  );
}
