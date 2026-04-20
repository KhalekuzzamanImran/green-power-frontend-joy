import {
  Area,
  AreaChart,
  CartesianGrid,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { useMonitoringData } from "../../hooks/useMonitoringData";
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

export function DayLoadCurveChart() {
  const { data } = useMonitoringData();
  const { dayLoad, limits } = data;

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
            Power mix vs. Sanctioned Load Limit ({limits.sanctionedLoadMW}MW)
          </p>
        </div>
        <div className="flex items-center gap-3">
          {SERIES.map((s) => (
            <LegendDot key={s.key} color={s.color} label={s.label} />
          ))}
        </div>
      </div>

      {/* Chart area */}
      <div className="relative mt-1 flex-1 min-h-0">
        {/* LIMIT pill — absolutely positioned, aligned near the top-right */}
        <div
          className="pointer-events-none absolute right-2 top-[10%] z-10 rounded-[3px] bg-[#f33d3d] px-3 py-[3px] font-[Manrope] font-bold text-white"
          style={{ fontSize: "clamp(10px, 0.78vw, 13px)" }}
        >
          LIMIT: {limits.sanctionedLoadMW}MW
        </div>

        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={dayLoad}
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

            <YAxis hide domain={[0, 5]} />

            <Tooltip
              cursor={{ stroke: "#cad2dd", strokeDasharray: "4 4" }}
              content={<ChartTooltip unit="MW" valueFormatter={(v) => v.toFixed(2)} />}
              wrapperStyle={{ outline: "none" }}
            />

            <ReferenceLine
              y={limits.sanctionedLoadMW}
              stroke="#fda0a0"
              strokeDasharray="4 4"
              strokeWidth={1.25}
              ifOverflow="extendDomain"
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
      </div>
    </div>
  );
}
