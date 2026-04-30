import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis } from "recharts";
import { TrendingUp } from "lucide-react";

import { useMonitoringData } from "../../hooks/useMonitoringData";
import { ChartTooltip } from "../charts/chartConstants";

const SERIES = [
  { key: "grid", label: "GRID", color: "#00628d" },
  { key: "dgSet", label: "DG", color: "#f50000" },
  { key: "pv", label: "PV", color: "#00a63e" },
];

const LEGEND_ORDER = ["dgSet", "grid", "pv"];

const FOOTER_ORDER = [
  { key: "grid", color: "#00628d" },
  { key: "pv", color: "#00a63e" },
  { key: "dgSet", color: "#f50000" },
];

function LegendDot({ color, label }) {
  return (
    <span className="inline-flex items-center gap-[6px]">
      <span
        className="inline-block h-[7px] w-[7px] rounded-full"
        style={{ backgroundColor: color }}
        aria-hidden
      />
      <span
        className="font-[Manrope] font-bold uppercase text-[#191c1e]"
        style={{ fontSize: "clamp(9px, 0.72vw, 12px)", letterSpacing: "0.04em" }}
      >
        {label}
      </span>
    </span>
  );
}

function PeriodFooter({ entry }) {
  return (
    <div className="flex flex-col items-center gap-[3px]">
      <span
        className="font-display font-bold uppercase text-[#94a3b8]"
        style={{ fontSize: "clamp(9px, 0.72vw, 12px)", letterSpacing: "0.08em" }}
      >
        {entry.period}
      </span>
      <div className="flex flex-col items-start gap-[2px]">
        {FOOTER_ORDER.map(({ key, color }) => (
          <span
            key={key}
            className="inline-flex items-center gap-[4px] font-display font-bold tabular-nums text-[#101828]"
            style={{ fontSize: "clamp(8px, 0.65vw, 11px)" }}
          >
            <span
              className="inline-block h-[7px] w-[7px] rounded-[2px]"
              style={{ backgroundColor: color }}
              aria-hidden
            />
            {entry[key]}%
          </span>
        ))}
      </div>
    </div>
  );
}

export function ResidenceFleetChart({ dataset }) {
  const { data } = useMonitoringData();
  const ds = dataset ?? data.residence;
  const fleet = ds?.fleet ?? data.fleet;

  return (
    <div className="monitoring-card relative flex h-full min-h-0 min-w-0 flex-col px-4 pt-4 pb-3">
      {/* Title */}
      <div className="flex items-center justify-center gap-2">
        <TrendingUp className="h-[14px] w-[18px] text-gp-emerald-600" aria-hidden />
        <h3
          className="font-display font-bold text-[#191c1e] whitespace-nowrap"
          style={{ fontSize: "clamp(14px, 1.05vw, 20px)", lineHeight: "24px" }}
        >
          Fleet Generation
        </h3>
      </div>

      {/* Legend */}
      <div className="flex items-center justify-center gap-3 pt-2 pb-1">
        {LEGEND_ORDER.map((key) => {
          const s = SERIES.find((x) => x.key === key);
          return <LegendDot key={s.key} color={s.color} label={s.label} />;
        })}
      </div>

      {/* Chart area */}
      <div className="relative flex-1 min-h-0">
        <div
          className="pointer-events-none absolute left-1/2 top-[6px] z-10 -translate-x-1/2 rounded-full bg-[#ecfdf5] px-4 py-1 font-display font-bold uppercase text-[#047857] whitespace-nowrap"
          style={{
            fontSize: "clamp(10px, 0.78vw, 13px)",
            letterSpacing: "0.055em",
            boxShadow: "0 3px 6px rgba(0,0,0,0.05)",
          }}
        >
          +{fleet.vsYesterdayPct.toFixed(1)}% Vs Yesterday
        </div>

        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={fleet.series}
            margin={{ top: 32, right: 6, left: 6, bottom: 0 }}
            barCategoryGap="22%"
          >
            <CartesianGrid stroke="#eceef0" strokeOpacity={0.6} vertical={false} />
            <XAxis dataKey="period" hide />
            <Tooltip
              cursor={{ fill: "rgba(17,24,40,0.04)" }}
              content={<ChartTooltip />}
              wrapperStyle={{ outline: "none" }}
            />
            {SERIES.map((s, idx) => (
              <Bar
                key={s.key}
                dataKey={s.key}
                name={s.label}
                stackId="fleet"
                fill={s.color}
                isAnimationActive={false}
                radius={idx === SERIES.length - 1 ? [4, 4, 0, 0] : 0}
              />
            ))}
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Footer with percentages per period */}
      <div className="mt-2 grid grid-cols-3 gap-2 pt-1">
        {fleet.series.map((entry) => (
          <PeriodFooter key={entry.period} entry={entry} />
        ))}
      </div>
    </div>
  );
}
