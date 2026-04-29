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

import { dgMonthlyDaily } from "../data/dgMockData";
import { ChartTooltip } from "../../monitoring/components/charts/chartConstants";

export function DgMonthlyChart() {
  return (
    <div className="dg-chart-card dg-monthly">
      <div className="dg-chart-header">
        <h3>Monthly DG Power Consumption With Average Load (kWh)</h3>
        <p>Monthly DG Consumption</p>
      </div>

      <div className="dg-chart-body">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={dgMonthlyDaily}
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

            {/* Simulated multiple threshold lines seen in the design */}
            <ReferenceLine y={80} stroke="#d5d5d5" strokeDasharray="4 4" />
            <ReferenceLine y={60} stroke="#d5d5d5" strokeDasharray="4 4" opacity={0.6} />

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
