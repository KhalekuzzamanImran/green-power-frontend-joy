import React from "react";
import "../solar.css";

import { SolarKpiStrip } from "./SolarKpiStrip";
import { SolarPowerFlowBoard } from "./SolarPowerFlowBoard";
import { SolarRealtimeChart } from "./SolarRealtimeChart";
import { SolarMonthlyChart } from "./SolarMonthlyChart";
import { SolarYearlyChart } from "./SolarYearlyChart";

export function SolarDashboard() {
  return (
    <div className="solar-dash-layout">
      <div className="solar-kpis">
        <SolarKpiStrip />
      </div>
      <SolarPowerFlowBoard />
      <SolarRealtimeChart />
      <SolarMonthlyChart />
      <SolarYearlyChart />
    </div>
  );
}
