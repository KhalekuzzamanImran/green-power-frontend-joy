import { useMemo } from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { useDayLoadQuery } from "../../hooks/useDayLoadQuery";
import { ChartTooltip } from "./chartConstants";

// Figma colors (independent of the default CHART_SERIES so this chart stays accurate)
const SERIES = [
  { key: "solar", label: "SOLAR", color: "#006a44" },
  { key: "bess", label: "BESS", color: "#fbbf24" },
  { key: "grid", label: "GRID", color: "#00628d" },
  { key: "dgSet", label: "DG SET", color: "#f50000" },
];

const X_TICKS = [
  "12:00 AM",
  "04:00 AM",
  "08:00 AM",
  "12:00 PM",
  "04:00 PM",
  "08:00 PM",
  "11:30 PM",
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
        style={{ fontSize: "clamp(9px, 0.7vw, 12px)", letterSpacing: "0.04em" }}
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
          Loading day load data…
        </span>
      </div>
    </div>
  );
}

export function DayLoadCurveChart() {
  const { chartData, summaries, isLoading, error } = useDayLoadQuery();

  const hasData = chartData.length > 0;

  // Compute Y-axis domain from the data
  const yDomain = useMemo(() => {
    if (!chartData.length) return [0, 100];
    let maxVal = 0;
    for (const pt of chartData) {
      for (const s of SERIES) {
        if (pt[s.key] > maxVal) maxVal = pt[s.key];
      }
    }
    const ceil = Math.ceil(maxVal / 100) * 100 || 100;
    return [0, ceil];
  }, [chartData]);

  // Determine which series actually have data to show in legend
  const activeSeries = useMemo(() => {
    if (!chartData.length) return SERIES;
    return SERIES.filter((s) => chartData.some((pt) => pt[s.key] > 0));
  }, [chartData]);

  // Build a subtitle from summaries
  const subtitle = useMemo(() => {
    const parts = [];
    for (const s of SERIES) {
      if (summaries[s.key]?.generated) {
        parts.push(
          `${s.label}: ${summaries[s.key].generated.toLocaleString(undefined, { maximumFractionDigits: 1 })} kWh`,
        );
      }
    }
    return parts.length ? parts.join(" · ") : "Power mix across all sources";
  }, [summaries]);

  return (
    <div className="monitoring-card relative flex h-full min-h-0 min-w-0 flex-col px-4 pt-3 pb-2">
      {/* Header */}
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3
            className="font-display font-bold text-[#191c1e]"
            style={{ fontSize: "clamp(14px, 1.05vw, 20px)", lineHeight: 1.2 }}
          >
            Integrated Day Load Curve
          </h3>
          <p
            className="font-[Manrope] font-normal text-[#3d4a41]"
            style={{ fontSize: "clamp(10px, 0.78vw, 13px)", lineHeight: 1.3 }}
          >
            {subtitle}
          </p>
        </div>
        <div className="flex items-center gap-3">
          {(hasData ? activeSeries : SERIES).map((s) => (
            <LegendDot key={s.key} color={s.color} label={s.label} />
          ))}
        </div>
      </div>

      {/* Chart area */}
      <div className="relative mt-1 flex-1 min-h-0">
        {isLoading ? (
          <ChartSkeleton />
        ) : error ? (
          <div className="flex h-full items-center justify-center text-sm text-red-500">
            Failed to load day load data
          </div>
        ) : !hasData ? (
          <div className="flex h-full items-center justify-center text-sm text-[#a0aab4]">
            No generation data available for today
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={chartData}
              margin={{ top: 20, right: 10, left: -20, bottom: 0 }}
            >
              <defs>
                {SERIES.map((s) => (
                  <linearGradient
                    key={s.key}
                    id={`dayload-${s.key}`}
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop offset="0%" stopColor={s.color} stopOpacity={0.55} />
                    <stop offset="100%" stopColor={s.color} stopOpacity={0.08} />
                  </linearGradient>
                ))}
              </defs>

              <CartesianGrid
                stroke="rgba(213,213,213,0.4)"
                strokeDasharray="4 4"
                vertical={false}
              />

              <XAxis
                dataKey="time"
                axisLine={false}
                tickLine={false}
                ticks={X_TICKS}
                interval={0}
                tickMargin={8}
                tick={{
                  fontSize: 11,
                  fill: "#94a3b8",
                  fontWeight: 700,
                  letterSpacing: "0.04em",
                }}
              />

              <YAxis
                hide
                domain={yDomain}
              />

              <Tooltip
                cursor={{ stroke: "#cad2dd", strokeDasharray: "4 4" }}
                content={
                  <ChartTooltip
                    unit="kWh"
                    valueFormatter={(v) =>
                      v.toLocaleString(undefined, { maximumFractionDigits: 1 })
                    }
                  />
                }
                wrapperStyle={{ outline: "none" }}
              />

              {/* Non-stacked overlays — each source shows in its own time window */}
              {SERIES.map((s) => (
                <Area
                  key={s.key}
                  type="monotone"
                  dataKey={s.key}
                  name={s.label}
                  stroke={s.color}
                  strokeWidth={1.5}
                  fill={`url(#dayload-${s.key})`}
                  fillOpacity={1}
                  isAnimationActive={false}
                />
              ))}
            </AreaChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
}
