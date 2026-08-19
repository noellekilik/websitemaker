export default function HintPanel({
  hints,
  revealedCount,
  onReveal,
  disabled,
}: {
  hints: string[];
  revealedCount: number;
  onReveal: () => void;
  disabled: boolean;
}) {
  if (hints.length === 0) return null;

  return (
    <div className="mt-3">
      {revealedCount < hints.length && (
        <button
          type="button"
          disabled={disabled}
          onClick={onReveal}
          className="text-xs font-medium text-amber-700 bg-amber-50 border border-amber-200 rounded-full px-3 py-1.5 hover:bg-amber-100 disabled:opacity-50"
        >
          💡 Show hint {revealedCount + 1} of {hints.length} <span className="text-amber-500 font-normal">(reduces points slightly)</span>
        </button>
      )}
      {revealedCount > 0 && (
        <ul className="mt-2 flex flex-col gap-1.5">
          {hints.slice(0, revealedCount).map((h, i) => (
            <li key={i} className="text-sm text-amber-800 bg-amber-50 border border-amber-100 rounded-lg px-3 py-2">
              <span className="font-semibold">Hint {i + 1}:</span> {h}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
