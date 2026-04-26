import { TrendingDown, TrendingUp, Zap } from "lucide-react";

import { useMonitoringData } from "../../hooks/useMonitoringData";

function GenerationCard({
  label,
  value,
  unit,
  note,
  valueColor,
  borderColor,
  delta,
  deltaColor,
  activeTone,
}) {
  return (
    <div
      className="cq-card pad-cq monitoring-card-thin-border relative flex min-h-0 min-w-0 flex-1 flex-col justify-between overflow-hidden rounded-[8px] border-l-[6px] bg-white shadow-[32px_0_64px_rgba(60,71,90,0.04)]"
      style={{ borderLeftColor: borderColor }}
    >
      <div className="flex items-start justify-between gap-2">
        <span className="text-cq-label font-display font-bold uppercase text-[#3d4a41]">
          {label}
        </span>
        {activeTone ? (
          <span
            className="text-cq-delta inline-flex items-center gap-1 font-display font-bold"
            style={{ color: activeTone }}
          >
            <Zap
              className="h-[1em] w-[0.8em]"
              aria-hidden
              fill={activeTone}
              stroke={activeTone}
            />
            Active
          </span>
        ) : delta !== undefined ? (
          <span
            className="text-cq-delta inline-flex items-center gap-[2px] font-display font-bold"
            style={{ color: deltaColor }}
          >
            {delta < 0 ? (
              <TrendingDown className="h-[0.9em] w-[0.9em]" aria-hidden />
            ) : (
              <TrendingUp className="h-[0.9em] w-[0.9em]" aria-hidden />
            )}
            {Math.abs(delta).toFixed(1)}%
          </span>
        ) : null}
      </div>

      <div className="flex items-baseline gap-1">
        <span
          className="text-cq-value font-display font-extrabold tabular-nums"
          style={{ color: valueColor }}
        >
          {typeof value === "number" ? value.toLocaleString() : value}
        </span>
        <span
          className="text-cq-value font-display font-extrabold tabular-nums"
          style={{ color: valueColor }}
        >
          {unit}
        </span>
      </div>

      {note ? (
        <span className="text-cq-note font-display font-medium text-[#3d4a41]">
          {note}
        </span>
      ) : null}
    </div>
  );
}

export function GenerationKpiStack() {
  const { data } = useMonitoringData();
  const { generation } = data;

  return (
    <div className="kpi-stack flex h-full min-h-0 min-w-0 flex-col gap-2">
      <GenerationCard
        label={generation.dg.label}
        value={generation.dg.value}
        unit={generation.dg.unit}
        note={generation.dg.note}
        valueColor="#f50000"
        borderColor="#f50000"
        delta={generation.dg.delta}
        deltaColor="#ba1a1a"
      />
      <GenerationCard
        label={generation.solar.label}
        value={generation.solar.value}
        unit={generation.solar.unit}
        note={generation.solar.note}
        valueColor="#00a691"
        borderColor="#60c7ba"
        activeTone={generation.solar.active ? "#008558" : undefined}
      />
    </div>
  );
}
