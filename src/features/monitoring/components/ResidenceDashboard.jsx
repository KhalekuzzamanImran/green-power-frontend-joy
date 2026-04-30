import { EmissionsKpiColumn } from "./kpi/EmissionsKpiColumn";
import { SolarGenerationChart } from "./charts/SolarGenerationChart";
import { DayLoadCurveChart } from "./charts/DayLoadCurveChart";

import { ResidenceSiteCard } from "./residence/ResidenceSiteCard";
import { ResidenceKpiGrid } from "./residence/ResidenceKpiGrid";
import { ResidencePowerFlowBoard } from "./residence/ResidencePowerFlowBoard";
import { ResidenceAirQualityGrid } from "./residence/ResidenceAirQualityGrid";
import { ResidenceFleetChart } from "./residence/ResidenceFleetChart";

import { useMonitoringData } from "../hooks/useMonitoringData";

export function ResidenceDashboard() {
  const { data } = useMonitoringData();
  const emissions = data.residence?.emissions ?? data.emissions;

  return (
    <div className="residence-grid">
      <div className="mgrid-gen">
        <ResidenceSiteCard />
      </div>
      <div className="mgrid-savings">
        <ResidenceKpiGrid />
      </div>
      <div className="mgrid-air">
        <ResidenceAirQualityGrid />
      </div>

      <div className="mgrid-emis">
        <EmissionsKpiColumn items={emissions} />
      </div>
      <div className="mgrid-pflow">
        <ResidencePowerFlowBoard />
      </div>
      <div className="mgrid-fleet">
        <ResidenceFleetChart />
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
