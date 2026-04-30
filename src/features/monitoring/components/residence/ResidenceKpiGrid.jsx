import { ArrowUp } from "lucide-react";
import { useMonitoringData } from "../../hooks/useMonitoringData";

export function ResidenceKpiGrid() {
  const { data } = useMonitoringData();
  const kpis = data.residence?.kpis || [];

  return (
    <div className="grid h-full grid-cols-4 grid-rows-2 gap-[clamp(8px,1vw,16px)]">
      {kpis.map((kpi) => (
        <div
          key={kpi.id}
          className="monitoring-card flex min-w-0 flex-col justify-between overflow-hidden bg-white px-4 py-3 shadow-sm"
        >
          {/* Header Row */}
          <div className="flex items-start justify-between">
            <span className="font-display text-[10px] font-bold tracking-wider text-[#3d4a41] uppercase">
              {kpi.label}
            </span>
            <div className="flex items-center text-[#00a859]">
              <ArrowUp size={12} strokeWidth={3} />
              <span className="ml-0.5 text-[11px] font-bold">{kpi.delta}%</span>
            </div>
          </div>
          
          {/* Main Value */}
          <div className="mt-2 font-display text-[22px] font-extrabold text-[#f5a623]">
            {kpi.value}
          </div>
          
          {/* Sub Label */}
          <div className="mt-1 text-[11px] font-medium text-[#94a3b8]">
            {kpi.subLabel}
          </div>
        </div>
      ))}
    </div>
  );
}
