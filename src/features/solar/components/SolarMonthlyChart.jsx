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

import { useSolarMonthlyQuery } from "../../monitoring/hooks/useSolarMonthlyQuery";
import { ChartTooltip } from "../../monitoring/components/charts/chartConstants";

export function SolarMonthlyChart() {
  const { chartData, isLoading } = useSolarMonthlyQuery();

  return (
    <div className="solar-chart-card solar-monthly">
      <div className="solar-chart-header">
        <h3>Day-wise Monthly Generation With Average Line</h3>
        <p>Monthly Generation — current month</p>
      </div>

      <div className="solar-chart-body">
        {isLoading ? (
          <div className="solar-chart-loading">Loading…</div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={chartData}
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
                content={<ChartTooltip unit="kW" />}
                wrapperStyle={{ outline: "none" }}
              />

              <ReferenceLine y={70} stroke="#d5d5d5" strokeDasharray="4 4" />

              <Bar
                dataKey="value"
                name="Generation"
                fill="#006fee"
                radius={[2, 2, 0, 0]}
                barSize={18}
                isAnimationActive={false}
              />
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
}
