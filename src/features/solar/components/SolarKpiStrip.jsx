import React from "react";
import { SolarKpiCard } from "./SolarKpiCard";
import { SolarSavingsCard } from "./SolarSavingsCard";
import { 
  solarKpiStack1, 
  solarKpiStack2, 
  solarKpiStack3, 
  solarSavingsData 
} from "../data/solarMockData";

export function SolarKpiStrip() {
  return (
    <div className="solar-kpi-row">
      <div className="solar-kpi-stack-1">
        {solarKpiStack1.map((kpi) => (
          <SolarKpiCard key={kpi.key} data={kpi} />
        ))}
      </div>

      <div className="solar-kpi-stack-2">
        {solarKpiStack2.map((kpi) => (
          <SolarKpiCard key={kpi.key} data={kpi} />
        ))}
      </div>

      <div className="solar-kpi-savings">
        <SolarSavingsCard data={solarSavingsData} />
      </div>

      <div className="solar-kpi-stack-3">
        {solarKpiStack3.map((kpi) => (
          <SolarKpiCard key={kpi.key} data={kpi} />
        ))}
      </div>
    </div>
  );
}
