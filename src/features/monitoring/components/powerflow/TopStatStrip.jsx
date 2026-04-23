// Five gradient pill cards above the diagram. Colors match the Figma reference
// — each pill is identified by its mockData key, not its position.

const PILL_STYLES = {
  solar:   "from-[#f59e0b] to-[#f97316]",
  grid:    "from-[#2563eb] to-[#1d4ed8]",
  bess:    "from-[#facc15] to-[#eab308]",
  savings: "from-[#10b981] to-[#059669]",
  net:     "from-[#1e3a8a] to-[#1d4ed8]",
};

export function TopStatStrip({ kpis }) {
  return (
    <div className="flex flex-wrap items-center gap-1.5">
      {kpis.map((kpi) => (
        <div
          key={kpi.key}
          className={`flex min-w-[92px] flex-col gap-0.5 rounded-lg px-3 py-1.5 text-white shadow-sm bg-gradient-to-br ${PILL_STYLES[kpi.key] || "from-gp-slate-600 to-gp-slate-800"}`}
        >
          <span className="text-[10px] font-semibold uppercase tracking-[0.03em] opacity-90">
            {kpi.label}
          </span>
          <span className="text-[13px] font-bold tabular-nums leading-tight">
            {kpi.value}
          </span>
        </div>
      ))}
    </div>
  );
}
