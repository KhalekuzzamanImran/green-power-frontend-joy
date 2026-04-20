import { AirQualityGrid } from "./kpi/AirQualityGrid";
import { EmissionsKpiColumn } from "./kpi/EmissionsKpiColumn";
import { GenerationKpiStack } from "./kpi/GenerationKpiStack";
import { SavingsOverviewCard } from "./savings/SavingsOverviewCard";
import { PowerFlowPlaceholder } from "./powerflow/PowerFlowPlaceholder";
import { FleetPerformanceChart } from "./fleet/FleetPerformanceChart";
import { SolarGenerationChart } from "./charts/SolarGenerationChart";
import { DayLoadCurveChart } from "./charts/DayLoadCurveChart";

export function MonitoringDashboard() {
  return (
    <div className="monitoring-grid">
      <div style={{ gridColumn: "1 / 2", gridRow: "1 / 2", minHeight: 0, minWidth: 0 }}>
        <GenerationKpiStack />
      </div>
      <div style={{ gridColumn: "2 / 3", gridRow: "1 / 2", minHeight: 0, minWidth: 0 }}>
        <SavingsOverviewCard />
      </div>
      <div style={{ gridColumn: "3 / 4", gridRow: "1 / 2", minHeight: 0, minWidth: 0 }}>
        <AirQualityGrid />
      </div>

      <div style={{ gridColumn: "1 / 2", gridRow: "2 / 3", minHeight: 0, minWidth: 0 }}>
        <EmissionsKpiColumn />
      </div>
      <div style={{ gridColumn: "2 / 3", gridRow: "2 / 3", minHeight: 0, minWidth: 0 }}>
        <PowerFlowPlaceholder />
      </div>
      <div style={{ gridColumn: "3 / 4", gridRow: "2 / 3", minHeight: 0, minWidth: 0 }}>
        <FleetPerformanceChart />
      </div>

      <div
        style={{
          gridColumn: "1 / -1",
          gridRow: "3 / 4",
          minHeight: 0,
          minWidth: 0,
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "inherit",
        }}
      >
        <div style={{ minHeight: 0, minWidth: 0 }}>
          <SolarGenerationChart />
        </div>
        <div style={{ minHeight: 0, minWidth: 0 }}>
          <DayLoadCurveChart />
        </div>
      </div>
    </div>
  );
}
