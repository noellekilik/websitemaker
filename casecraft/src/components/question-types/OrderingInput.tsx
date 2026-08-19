export default function OrderingInput({
  items,
  onChange,
  disabled,
}: {
  items: string[];
  onChange: (v: string[]) => void;
  disabled: boolean;
}) {
  function move(index: number, dir: -1 | 1) {
    const next = [...items];
    const target = index + dir;
    if (target < 0 || target >= next.length) return;
    [next[index], next[target]] = [next[target], next[index]];
    onChange(next);
  }

  return (
    <div className="flex flex-col gap-2">
      {items.map((item, i) => (
        <div key={item} className="flex items-center gap-3 rounded-lg border border-slate-200 bg-white px-3 py-2.5">
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-100 text-xs font-semibold text-slate-600">
            {i + 1}
          </span>
          <span className="flex-1 text-sm text-slate-800">{item}</span>
          <div className="flex gap-1">
            <button
              type="button"
              disabled={disabled || i === 0}
              onClick={() => move(i, -1)}
              className="rounded border border-slate-200 px-2 py-1 text-xs text-slate-500 hover:bg-slate-50 disabled:opacity-30"
            >
              ↑
            </button>
            <button
              type="button"
              disabled={disabled || i === items.length - 1}
              onClick={() => move(i, 1)}
              className="rounded border border-slate-200 px-2 py-1 text-xs text-slate-500 hover:bg-slate-50 disabled:opacity-30"
            >
              ↓
            </button>
          </div>
        </div>
      ))}
      <p className="text-xs text-slate-400 mt-1">Use the arrows to put these in the correct order.</p>
    </div>
  );
}
