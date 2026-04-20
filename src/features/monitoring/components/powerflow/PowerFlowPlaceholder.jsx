import { ChevronDown, Activity } from "lucide-react";

import { useMonitoringData } from "../../hooks/useMonitoringData";

const KPI_TONE = {
  solar: "bg-gp-emerald-600",
  grid: "bg-gp-blue-700",
  bess: "bg-gp-red-500",
  savings: "bg-[#f59e0b]",
  net: "bg-gp-slate-700",
};

function KpiPill({ item }) {
  return (
    <div className={`flex min-w-[112px] flex-col gap-0.5 rounded-md px-3 py-1.5 text-white ${KPI_TONE[item.key] || "bg-gp-slate-700"}`}>
      <span className="text-[10px] font-semibold uppercase tracking-[0.04em] opacity-90">
        {item.label}
      </span>
      <span className="text-[13px] font-bold tabular-nums">{item.value}</span>
    </div>
  );
}

export function PowerFlowPlaceholder() {
  const { data } = useMonitoringData();
  const { powerFlow } = data;

  return (
    <div className="monitoring-card flex h-full min-h-0 min-w-0 flex-col p-4">
      <div className="flex items-center justify-between gap-4 pb-3">
        <div>
          <h3 className="text-fluid-lg font-semibold text-gp-slate-800">
            Power Flow Diagram
          </h3>
          <p className="text-fluid-xs text-gp-slate-500">Real-time data flow</p>
        </div>

        <button
          type="button"
          className="inline-flex items-center gap-2 rounded-md border border-gp-slate-200 bg-white px-3 py-1.5 text-fluid-xs font-medium text-gp-slate-700"
        >
          <span>{powerFlow.inverterFilter}</span>
          <ChevronDown className="h-3.5 w-3.5" aria-hidden />
        </button>

        <div className="flex flex-wrap items-center gap-1.5">
          {powerFlow.kpis.map((k) => (
            <KpiPill key={k.key} item={k} />
          ))}
        </div>
      </div>

      <div className="relative flex flex-1 items-center justify-center overflow-hidden rounded-md border-2 border-dashed border-gp-slate-300 bg-gp-slate-50">
        <div className="flex flex-col items-center gap-3 text-gp-slate-500">
          <Activity className="h-12 w-12" aria-hidden />
          <div className="text-center">
            <p className="text-fluid-sm font-semibold text-gp-slate-700">
              Power Flow Diagram placeholder
            </p>
            <p className="text-fluid-xs">
              Isometric diagram (PV, BESS, Grid, Generator &rarr; ELDC &rarr; Loads) will render here.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
