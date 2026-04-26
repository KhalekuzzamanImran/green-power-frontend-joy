import { AirQualityGrid } from "./kpi/AirQualityGrid";
import { EmissionsKpiColumn } from "./kpi/EmissionsKpiColumn";
import { GenerationKpiStack } from "./kpi/GenerationKpiStack";
import { SavingsOverviewCard } from "./savings/SavingsOverviewCard";
import { PowerFlowBoard } from "./powerflow/PowerFlowBoard";
import { FleetPerformanceChart } from "./fleet/FleetPerformanceChart";
import { SolarGenerationChart } from "./charts/SolarGenerationChart";
import { DayLoadCurveChart } from "./charts/DayLoadCurveChart";

export function MonitoringDashboard() {
  return (
    <div className="monitoring-grid">
      <div className="mgrid-gen">
        <GenerationKpiStack />
      </div>
      <div className="mgrid-savings">
        <SavingsOverviewCard />
      </div>
      <div className="mgrid-air">
        <AirQualityGrid />
      </div>

      <div className="mgrid-emis">
        <EmissionsKpiColumn />
      </div>
      <div className="mgrid-pflow">
        <PowerFlowBoard />
      </div>
      <div className="mgrid-fleet">
        <FleetPerformanceChart />
      </div>

      <div className="mgrid-charts">
        <div className="mgrid-charts-inner">
          <div className="mgrid-chart-item">
            <SolarGenerationChart />
          </div>
          <div className="mgrid-chart-item">
            <DayLoadCurveChart />
          </div>
        </div>
      </div>
    </div>
  );
}
