import { ArrowUp } from "lucide-react";
import { useMonitoringData } from "../../hooks/useMonitoringData";

export function ResidenceKpiGrid({ dataset }) {
  const { data } = useMonitoringData();
  const ds = dataset ?? data.residence;
  const kpis = ds?.kpis || [];

  return (
    <div className="grid h-full min-h-0 min-w-0 grid-cols-4 grid-rows-2 gap-[clamp(4px,0.6vw,12px)]">
      {kpis.map((kpi) => (
        <div
          key={kpi.id}
          className="cq-card monitoring-card flex min-h-0 min-w-0 flex-col justify-between overflow-hidden bg-white shadow-sm"
          style={{
            padding: "clamp(4px, min(7cqh, 4cqw), 14px) clamp(6px, min(8cqh, 5cqw), 16px)",
          }}
        >
          {/* Header Row */}
          <div className="flex items-start justify-between gap-1">
            <span
              className="font-display font-bold uppercase text-[#3d4a41]"
              style={{
                fontSize: "clamp(7px, min(13cqh, 4.2cqw), 12px)",
                letterSpacing: "0.04em",
                lineHeight: 1.15,
              }}
            >
              {kpi.label}
            </span>
            <div
              className="flex shrink-0 items-center text-[#00a859]"
              style={{ fontSize: "clamp(7px, min(12cqh, 3.8cqw), 11px)" }}
            >
              <ArrowUp className="h-[1em] w-[1em]" strokeWidth={3} />
              <span className="ml-[2px] font-bold">{kpi.delta}%</span>
            </div>
          </div>

          {/* Main Value */}
          <div
            className="font-display font-extrabold text-[#f5a623] truncate"
            style={{
              fontSize: "clamp(13px, min(30cqh, 9cqw), 28px)",
              lineHeight: 1.1,
            }}
          >
            {kpi.value}
          </div>

          {/* Sub Label */}
          <div
            className="font-medium text-[#94a3b8] truncate"
            style={{ fontSize: "clamp(7px, min(12cqh, 3.8cqw), 12px)" }}
          >
            {kpi.subLabel}
          </div>
        </div>
      ))}
    </div>
  );
}
