/**
 * Alerts Dashboard — mock data
 * Values derived from Figma node 526:8342
 */

export const alertSummaryKpis = [
  {
    key: "total",
    title: "TOTAL ALERTS",
    value: "6",
    subtext: "Last 24 hours",
    theme: "total", // orange-red bg
    icon: "bell",
  },
  {
    key: "critical",
    title: "CRITICAL",
    value: "3",
    subtext: "Requires immediate attention",
    theme: "critical", // solid red
    icon: "alert-triangle",
  },
  {
    key: "warning",
    title: "WARNING",
    value: "2",
    subtext: "Monitor closely",
    theme: "warning", // orange
    icon: "alert-triangle",
  },
  {
    key: "unack",
    title: "UNACKNOWLEDGED",
    value: "4",
    subtext: "Action required",
    theme: "unack", // blue
    icon: "bell-off",
  },
];

export const alertsList = [
  {
    id: "1",
    title: "Solar Panel Efficiency Low",
    description: "Output below 40% of peak capacity.",
    severity: "Critical",
    device: "Solar-Array-01",
    deviceType: "server",
    time: "38m ago",
    status: "Active",
  },
  {
    id: "2",
    title: "Battery Over-Discharge",
    description: "SoC dropped below 20% limit.",
    severity: "Critical",
    device: "BESS-Bank-01",
    deviceType: "server",
    time: "38m ago",
    status: "Active",
  },
  {
    id: "3",
    title: "Grid Power Instability",
    description: "Voltage fluctuations detected beyond safe range.",
    severity: "Warning",
    device: "Grid-Meter-01",
    deviceType: "server",
    time: "39m ago",
    status: "Acked",
  },
  {
    id: "4",
    title: "Generator Fuel Low",
    description: "Remaining runtime estimated under 30 minutes.",
    severity: "Warning",
    device: "Backup-Gen-01",
    deviceType: "server",
    time: "40m ago",
    status: "Active",
  },
  {
    id: "5",
    title: "Inverter Sync Status",
    description: "Successfully synchronized with grid power.",
    severity: "Info",
    device: "Inverter-01",
    deviceType: "server",
    time: "41m ago",
    status: "Acked",
  },
  {
    id: "6",
    title: "Communication Timeout",
    description: "Smart meter not responding to polling requests.",
    severity: "Critical",
    device: "Meter-Hub-01",
    deviceType: "server",
    time: "42m ago",
    status: "Active",
  },
];
