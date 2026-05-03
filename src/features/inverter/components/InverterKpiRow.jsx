import { useMonitoringData } from "../../monitoring/hooks/useMonitoringData";
import { mockInverterData } from "../../monitoring/data/mockData";

export function InverterKpiRow() {
  const { kpis } = mockInverterData;

  return (
    <div className="inverter-kpi-row">
      {kpis.map((kpi, idx) => {
        const isSavings = kpi.id === "total-savings";
        const isStatus = kpi.id === "inverter-status";
        const valColor = kpi.id === "total-savings" || isStatus ? "green" : "purple";

        return (
          <div
            key={kpi.id}
            className={`inverter-kpi-card border-${kpi.color} ${isSavings ? "bg-green-tint" : ""}`}
          >
            <div className="inverter-kpi-label">{kpi.label}</div>
            <div>
              <div className={`inverter-kpi-value text-${valColor}`}>{kpi.value}</div>
              <div className="inverter-kpi-sublabel">{kpi.subLabel}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
