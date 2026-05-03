import { Download } from "lucide-react";
import { mockInverterData } from "../../monitoring/data/mockData";

export function InverterTable() {
  const { inverters } = mockInverterData;

  return (
    <div className="inverter-table-container">
      <div className="inverter-table-wrapper">
        <table className="inverter-table">
          <thead>
            <tr>
              <th>INVERTER ID</th>
              <th>STATUS</th>
              <th>TODAY'S SOLAR</th>
              <th>TODAY'S GRID</th>
              <th>NET BATTERY</th>
              <th>NET GRID EXPORT</th>
              <th>ACTIONS</th>
            </tr>
          </thead>
          <tbody>
            {inverters.map((inv) => (
              <tr key={inv.id}>
                <td>
                  <span className="inv-id">{inv.id}</span>
                </td>
                <td>
                  <span
                    className={`inv-badge ${
                      inv.status === "Active" ? "inv-badge-active" : "inv-badge-warning"
                    }`}
                  >
                    {inv.status}
                  </span>
                </td>
                <td>
                  <div className="inv-val slate">{inv.solar.value}</div>
                  <div className="inv-sub">{inv.solar.label}</div>
                </td>
                <td>
                  <div className="inv-val slate">{inv.grid.value}</div>
                  <div className="inv-sub">{inv.grid.label}</div>
                </td>
                <td>
                  <div className="inv-val purple">{inv.battery.value}</div>
                  <div className="inv-sub">{inv.battery.label}</div>
                </td>
                <td>
                  <div className="inv-val green">{inv.gridExport.value}</div>
                  <div className="inv-sub">{inv.gridExport.label}</div>
                </td>
                <td>
                  <button className="inv-action-btn">
                    <Download className="h-4 w-4" />
                    Export
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
