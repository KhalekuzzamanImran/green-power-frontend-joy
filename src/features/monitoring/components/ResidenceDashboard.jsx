import { EmissionsKpiColumn } from "./kpi/EmissionsKpiColumn";
import { SolarGenerationChart } from "./charts/SolarGenerationChart";
import { DayLoadCurveChart } from "./charts/DayLoadCurveChart";

import { ResidenceSiteCard } from "./residence/ResidenceSiteCard";
import { ResidenceKpiGrid } from "./residence/ResidenceKpiGrid";
import { ResidencePowerFlowBoard } from "./residence/ResidencePowerFlowBoard";
import { ResidenceAirQualityGrid } from "./residence/ResidenceAirQualityGrid";
import { ResidenceFleetChart } from "./residence/ResidenceFleetChart";

import { useMonitoringData } from "../hooks/useMonitoringData";

export function ResidenceDashboard({ namespace = "residence" }) {
  const { data } = useMonitoringData();
  const dataset = data[namespace] ?? data.residence;
  const emissions = dataset?.emissions ?? data.emissions;

  return (
    <div className="residence-grid">
      <div className="mgrid-gen">
        <ResidenceSiteCard dataset={dataset} />
      </div>
      <div className="mgrid-savings">
        <ResidenceKpiGrid dataset={dataset} />
      </div>
      <div className="mgrid-air">
        <ResidenceAirQualityGrid dataset={dataset} />
      </div>

      <div className="mgrid-emis">
        <EmissionsKpiColumn items={emissions} />
      </div>
      <div className="mgrid-pflow">
        <ResidencePowerFlowBoard dataset={dataset} />
      </div>
      <div className="mgrid-fleet">
        <ResidenceFleetChart dataset={dataset} />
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
