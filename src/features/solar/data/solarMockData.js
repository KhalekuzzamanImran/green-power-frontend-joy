/**
 * Solar Source Dashboard — mock data
 * Values are derived from the Figma design (node 499:67).
 */

/* ── KPI cards ────────────────────────────────────────────── */

export const solarKpiStack1 = [
  {
    key: "full-cap",
    label: "Full Capacity Hour",
    value: "5.6 hr",
    note: "Daily Avg Target: 6.5 hr · 86% Achieved",
    delta: -5.1, // red down
    variant: "orange",
  },
  {
    key: "perf-ratio",
    label: "Solar Performance Ratio",
    value: "85%",
    note: "System Efficiency · Loss: 15%",
    delta: 5.1, // green up
    variant: "orange",
  }
];

export const solarKpiStack2 = [
  {
    key: "avg-cap",
    label: "Avg Full Capacity HR",
    value: "4.6 hr",
    note: "30-Day Avg · Target: 6.5 hr",
    delta: -5.1, // red down
    variant: "orange",
  },
  {
    key: "today-gen",
    label: "Today Generation",
    value: "300 kWh",
    note: "Daily Target: 400 kWh · 75% Completed",
    delta: 5.1, // green up
    variant: "orange",
  }
];

export const solarKpiStack3 = [
  {
    key: "month-gen",
    label: "This Month Generation",
    value: "300.1 GWh",
    note: "Monthly Target: 400 GWh · 75% Completed",
    delta: 5.1, // green up
    variant: "orange",
  },
  {
    key: "cum-gen",
    label: "Cumulative Generation",
    value: "18000 GWh",
    note: "Lifetime Total · CO₂ Offset: 14.2k Tons",
    delta: 5.1, // green up
    variant: "orange",
  }
];

export const solarSavingsData = {
  today: "৳ 50",
  thisMonth: "৳ 250",
  avgMonthly: "৳ 230",
  cumulative: "৳ 5,000",
};

/* ── Power flow ───────────────────────────────────────────── */

export const solarPowerFlow = {
  pv: { kw: 16.3, label: "PV" },
  eldc: { label: "ELDC", sublabel: "(Economic Load Dispatch Center)" },
  loads: { kw: 606.7, label: "Loads", sublabel: "Total Load" },
  status: [
    {
      key: "full-cap",
      label: "Full Capacity HR",
      value: "5.6 HR",
      bg: "#eab308", 
    },
    {
      key: "perf-ratio",
      label: "Solar Performance",
      value: "85%",
      bg: "#eab308",
    },
  ],
};

/* ── Charts ───────────────────────────────────────────────── */

export const solarRealtimeHourly = Array.from({ length: 15 }, (_, i) => {
  const hour = String(i).padStart(2, "0");
  const maxH = 200;
  const h = [50, 50, 50, 60, 150, 160, 170, 70, 70, 50, 80, 75, 60, 50, 40];
  const val = Math.round((h[i] || 50) / maxH * 100);
  return { time: hour, value: val };
});

export const solarMonthlyDaily = Array.from({ length: 15 }, (_, i) => {
  const day = String(i).padStart(2, "0");
  const maxH = 150;
  const h = [60, 50, 70, 90, 60, 90, 90, 85, 75, 50, 60, 45, 90, 65, 80];
  const val = Math.round((h[i] || 50) / maxH * 100);
  return { time: day, value: val };
});

const months = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
export const solarYearlyExport = months.map((month, i) => {
  const maxH = 150;
  const h = [20, 15, 25, 30, 80, 110, 120, 110, 80, 50, 45, 40, 20, 15];
  const val = Math.round((h[i] || 50) / maxH * 100);
  return { time: month, value: val };
});
