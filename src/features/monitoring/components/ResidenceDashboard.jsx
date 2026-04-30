import { AirQualityGrid } from "./kpi/AirQualityGrid";
import { EmissionsKpiColumn } from "./kpi/EmissionsKpiColumn";
import { FleetPerformanceChart } from "./fleet/FleetPerformanceChart";
import { SolarGenerationChart } from "./charts/SolarGenerationChart";
import { DayLoadCurveChart } from "./charts/DayLoadCurveChart";

import { ResidenceSiteCard } from "./residence/ResidenceSiteCard";
import { ResidenceKpiGrid } from "./residence/ResidenceKpiGrid";
import { ResidencePowerFlowBoard } from "./residence/ResidencePowerFlowBoard";

export function ResidenceDashboard() {
  return (
    <div className="monitoring-grid">
      <div className="mgrid-gen">
        <ResidenceSiteCard />
      </div>
      <div className="mgrid-savings">
        <ResidenceKpiGrid />
      </div>
      <div className="mgrid-air">
        <AirQualityGrid />
      </div>

      <div className="mgrid-emis">
        <EmissionsKpiColumn />
      </div>
      <div className="mgrid-pflow">
        <ResidencePowerFlowBoard />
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
