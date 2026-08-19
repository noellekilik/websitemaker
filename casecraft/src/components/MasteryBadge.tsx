import { bandForScore, BAND_COLORS } from "@/lib/types";

export default function MasteryBadge({ score, size = "md" }: { score: number; size?: "sm" | "md" }) {
  const band = bandForScore(score);
  const colors = BAND_COLORS[band];
  const sizeCls = size === "sm" ? "text-[10px] px-1.5 py-0.5" : "text-xs px-2 py-1";

  return (
    <span className={`inline-flex items-center gap-1 rounded-full font-semibold ${colors.bg} ${colors.text} ${sizeCls}`}>
      {band} · {score}
    </span>
  );
}
