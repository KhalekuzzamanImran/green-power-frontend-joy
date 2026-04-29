import {
  Bar,
  BarChart,
  CartesianGrid,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { bessRealtimeHourly } from "../data/bessMockData";
import { ChartTooltip } from "../../monitoring/components/charts/chartConstants";

export function BessRealtimeChart() {
  return (
    <div className="bess-chart-card bess-realtime">
      <div className="bess-chart-header">
        <h3>Real-time BESS Power Uses (kWh)</h3>
        <p>Daily Generation</p>
      </div>

      <div className="bess-chart-body">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={bessRealtimeHourly}
            margin={{ top: 18, right: 0, left: 0, bottom: 0 }}
          >
            <CartesianGrid
              stroke="#eee"
              strokeDasharray="4 4"
              vertical={false}
            />

            <XAxis
              dataKey="hour"
              axisLine={false}
              tickLine={false}
              tick={{
                fontFamily: "Manrope",
                fontWeight: 700,
                fontSize: 12,
                fill: "#94a3b8",
              }}
              tickMargin={8}
            />

            <YAxis hide domain={[0, "auto"]} />

            <Tooltip
              cursor={{ fill: "rgba(0, 111, 238, 0.05)" }}
              content={<ChartTooltip unit="kWh" />}
              wrapperStyle={{ outline: "none" }}
            />

            {/* Threshold lines */}
            <ReferenceLine y={35} stroke="#d5d5d5" strokeDasharray="4 4" opacity={0.4} />
            <ReferenceLine y={25} stroke="#d5d5d5" strokeDasharray="4 4" opacity={0.4} />
            <ReferenceLine y={10} stroke="#d5d5d5" strokeDasharray="4 4" opacity={0.4} />

            <Bar
              dataKey="kWh"
              name="Power"
              fill="#006fee"
              radius={[2, 2, 0, 0]}
              barSize={18}
              isAnimationActive={false}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
