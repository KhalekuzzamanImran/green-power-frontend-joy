import { ChevronDown, ChevronLeft } from "lucide-react";

import { useMonitoringData } from "../../hooks/useMonitoringData";

const ACCENT = "#006fee";
const BADGE_BG = "#006fed";

function AirQualityCard({ data }) {
  const isHumidity = data.key === "humidity";
  const displayValue = isHumidity ? `${data.value}%` : data.value;

  return (
    <div
      className="cq-card pad-cq monitoring-card-thin-border relative flex min-h-0 min-w-0 flex-col justify-between overflow-hidden rounded-[8px] border-l-[6px] bg-white shadow-[32px_0_64px_rgba(60,71,90,0.04)]"
      style={{ borderLeftColor: ACCENT }}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="text-cq-label font-display font-bold uppercase text-[#3d4a41]">
          {data.label}
        </span>
        <span
          className="text-cq-badge rounded-[3px] px-[0.6em] py-[0.15em] font-bold text-white whitespace-nowrap"
          style={{ backgroundColor: BADGE_BG }}
        >
          {data.unit}
        </span>
      </div>

      <div className="flex items-center justify-between gap-2">
        <span
          className="text-cq-value-md font-display font-extrabold tabular-nums"
          style={{ color: ACCENT }}
        >
          {displayValue}
        </span>

        {isHumidity ? (
          <span
            className="text-cq-note inline-flex items-center gap-1 font-display font-bold whitespace-nowrap"
            style={{ color: ACCENT }}
          >
            {data.sub}
            <ChevronDown className="h-[0.9em] w-[0.9em]" aria-hidden />
          </span>
        ) : (
          <span
            className="text-cq-note inline-flex items-center gap-[2px] font-display font-bold whitespace-nowrap"
            style={{ color: ACCENT }}
          >
            <ChevronLeft className="h-[0.9em] w-[0.9em]" aria-hidden />
            {data.threshold.replace(/^<\s*/, "")}
          </span>
        )}
      </div>
    </div>
  );
}

export function ResidenceAirQualityGrid({ dataset }) {
  const { data } = useMonitoringData();
  const ds = dataset ?? data.residence;
  const items = ds?.airQuality ?? data.airQuality.slice(0, 2);

  return (
    <div className="kpi-stack grid h-full min-h-0 min-w-0 grid-cols-2 grid-rows-1 gap-2">
      {items.map((aq) => (
        <AirQualityCard key={aq.key} data={aq} />
      ))}
    </div>
  );
}
