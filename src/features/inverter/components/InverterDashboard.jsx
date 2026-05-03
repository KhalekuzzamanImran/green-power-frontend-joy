import "../inverter.css";
import { InverterControls } from "./InverterControls";
import { InverterKpiRow } from "./InverterKpiRow";
import { InverterTable } from "./InverterTable";
import { InverterPagination } from "./InverterPagination";

export function InverterDashboard() {
  return (
    <div className="inverter-dashboard-root">
      <InverterControls />
      <InverterKpiRow />
      <InverterTable />
      <InverterPagination />
    </div>
  );
}
