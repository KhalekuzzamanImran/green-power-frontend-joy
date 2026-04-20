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

import { useMonitoringData } from "../../hooks/useMonitoringData";
import { ChartTooltip } from "./chartConstants";

const LINE_COLOR = "#006a44";

// Y-axis labels in Figma are the same time strings as the X-axis (the designer
// chose time-of-day markings on both axes). We drive the chart with actual MW
// values and just map each tick position to the appropriate label.
const Y_TIME_LABELS = ["22:00", "18:00", "14:00", "10:00", "06:00"];
const Y_TICKS = [0.1, 1.3, 2.6, 3.9, 4.9];
const X_TICKS = ["06:00", "10:00", "14:00", "18:00", "22:00"];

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

export function SolarGenerationChart() {
  const { data } = useMonitoringData();
  const { solarCurve, limits } = data;

  const peakPoint = solarCurve.reduce(
    (acc, d) => (d.solar > acc.solar ? d : acc),
    solarCurve[0],
  );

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
            Daily Efficiency vs. Projected Baseline
          </p>
        </div>
        <LegendPill />
      </div>

      {/* Chart */}
      <div className="relative mt-1 flex-1 min-h-0">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={solarCurve}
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
              ticks={X_TICKS}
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
              domain={[0, 5]}
              axisLine={false}
              tickLine={false}
              ticks={Y_TICKS}
              width={44}
              tickFormatter={(v) => {
                const idx = Y_TICKS.findIndex((t) => Math.abs(t - v) < 0.01);
                return Y_TIME_LABELS[idx] ?? "";
              }}
              tick={{
                fontSize: 11,
                fill: "rgba(61,74,65,0.5)",
                fontWeight: 800,
                letterSpacing: "1px",
              }}
            />

            <Tooltip
              cursor={{ stroke: "#cad2dd", strokeDasharray: "4 4" }}
              content={<ChartTooltip unit="MW" valueFormatter={(v) => v.toFixed(2)} />}
              wrapperStyle={{ outline: "none" }}
            />

            <Area
              type="monotone"
              dataKey="solar"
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

            <ReferenceDot
              x={peakPoint.time}
              y={peakPoint.solar}
              r={6}
              fill={LINE_COLOR}
              stroke="#ffffff"
              strokeWidth={3}
              label={{
                value: `Peak: ${limits.peakSolarMW.toFixed(1)} MW (${limits.peakSolarTime})`,
                position: "left",
                offset: 12,
                fill: LINE_COLOR,
                fontSize: 11,
                fontWeight: 700,
              }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
