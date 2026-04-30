import React from "react";
import { AlertTriangle, Info, Server, Clock, Check, Trash2 } from "lucide-react";
import { alertsList } from "../data/alertsMockData";

function getSeverityIcon(severity) {
  if (severity === "Critical") return <AlertTriangle size={20} strokeWidth={2.5} />;
  if (severity === "Warning") return <AlertTriangle size={20} strokeWidth={2.5} />;
  return <Info size={20} strokeWidth={2.5} />;
}

export function AlertsTable() {
  return (
    <div className="alerts-table-container">
      <table className="alerts-table">
        <thead>
          <tr>
            <th style={{ width: "40px" }}>
              <input type="checkbox" />
            </th>
            <th>Alert Details</th>
            <th>Device</th>
            <th>Time</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {alertsList.map((alert) => {
            const severityClass = alert.severity.toLowerCase();
            const statusClass = alert.status.toLowerCase();

            return (
              <tr key={alert.id}>
                <td>
                  <input type="checkbox" />
                </td>
                
                <td>
                  <div className="alerts-cell-details">
                    <div className={`alerts-cell-icon alerts-cell-icon--${severityClass}`}>
                      {getSeverityIcon(alert.severity)}
                    </div>
                    <div className="alerts-cell-text">
                      <div className="alerts-cell-title">
                        {alert.title}
                        <span className={`alerts-badge alerts-badge--${severityClass}`}>
                          {alert.severity}
                        </span>
                      </div>
                      <div className="alerts-cell-desc">{alert.description}</div>
                    </div>
                  </div>
                </td>

                <td>
                  <div className="alerts-cell-device">
                    <Server size={16} strokeWidth={2.5} />
                    <span>{alert.device}</span>
                  </div>
                </td>

                <td>
                  <div className="alerts-cell-time">
                    <Clock size={16} strokeWidth={2.5} />
                    <span>{alert.time}</span>
                  </div>
                </td>

                <td>
                  <span className={`alerts-status-badge alerts-status-badge--${statusClass}`}>
                    {alert.status}
                  </span>
                </td>

                <td>
                  <div className="alerts-cell-actions">
                    <button className="alerts-action-btn" title="Acknowledge">
                      <Check size={16} strokeWidth={2.5} />
                    </button>
                    <button className="alerts-action-btn" title="Delete">
                      <Trash2 size={16} strokeWidth={2.5} />
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
