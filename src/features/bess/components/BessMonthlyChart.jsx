import {
  Bar,
  ComposedChart,
  CartesianGrid,
  Line,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { bessMonthlyGeneration, bessMonthlyAverage } from "../data/bessMockData";
import { ChartTooltip } from "../../monitoring/components/charts/chartConstants";

export function BessMonthlyChart() {
  return (
    <div className="bess-chart-card bess-monthly">
      <div className="bess-chart-header">
        <h3>Day-wise Monthly Generation With Average Line</h3>
        <p>Monthly BESS Consumption/USES</p>
      </div>

      <div className="bess-chart-body">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart
            data={bessMonthlyGeneration}
            margin={{ top: 20, right: 0, left: 0, bottom: 0 }}
          >
            <CartesianGrid
              stroke="#eee"
              strokeDasharray="4 4"
              vertical={false}
            />

            <XAxis
              dataKey="day"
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

            <ReferenceLine
              y={bessMonthlyAverage}
              stroke="#ffffff"
              strokeDasharray="4 4"
              strokeWidth={1.5}
            />

            <Bar
              dataKey="kWh"
              name="Consumption"
              fill="#006fee"
              radius={[2, 2, 0, 0]}
              barSize={14}
              isAnimationActive={false}
            />

            {/* If we needed an actual line drawn point-to-point */}
            {/* <Line type="monotone" dataKey="kWh" stroke="#ff7300" dot={false} /> */}
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
