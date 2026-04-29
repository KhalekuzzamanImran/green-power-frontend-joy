import React from "react";
import { DgKpiCard } from "./DgKpiCard";
import { dgKpiRow1, dgKpiRow2 } from "../data/dgMockData";

export function DgKpiStrip() {
  return (
    <>
      <div className="dg-kpi-row dg-kpi-row1">
        {dgKpiRow1.map((kpi) => (
          <DgKpiCard key={kpi.key} data={kpi} />
        ))}
      </div>
      <div className="dg-kpi-row dg-kpi-row2">
        {dgKpiRow2.map((kpi) => (
          <DgKpiCard key={kpi.key} data={kpi} />
        ))}
      </div>
    </>
  );
}
