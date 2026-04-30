import { ArrowUp } from "lucide-react";

import { useMonitoringData } from "../../hooks/useMonitoringData";

const ACCENT = "#00a63e";
const TRACK = "#eceef0";

function EmissionsCard({ data }) {
  const progressWidth = `${Math.min(100, Math.max(0, data.progress))}%`;
  const deltaDisplay = `${data.delta.toFixed(data.delta % 1 ? 2 : 1)}%`;

  return (
    <div
      className="cq-card emissions-card monitoring-card-thin-border relative flex min-h-0 min-w-0 flex-1 flex-col justify-between overflow-hidden rounded-[8px] border-l-[6px] bg-white shadow-[32px_0_64px_rgba(60,71,90,0.04)]"
      style={{
        borderLeftColor: ACCENT,
        padding: "clamp(4px, min(6cqh, 4cqw), 12px) clamp(8px, min(8cqh, 5cqw), 18px)",
        gap: "clamp(1px, min(3cqh, 1.2cqw), 6px)",
      }}
    >
      <span
        className="emissions-label shrink-0 font-display font-bold uppercase text-[#3d4a41]"
        style={{
          fontSize: "clamp(10px, min(17cqh, 6cqw), 18px)",
          lineHeight: 1.2,
          letterSpacing: "0.06em",
        }}
      >
        {data.label}
      </span>

      <div
        className="flex min-w-0 items-center justify-between"
        style={{ gap: "clamp(3px, min(2cqh, 1.5cqw), 8px)" }}
      >
        <span
          className="emissions-value font-display font-extrabold tabular-nums whitespace-nowrap"
          style={{
            color: ACCENT,
            fontSize: "clamp(13px, min(40cqh, 9cqw), 34px)",
            lineHeight: 1,
            letterSpacing: "-0.04em",
          }}
        >
          {data.value} {data.unit}
        </span>
        <span
          className="emissions-delta inline-flex shrink-0 items-center gap-[2px] font-display font-bold whitespace-nowrap"
          style={{
            color: ACCENT,
            fontSize: "clamp(9px, min(16cqh, 4cqw), 15px)",
            lineHeight: 1,
          }}
        >
          <ArrowUp className="h-[1em] w-[1em]" strokeWidth={2.5} aria-hidden />
          {deltaDisplay}
        </span>
      </div>

      <div
        className="relative shrink-0 w-full overflow-hidden rounded-full"
        style={{ backgroundColor: TRACK, height: "clamp(2px, 0.8cqh, 5px)" }}
        aria-hidden
      >
        <div
          className="absolute left-0 top-0 h-full rounded-full"
          style={{ width: progressWidth, backgroundColor: ACCENT }}
        />
      </div>
    </div>
  );
}

export function EmissionsKpiColumn({ items }) {
  const { data } = useMonitoringData();
  const list = items ?? data.emissions;
  return (
    <div className="kpi-stack flex h-full min-h-0 min-w-0 flex-col gap-2">
      {list.map((e) => (
        <EmissionsCard key={e.key} data={e} />
      ))}
    </div>
  );
}
