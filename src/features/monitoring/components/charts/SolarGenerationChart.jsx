import { useMemo } from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ReferenceDot,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { useSolarGenerationQuery } from "../../hooks/useSolarGenerationQuery";
import { ChartTooltip } from "./chartConstants";

const LINE_COLOR = "#006a44";

function LegendPill() {
  return (
    <span className="inline-flex items-center gap-[6px] rounded-full px-3 py-1">
      <span
        className="inline-block h-[7px] w-[7px] rounded-full"
        style={{ backgroundColor: LINE_COLOR }}
        aria-hidden
      />
      <span
        className="font-[Manrope] font-bold uppercase text-[#191c1e]"
        style={{ fontSize: "clamp(9px, 0.7vw, 12px)", letterSpacing: "0.04em" }}
      >
        Solar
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
          Loading solar data…
        </span>
      </div>
    </div>
  );
}

export function SolarGenerationChart() {
  const { chartData, summary, isLoading, error } = useSolarGenerationQuery();

  // Compute peak point for the reference dot
  const peakPoint = useMemo(() => {
    if (!chartData.length) return null;
    return chartData.reduce(
      (acc, d) => (d.value > acc.value ? d : acc),
      chartData[0],
    );
  }, [chartData]);

  // Derive X-axis ticks — show every 2 hours starting from the first hour
  const xTicks = useMemo(() => {
    if (!chartData.length) return [];
    const ticks = [];
    const seen = new Set();
    for (const pt of chartData) {
      const hour = pt.time.split(":")[0];
      if (!seen.has(hour) && Number(hour) % 2 === 0) {
        seen.add(hour);
        ticks.push(`${hour}:00`);
      }
    }
    return ticks;
  }, [chartData]);

  // Derive the Y domain
  const yDomain = useMemo(() => {
    if (!chartData.length) return [0, 100];
    const maxVal = Math.max(...chartData.map((d) => d.value));
    // Round up to next nice number for headroom
    const ceil = Math.ceil(maxVal / 10) * 10 || 10;
    return [0, ceil];
  }, [chartData]);

  const hasData = chartData.length > 0;

  return (
    <div className="monitoring-card flex h-full min-h-0 min-w-0 flex-col px-4 pt-3 pb-2">
      {/* Header */}
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3
            className="font-display font-bold text-[#191c1e]"
            style={{ fontSize: "clamp(14px, 1.05vw, 20px)", lineHeight: 1.2 }}
          >
            Solar Generation Curve
          </h3>
          <p
            className="font-display font-medium text-[#3d4a41]"
            style={{ fontSize: "clamp(10px, 0.78vw, 13px)", lineHeight: 1.3 }}
          >
            {summary
              ? `Today: ${summary.generated_today?.toFixed(1) ?? "—"} kWh · Current: ${summary.current_power_kw?.toFixed(1) ?? "—"} kW`
              : "Daily Efficiency vs. Projected Baseline"}
          </p>
        </div>
        <LegendPill />
      </div>

      {/* Chart */}
      <div className="relative mt-1 flex-1 min-h-0">
        {isLoading ? (
          <ChartSkeleton />
        ) : error ? (
          <div className="flex h-full items-center justify-center text-sm text-red-500">
            Failed to load solar data
          </div>
        ) : !hasData ? (
          <div className="flex h-full items-center justify-center text-sm text-[#a0aab4]">
            No solar data available for today
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={chartData}
              margin={{ top: 18, right: 16, left: 0, bottom: 4 }}
            >
              <defs>
                <linearGradient id="solar-gradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={LINE_COLOR} stopOpacity={0.28} />
                  <stop offset="100%" stopColor={LINE_COLOR} stopOpacity={0} />
                </linearGradient>
              </defs>

              <CartesianGrid
                stroke="#eceef0"
                strokeOpacity={0.6}
                vertical={false}
              />

              <XAxis
                dataKey="time"
                axisLine={false}
                tickLine={false}
                ticks={xTicks}
                tick={{
                  fontSize: 11,
                  fill: "rgba(61,74,65,0.5)",
                  fontWeight: 800,
                  letterSpacing: "1px",
                }}
                tickMargin={6}
              />

              <YAxis
                type="number"
                domain={yDomain}
                axisLine={false}
                tickLine={false}
                width={44}
                tick={{
                  fontSize: 11,
                  fill: "rgba(61,74,65,0.5)",
                  fontWeight: 800,
                  letterSpacing: "1px",
                }}
                tickFormatter={(v) => `${v}`}
              />

              <Tooltip
                cursor={{ stroke: "#cad2dd", strokeDasharray: "4 4" }}
                content={
                  <ChartTooltip
                    unit="kWh"
                    valueFormatter={(v) => v.toFixed(2)}
                  />
                }
                wrapperStyle={{ outline: "none" }}
              />

              <Area
                type="monotone"
                dataKey="value"
                name="SOLAR"
                stroke={LINE_COLOR}
                strokeWidth={2.5}
                fill="url(#solar-gradient)"
                dot={false}
                isAnimationActive={false}
                activeDot={{
                  r: 4,
                  fill: LINE_COLOR,
                  stroke: "#ffffff",
                  strokeWidth: 2,
                }}
              />

              {peakPoint && peakPoint.value > 0 && (
                <ReferenceDot
                  x={peakPoint.time}
                  y={peakPoint.value}
                  r={6}
                  fill={LINE_COLOR}
                  stroke="#ffffff"
                  strokeWidth={3}
                  label={{
                    value: `Peak: ${(summary?.peak_power_kw ?? peakPoint.value).toFixed(1)} kW (${peakPoint.time})`,
                    position: "left",
                    offset: 12,
                    fill: LINE_COLOR,
                    fontSize: 11,
                    fontWeight: 700,
                  }}
                />
              )}
            </AreaChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
}
