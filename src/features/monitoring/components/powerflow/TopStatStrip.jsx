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
    <div
      className="flex flex-nowrap items-center overflow-x-auto [&::-webkit-scrollbar]:hidden"
      style={{ scrollbarWidth: "none", gap: "clamp(4px, 0.8cqw, 8px)" }}
    >
      {kpis.map((kpi) => (
        <div
          key={kpi.key}
          className={`flex flex-col gap-0.5 rounded-lg text-white shadow-sm bg-gradient-to-br ${PILL_STYLES[kpi.key] || "from-gp-slate-600 to-gp-slate-800"}`}
          style={{ padding: "clamp(2px, 0.4cqw, 6px) clamp(6px, 1.2cqw, 12px)" }}
        >
          <span className="truncate max-w-[14ch] whitespace-nowrap text-[10px] font-semibold uppercase tracking-[0.03em] opacity-90">
            {kpi.label}
          </span>
          <span className="whitespace-nowrap text-[13px] font-bold tabular-nums leading-tight">
            {kpi.value}
          </span>
        </div>
      ))}
    </div>
  );
}
