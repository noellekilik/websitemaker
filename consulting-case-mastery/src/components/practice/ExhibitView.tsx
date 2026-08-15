import type { QuestionExhibit } from "@/lib/types";

export function ExhibitView({ exhibit }: { exhibit: QuestionExhibit }) {
  return (
    <div className="mb-4 rounded-lg border border-slate-200 bg-slate-50 p-4">
      <div className="mb-3 text-xs font-semibold uppercase tracking-wide text-slate-500">{exhibit.title}</div>
      {exhibit.kind === "table" && exhibit.columns && exhibit.rows && (
        <div className="scrollbar-thin overflow-x-auto">
          <table className="w-full min-w-[320px] border-collapse text-sm">
            <thead>
              <tr>
                {exhibit.columns.map((col, i) => (
                  <th key={i} className="border-b-2 border-slate-300 px-3 py-2 text-left font-semibold text-slate-700">
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {exhibit.rows.map((row, ri) => (
                <tr key={ri} className={ri % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                  {row.map((cell, ci) => (
                    <td key={ci} className="border-b border-slate-200 px-3 py-2 text-slate-700">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {exhibit.kind === "bar-chart" && exhibit.categories && exhibit.series && (
        <BarChart categories={exhibit.categories} series={exhibit.series} />
      )}

      {exhibit.kind === "line-chart" && exhibit.categories && exhibit.series && (
        <BarChart categories={exhibit.categories} series={exhibit.series} />
      )}
    </div>
  );
}

const SERIES_COLORS = ["#1d4ed8", "#0d9488", "#d97706", "#dc2626"];

function BarChart({ categories, series }: { categories: string[]; series: { name: string; values: number[] }[] }) {
  const max = Math.max(1, ...series.flatMap((s) => s.values));
  return (
    <div>
      <div className="flex items-end gap-4 overflow-x-auto pb-2" style={{ height: 180 }}>
        {categories.map((cat, ci) => (
          <div key={ci} className="flex flex-col items-center gap-1">
            <div className="flex items-end gap-1" style={{ height: 150 }}>
              {series.map((s, si) => (
                <div key={si} className="flex flex-col items-center justify-end" style={{ height: "100%" }}>
                  <span className="mb-1 text-[10px] font-medium text-slate-500">{s.values[ci]}</span>
                  <div
                    className="w-5 rounded-t sm:w-7"
                    style={{ height: `${(s.values[ci] / max) * 100}%`, backgroundColor: SERIES_COLORS[si % SERIES_COLORS.length] }}
                  />
                </div>
              ))}
            </div>
            <span className="text-xs text-slate-600">{cat}</span>
          </div>
        ))}
      </div>
      <div className="mt-2 flex flex-wrap gap-3">
        {series.map((s, si) => (
          <div key={si} className="flex items-center gap-1.5 text-xs text-slate-600">
            <span className="h-2.5 w-2.5 rounded-sm" style={{ backgroundColor: SERIES_COLORS[si % SERIES_COLORS.length] }} />
            {s.name}
          </div>
        ))}
      </div>
    </div>
  );
}
