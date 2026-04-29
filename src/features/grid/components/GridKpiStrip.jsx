import React from "react";
import { GridKpiCard } from "./GridKpiCard";
import { gridKpiRow1, gridKpiRow2 } from "../data/gridMockData";

export function GridKpiStrip() {
  return (
    <>
      <div className="grid-kpi-row grid-kpi-row1">
        {gridKpiRow1.map((kpi) => (
          <GridKpiCard key={kpi.key} data={kpi} />
        ))}
      </div>
      <div className="grid-kpi-row grid-kpi-row2">
        {gridKpiRow2.map((kpi) => (
          <GridKpiCard key={kpi.key} data={kpi} />
        ))}
      </div>
    </>
  );
}
