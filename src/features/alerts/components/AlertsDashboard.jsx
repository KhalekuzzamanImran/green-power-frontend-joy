import React from "react";
import "../alerts.css";

import { AlertsSummaryStrip } from "./AlertsSummaryStrip";
import { AlertsFilterBar } from "./AlertsFilterBar";
import { AlertsTable } from "./AlertsTable";
import { RefreshCw, Download } from "lucide-react";

export function AlertsDashboard() {
  return (
    <div className="alerts-dash-layout">
      <AlertsSummaryStrip />

      <div className="alerts-content-area">
        <div className="alerts-header">
          <div className="alerts-header__title">
            <h1>Alert Management</h1>
            <p>Monitor and manage system alerts and notifications</p>
          </div>
          <div className="alerts-header__actions">
            <button className="alerts-header__btn alerts-header__btn--refresh">
              <RefreshCw size={16} strokeWidth={2.5} />
              Refresh
            </button>
            <button className="alerts-header__btn alerts-header__btn--export">
              <Download size={16} strokeWidth={2.5} />
              Export
            </button>
          </div>
        </div>

        <AlertsFilterBar />
        <AlertsTable />

        <div className="alerts-footer">
          <span className="alerts-footer-text">Showing 6 of 6 alerts</span>
          <span className="alerts-footer-text">4 unacknowledged • 2 acknowledged</span>
        </div>
      </div>
    </div>
  );
}
