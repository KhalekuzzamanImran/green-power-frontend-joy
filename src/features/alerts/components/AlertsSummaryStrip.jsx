import React from "react";
import { AlertSummaryCard } from "./AlertSummaryCard";
import { alertSummaryKpis } from "../data/alertsMockData";

export function AlertsSummaryStrip() {
  return (
    <div className="alerts-summary-strip">
      {alertSummaryKpis.map((kpi) => (
        <AlertSummaryCard key={kpi.key} data={kpi} />
      ))}
    </div>
  );
}
