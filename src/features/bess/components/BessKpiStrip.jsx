import { BessKpiCard } from "./BessKpiCard";
import { bessKpiRow1, bessKpiRow2 } from "../data/bessMockData";

/**
 * Two rows of 5 KPI cards each.
 * Row 1: yellow accent (charge/discharge/efficiency metrics)
 * Row 2: green accent (cycle / capacity metrics)
 */
export function BessKpiStrip() {
  return (
    <>
      <div className="bess-kpi-row1">
        <div className="bess-kpi-row">
          {bessKpiRow1.map((kpi) => (
            <BessKpiCard
              key={kpi.key}
              label={kpi.label}
              value={kpi.value}
              note={kpi.note}
              delta={kpi.delta}
              variant="yellow"
            />
          ))}
        </div>
      </div>
      <div className="bess-kpi-row2">
        <div className="bess-kpi-row">
          {bessKpiRow2.map((kpi) => (
            <BessKpiCard
              key={kpi.key}
              label={kpi.label}
              value={kpi.value}
              note={kpi.note}
              delta={kpi.delta}
              variant="green"
            />
          ))}
        </div>
      </div>
    </>
  );
}
