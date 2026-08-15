import { TIER_COLOR, TIER_LABEL, tierForScore } from "@/lib/mastery";

export function MasteryBar({ score, showLabel = true, size = "md" }: { score: number; showLabel?: boolean; size?: "sm" | "md" }) {
  const tier = tierForScore(score);
  const height = size === "sm" ? "h-1.5" : "h-2.5";

  return (
    <div className="w-full">
      <div className={`${height} w-full overflow-hidden rounded-full bg-slate-100`}>
        <div className={`h-full rounded-full transition-all ${TIER_COLOR[tier]}`} style={{ width: `${Math.max(3, score)}%` }} />
      </div>
      {showLabel && (
        <div className="mt-1 flex items-center justify-between text-xs">
          <span className="font-medium text-slate-500">{TIER_LABEL[tier]}</span>
          <span className="font-semibold text-slate-700">{Math.round(score)}</span>
        </div>
      )}
    </div>
  );
}

export function MasteryBadge({ score }: { score: number }) {
  const tier = tierForScore(score);
  const textColor: Record<string, string> = {
    beginner: "text-slate-600 bg-slate-100",
    developing: "text-amber-700 bg-amber-50",
    proficient: "text-sky-700 bg-sky-50",
    strong: "text-blue-700 bg-blue-50",
    "near-mastery": "text-emerald-700 bg-emerald-50",
    mastered: "text-emerald-800 bg-emerald-100",
  };
  return <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${textColor[tier]}`}>{TIER_LABEL[tier]} · {Math.round(score)}</span>;
}
