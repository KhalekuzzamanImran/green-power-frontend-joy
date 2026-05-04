import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis } from "recharts";
import { TrendingUp } from "lucide-react";

import { useFleetGenerationQuery } from "../../hooks/useFleetGenerationQuery";
import { ChartTooltip } from "../charts/chartConstants";

// Figma order: PV (green) on top, DG SET (red) in the middle, GRID (dark blue) at the bottom.
// Recharts stacks first-to-last from bottom up, so grid → dgSet → pv.
const SERIES = [
  { key: "grid", label: "GRID", color: "#00628d" },
  { key: "dgSet", label: "DG SET", color: "#f50000" },
  { key: "pv", label: "PV", color: "#00a63e" },
];

// Legend is rendered left-to-right in Figma: DG SET, GRID, PV.
const LEGEND_ORDER = ["dgSet", "grid", "pv"];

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

/** Thin shimmer placeholder while data is loading */
function ChartSkeleton() {
  return (
    <div className="flex h-full w-full items-center justify-center">
      <div className="flex flex-col items-center gap-2 text-[#a0aab4]">
        <svg
          className="animate-spin"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
        >
          <circle
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="3"
            strokeDasharray="56"
            strokeDashoffset="14"
            strokeLinecap="round"
          />
        </svg>
        <span
          className="font-display font-medium"
          style={{ fontSize: "clamp(10px, 0.8vw, 13px)" }}
        >
          Loading fleet data…
        </span>
      </div>
    </div>
  );
}

export function FleetPerformanceChart() {
  const { series, vsYesterdayPct, isLoading, error } = useFleetGenerationQuery();

  const hasData = series.length > 0;

  return (
    <div className="monitoring-card relative flex h-full min-h-0 min-w-0 flex-col px-4 pt-4 pb-3">
      {/* Title — centered with trending-up icon */}
      <div className="flex items-center justify-center gap-2">
        <TrendingUp className="h-[14px] w-[18px] text-gp-emerald-600" aria-hidden />
        <h3
          className="font-display font-bold text-[#191c1e] whitespace-nowrap"
          style={{ fontSize: "clamp(14px, 1.05vw, 20px)", lineHeight: "24px" }}
        >
          24-Hour Fleet Generation
        </h3>
      </div>

      {/* Legend — centered below title */}
      <div className="flex items-center justify-center gap-3 pt-2 pb-1">
        {LEGEND_ORDER.map((key) => {
          const s = SERIES.find((x) => x.key === key);
          return <LegendDot key={s.key} color={s.color} label={s.label} />;
        })}
      </div>

      {/* Chart area */}
      <div className="relative flex-1 min-h-0">
        {isLoading ? (
          <ChartSkeleton />
        ) : error ? (
          <div className="flex h-full items-center justify-center text-sm text-red-500">
            Failed to load fleet data
          </div>
        ) : !hasData ? (
          <div className="flex h-full items-center justify-center text-sm text-[#a0aab4]">
            No fleet data available
          </div>
        ) : (
          <>
            {/* "+X% Vs Yesterday" pill */}
            <div
              className="pointer-events-none absolute left-1/2 top-[6px] z-10 -translate-x-1/2 rounded-full bg-[#ecfdf5] px-4 py-1 font-display font-bold uppercase text-[#047857] whitespace-nowrap"
              style={{
                fontSize: "clamp(10px, 0.78vw, 13px)",
                letterSpacing: "0.055em",
                boxShadow: "0 3px 6px rgba(0,0,0,0.05)",
              }}
            >
              {vsYesterdayPct >= 0 ? "+" : ""}
              {vsYesterdayPct.toFixed(2)}% Vs Yesterday
            </div>

            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={series}
                margin={{ top: 32, right: 6, left: 6, bottom: 0 }}
                barCategoryGap="22%"
              >
                <CartesianGrid stroke="#eceef0" strokeOpacity={0.6} vertical={false} />
                <XAxis
                  dataKey="period"
                  axisLine={false}
                  tickLine={false}
                  tickMargin={8}
                  tick={{
                    fontSize: 10,
                    fill: "#94a3b8",
                    fontWeight: 700,
                    letterSpacing: "1px",
                  }}
                  tickFormatter={(v) => v.toUpperCase()}
                />
                <Tooltip
                  cursor={{ fill: "rgba(17,24,40,0.04)" }}
                  content={<ChartTooltip unit="kWh" valueFormatter={(v) => v.toLocaleString(undefined, { maximumFractionDigits: 1 })} />}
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
          </>
        )}
      </div>
    </div>
  );
}
