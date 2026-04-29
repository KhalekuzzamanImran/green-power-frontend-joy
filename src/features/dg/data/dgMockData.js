/**
 * DG Source Dashboard — mock data
 * Values are derived from the Figma design (node 526:3932).
 */

/* ── KPI cards ────────────────────────────────────────────── */

export const dgKpiRow1 = [
  {
    key: "energy-gen",
    label: "Energy Generated (Today)",
    value: "520 kWh",
    note: "Daily Target: 600 kWh · 87% Achieved",
    delta: 5.1,
  },
  {
    key: "fuel-cons",
    label: "Fuel Consumption (Today)",
    value: "140 L",
    note: "Efficiency Ratio: 3.7 kWh/L · Trend: Stable",
    delta: 5.1,
  },
  {
    key: "fuel-eff",
    label: "Fuel Efficiency",
    value: "3.7 kWh/L",
    note: "Current Avg: 3.7 kWh/L · Baseline: 4.0 kWh/L",
    delta: -5.1, // down red arrow in design
  },
  {
    key: "peak-load",
    label: "Peak Load",
    value: "22 kW",
    note: "Limit: 25 kW · Current Usage: 88%",
    delta: -5.1, // down red arrow
  },
];

export const dgKpiRow2 = [
  {
    key: "load-factor",
    label: "Load Factor",
    value: "72%",
    note: "Operational Efficiency: 72% · Goal: >80%",
    delta: 5.1,
  },
  {
    key: "avail-cap",
    label: "Available Capacity",
    value: "25 kW",
    note: "Total System Rating: 30 kW · Reserved: 5 kW",
    delta: 5.1,
  },
  {
    key: "runtime",
    label: "Runtime (Today)",
    value: "8.5 hr",
    note: "Total Active Hours: 8.5 hr · Idle Time: 1.5 hr",
    delta: 5.1,
  },
  {
    key: "start-count",
    label: "Start Count (Month)",
    value: "18",
    note: "Scheduled Cycles: 18 · Maintenance Interval: 50",
    delta: 5.1,
  },
];

/* ── Power flow ───────────────────────────────────────────── */

export const dgPowerFlow = {
  generator: { kw: 44.45, label: "Generator" },
  eldc: { label: "ELDC", sublabel: "(Economic Load Dispatch Center)" },
  loads: { kw: 560.2, label: "Loads", sublabel: "Total Load" },
  status: [
    {
      key: "status",
      label: "Running Status",
      value: "Running",
      bg: "#00b956",
    },
    {
      key: "load-factor",
      label: "Load Factor",
      value: "72%",
      bg: "#eab308", 
    },
    {
      key: "capacity",
      label: "Available Capacity",
      value: "25 kW",
      bg: "#eab308",
    },
  ],
};

/* ── Charts ───────────────────────────────────────────────── */

export const dgRealtimeHourly = Array.from({ length: 12 }, (_, i) => {
  const hour = String(i).padStart(2, "0");
  const maxH = 200;
  const h = [140, 100, 60, 0, 0, 0, 0, 160, 40, 30, 120, 0];
  const val = Math.round((h[i] || 0) / maxH * 100);
  return { time: hour, value: val };
});

export const dgMonthlyDaily = Array.from({ length: 31 }, (_, i) => {
  const day = String(i).padStart(2, "0");
  const maxH = 150;
  const h = [
    50, 40, 50, 45, 40, 55, 40, 40, 40, 80, 80, 50, 65, 85, 80, 75,
    55, 40, 35, 30, 85, 50, 50, 50, 60, 85, 50, 85, 50, 45, 80
  ];
  const val = Math.round((h[i] || 50) / maxH * 100);
  return { time: day, value: val };
});
