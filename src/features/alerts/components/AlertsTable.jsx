import React, { useState } from "react";
import { AlertTriangle, Info, Server, Clock, Check, Trash2, CheckCircle2, X } from "lucide-react";
import { alertsList } from "../data/alertsMockData";

function getSeverityIcon(severity) {
  if (severity === "Critical") return <AlertTriangle size={20} strokeWidth={2.5} />;
  if (severity === "Warning") return <AlertTriangle size={20} strokeWidth={2.5} />;
  return <Info size={20} strokeWidth={2.5} />;
}

export function AlertsTable() {
  const [selectedIds, setSelectedIds] = useState(new Set(["1", "2", "3", "4", "5", "6"]));

  const toggleSelectAll = () => {
    if (selectedIds.size === alertsList.length) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(alertsList.map(a => a.id)));
    }
  };

  const toggleSelect = (id) => {
    const next = new Set(selectedIds);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setSelectedIds(next);
  };

  const hasSelection = selectedIds.size > 0;

  return (
    <div className="alerts-table-wrapper">
      {hasSelection && (
        <div className="alerts-selection-tab">
          <div className="alerts-selection-tab__left">
            <div className="alerts-selection-tab__icon">
              <CheckCircle2 size={20} strokeWidth={2.5} />
            </div>
            <span className="alerts-selection-tab__text">{selectedIds.size} alerts selected</span>
          </div>
          <div className="alerts-selection-tab__right">
            <button className="alerts-sel-btn alerts-sel-btn--ack">
              <Check size={16} strokeWidth={2.5} />
              Acknowledge
            </button>
            <button className="alerts-sel-btn alerts-sel-btn--del">
              <Trash2 size={16} strokeWidth={2.5} />
              Delete
            </button>
            <button className="alerts-sel-btn alerts-sel-btn--cancel" onClick={() => setSelectedIds(new Set())}>
              <X size={16} strokeWidth={2.5} />
              Cancel
            </button>
          </div>
        </div>
      )}

      <div className="alerts-table-card">
        <div className="alerts-table-container">
          <table className="alerts-table">
            <thead>
              <tr>
                <th style={{ width: "40px" }}>
                  <input 
                    type="checkbox" 
                    className="alerts-checkbox"
                    checked={selectedIds.size === alertsList.length && alertsList.length > 0}
                    onChange={toggleSelectAll} 
                  />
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
                const isSelected = selectedIds.has(alert.id);

                return (
                  <tr key={alert.id} className={isSelected ? "alerts-table-row--selected" : ""}>
                    <td>
                      <input 
                        type="checkbox" 
                        className="alerts-checkbox"
                        checked={isSelected}
                        onChange={() => toggleSelect(alert.id)}
                      />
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

      <div className="alerts-footer">
        <span className="alerts-footer-text">Showing 6 of 6 alerts</span>
        <span className="alerts-footer-text">4 unacknowledged • 2 acknowledged</span>
      </div>
    </div>
    </div>
  );
}
