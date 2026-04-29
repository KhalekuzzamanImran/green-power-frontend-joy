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

import { gridRealtimeHourly } from "../data/gridMockData";
import { ChartTooltip } from "../../monitoring/components/charts/chartConstants";

export function GridRealtimeChart() {
  return (
    <div className="grid-chart-card grid-realtime">
      <div className="grid-chart-header">
        <h3>Real-time Grid Consumption (kWh)</h3>
        <p>Daily Generation</p>
      </div>

      <div className="grid-chart-body">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={gridRealtimeHourly}
            margin={{ top: 18, right: 0, left: 0, bottom: 0 }}
          >
            <CartesianGrid
              stroke="#eee"
              strokeDasharray="4 4"
              vertical={false}
            />

            <XAxis
              dataKey="time"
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

            <ReferenceLine y={50} stroke="#d5d5d5" strokeDasharray="4 4" />

            <Bar
              dataKey="value"
              name="Consumption"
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
