import React from "react";
import "../dg.css";

import { DgKpiStrip } from "./DgKpiStrip";
import { DgPowerFlowBoard } from "./DgPowerFlowBoard";
import { DgRealtimeChart } from "./DgRealtimeChart";
import { DgMonthlyChart } from "./DgMonthlyChart";

export function DgDashboard() {
  return (
    <div className="dg-dash-layout">
      <DgKpiStrip />
      <DgPowerFlowBoard />
      <DgRealtimeChart />
      <DgMonthlyChart />
    </div>
  );
}
