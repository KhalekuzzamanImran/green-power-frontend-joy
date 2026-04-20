import { ArrowUp } from "lucide-react";

import { useMonitoringData } from "../../hooks/useMonitoringData";

const ACCENT = "#00a63e";
const TRACK = "#eceef0";

function EmissionsCard({ data }) {
  const progressWidth = `${Math.min(100, Math.max(0, data.progress))}%`;
  const deltaDisplay = `${data.delta.toFixed(data.delta % 1 ? 2 : 1)}%`;

  return (
    <div
      className="cq-card relative flex min-h-0 min-w-0 flex-1 flex-col justify-between overflow-hidden rounded-[8px] border-l-[6px] bg-white shadow-[32px_0_64px_rgba(60,71,90,0.04)]"
      style={{
        borderLeftColor: ACCENT,
        padding: "clamp(6px, 8cqh, 14px) clamp(10px, 5cqw, 20px)",
        gap: "clamp(2px, 3cqh, 8px)",
      }}
    >
      <span
        className="shrink-0 font-display font-bold uppercase text-[#3d4a41]"
        style={{
          fontSize: "clamp(11px, 16cqh, 20px)",
          lineHeight: 1.2,
          letterSpacing: "0.06em",
        }}
      >
        {data.label}
      </span>

      <div className="flex items-center justify-between gap-2">
        <span
          className="font-display font-extrabold tabular-nums whitespace-nowrap"
          style={{
            color: ACCENT,
            fontSize: "clamp(18px, 32cqh, 44px)",
            lineHeight: 1,
            letterSpacing: "-0.04em",
          }}
        >
          {data.value} {data.unit}
        </span>
        <span
          className="inline-flex items-center gap-[2px] font-display font-bold whitespace-nowrap"
          style={{
            color: ACCENT,
            fontSize: "clamp(11px, 14cqh, 18px)",
            lineHeight: 1,
          }}
        >
          <ArrowUp className="h-[1em] w-[1em]" strokeWidth={2.5} aria-hidden />
          {deltaDisplay}
        </span>
      </div>

      <div
        className="relative shrink-0 h-[4px] w-full overflow-hidden rounded-full"
        style={{ backgroundColor: TRACK }}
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

export function EmissionsKpiColumn() {
  const { data } = useMonitoringData();
  return (
    <div className="flex h-full min-h-0 min-w-0 flex-col gap-2">
      {data.emissions.map((e) => (
        <EmissionsCard key={e.key} data={e} />
      ))}
    </div>
  );
}
