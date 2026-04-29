import React from "react";
import "../grid.css";

import { GridKpiStrip } from "./GridKpiStrip";
import { GridPowerFlowBoard } from "./GridPowerFlowBoard";
import { GridRealtimeChart } from "./GridRealtimeChart";
import { GridMonthlyChart } from "./GridMonthlyChart";
import { GridYearlyChart } from "./GridYearlyChart";

export function GridDashboard() {
  return (
    <div className="grid-dash-layout">
      <GridKpiStrip />
      <GridPowerFlowBoard />
      <GridRealtimeChart />
      <GridMonthlyChart />
      <GridYearlyChart />
    </div>
  );
}
