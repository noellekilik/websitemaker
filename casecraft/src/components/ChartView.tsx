import { ChartData } from "@/lib/types";

const PALETTE = ["#1d4ed8", "#0d9488", "#b45309", "#7c3aed", "#dc2626"];

export default function ChartView({ chart }: { chart: ChartData }) {
  const width = 560;
  const height = 260;
  const padding = { top: 16, right: 16, bottom: 32, left: 48 };
  const plotW = width - padding.left - padding.right;
  const plotH = height - padding.top - padding.bottom;

  const isStacked = chart.kind === "stacked-bar";
  const maxValue = isStacked
    ? Math.max(...chart.labels.map((_, i) => chart.series.reduce((sum, s) => sum + (s.values[i] ?? 0), 0)))
    : Math.max(...chart.series.flatMap((s) => s.values));
  const niceMax = maxValue === 0 ? 1 : Math.ceil(maxValue * 1.1);

  const n = chart.labels.length;
  const groupW = plotW / n;

  function yFor(v: number) {
    return padding.top + plotH - (v / niceMax) * plotH;
  }

  return (
    <div className="rounded-lg border border-slate-200 bg-white p-3">
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto" role="img" aria-label="Chart exhibit">
        {/* Axes */}
        <line x1={padding.left} y1={padding.top} x2={padding.left} y2={padding.top + plotH} stroke="#cbd5e1" />
        <line x1={padding.left} y1={padding.top + plotH} x2={width - padding.right} y2={padding.top + plotH} stroke="#cbd5e1" />

        {chart.kind === "line" ? (
          chart.series.map((s, si) => {
            const points = s.values
              .map((v, i) => `${padding.left + groupW * i + groupW / 2},${yFor(v)}`)
              .join(" ");
            return (
              <g key={s.name}>
                <polyline points={points} fill="none" stroke={PALETTE[si % PALETTE.length]} strokeWidth={2.5} />
                {s.values.map((v, i) => (
                  <circle key={i} cx={padding.left + groupW * i + groupW / 2} cy={yFor(v)} r={3} fill={PALETTE[si % PALETTE.length]} />
                ))}
              </g>
            );
          })
        ) : isStacked ? (
          chart.labels.map((_, i) => {
            let yCursor = padding.top + plotH;
            const barW = groupW * 0.55;
            const x = padding.left + groupW * i + (groupW - barW) / 2;
            return (
              <g key={i}>
                {chart.series.map((s, si) => {
                  const v = s.values[i] ?? 0;
                  const h = (v / niceMax) * plotH;
                  yCursor -= h;
                  return <rect key={si} x={x} y={yCursor} width={barW} height={h} fill={PALETTE[si % PALETTE.length]} />;
                })}
              </g>
            );
          })
        ) : (
          chart.labels.map((_, i) => {
            const subW = (groupW * 0.7) / chart.series.length;
            return chart.series.map((s, si) => {
              const v = s.values[i] ?? 0;
              const h = (v / niceMax) * plotH;
              const x = padding.left + groupW * i + groupW * 0.15 + subW * si;
              return <rect key={`${i}-${si}`} x={x} y={yFor(v)} width={subW * 0.85} height={h} fill={PALETTE[si % PALETTE.length]} />;
            });
          })
        )}

        {/* X labels */}
        {chart.labels.map((l, i) => (
          <text
            key={i}
            x={padding.left + groupW * i + groupW / 2}
            y={height - 8}
            textAnchor="middle"
            fontSize={11}
            fill="#475569"
          >
            {l}
          </text>
        ))}
        {/* Y axis max label */}
        <text x={padding.left - 6} y={padding.top + 4} textAnchor="end" fontSize={10} fill="#94a3b8">
          {niceMax}
          {chart.unit ?? ""}
        </text>
        <text x={padding.left - 6} y={padding.top + plotH} textAnchor="end" fontSize={10} fill="#94a3b8">
          0
        </text>
      </svg>
      {chart.series.length > 1 && (
        <div className="flex flex-wrap gap-3 mt-2 px-2">
          {chart.series.map((s, i) => (
            <div key={s.name} className="flex items-center gap-1.5 text-xs text-slate-600">
              <span className="w-2.5 h-2.5 rounded-sm inline-block" style={{ background: PALETTE[i % PALETTE.length] }} />
              {s.name}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
