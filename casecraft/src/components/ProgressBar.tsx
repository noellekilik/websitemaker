import { bandForScore, BAND_COLORS } from "@/lib/types";

export default function ProgressBar({ score, label }: { score: number; label?: string }) {
  const band = bandForScore(score);
  const colors = BAND_COLORS[band];

  return (
    <div className="flex items-center gap-3">
      {label && <span className="w-40 shrink-0 truncate text-sm text-slate-600">{label}</span>}
      <div className="h-2.5 flex-1 rounded-full bg-slate-100 overflow-hidden">
        <div className={`h-full rounded-full ${colors.bar} transition-all`} style={{ width: `${Math.max(2, score)}%` }} />
      </div>
      <span className="w-10 shrink-0 text-right text-sm font-medium text-slate-500">{score}%</span>
    </div>
  );
}
