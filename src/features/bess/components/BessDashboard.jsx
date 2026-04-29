import "../bess.css";

import { BessKpiStrip } from "./BessKpiStrip";
import { BessPowerFlowBoard } from "./BessPowerFlowBoard";
import { BessRealtimeChart } from "./BessRealtimeChart";
import { BessMonthlyChart } from "./BessMonthlyChart";

export function BessDashboard() {
  return (
    <div className="bess-grid">
      <BessKpiStrip />
      <BessPowerFlowBoard />
      <BessRealtimeChart />
      <BessMonthlyChart />
    </div>
  );
}
