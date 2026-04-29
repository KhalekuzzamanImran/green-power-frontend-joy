/**
 * Grid Source Dashboard — mock data
 * Values are derived from the Figma design (node 520:79).
 */

/* ── KPI cards ────────────────────────────────────────────── */

export const gridKpiRow1 = [
  {
    key: "import-today",
    label: "Energy Imported (Today)",
    value: "250 kW",
    note: "Daily Limit: 300 kW · 83% Used",
    delta: 5.1,
    variant: "yellow"
  },
  {
    key: "net-energy",
    label: "Net Grid Energy",
    value: "135 kWh Import",
    note: "Import > Export by 135 kWh",
    delta: 5.1,
    variant: "yellow"
  },
  {
    key: "export-month",
    label: "Energy Exported (This Month)",
    value: "110 kWh",
    note: "Monthly Target: 150 kWh · 73% Completed",
    delta: -5.1,
    variant: "yellow"
  },
  {
    key: "cost-today",
    label: "Grid Energy Cost (Today)",
    value: "2,800 BDT",
    note: "Daily Budget: 3,500 BDT · 80% Used",
    delta: 5.1,
    variant: "green"
  },
  {
    key: "peak-demand",
    label: "Peak Grid Demand",
    value: "32 kW",
    note: "Limit: 40 kW · 80% Utilized",
    delta: 5.1,
    variant: "yellow"
  },
  {
    key: "peak-power",
    label: "Peak Power",
    value: "25 kW",
    note: "Today's Max · Limit: 30 kW",
    delta: 5.1,
    variant: "yellow"
  },
];

export const gridKpiRow2 = [
  {
    key: "export-today",
    label: "Energy Exported (Today)",
    value: "85 kW",
    note: "Daily Target: 120 kW · 71% Completed",
    delta: 5.1,
    variant: "yellow"
  },
  {
    key: "import-month",
    label: "Energy Imported (This Month)",
    value: "120 kWh",
    note: "Monthly Limit: 200 kWh · 60% Used",
    delta: 5.1,
    variant: "yellow"
  },
  {
    key: "net-energy-month",
    label: "Net Grid Energy (This Month)",
    value: "-10 kWh",
    note: "Export > Import by 10 kWh",
    delta: 5.1,
    variant: "yellow"
  },
  {
    key: "cost-month",
    label: "Grid Energy Cost (This Month)",
    value: "28,000 BDT",
    note: "Monthly Budget: 50,000 BDT · 56% Used",
    delta: 5.1,
    variant: "green"
  },
  {
    key: "power-factor",
    label: "Power Factor",
    value: "0.98",
    note: "Optimal Range: 0.95–1.00",
    delta: 5.1,
    variant: "yellow"
  },
  {
    key: "cumulative-cycle",
    label: "Cumulative Cycle",
    value: "4565 cycles",
    note: "Estimated Life: 6000 cycles · 76% Used",
    delta: 5.1,
    variant: "yellow"
  },
];

/* ── Power flow ───────────────────────────────────────────── */

export const gridPowerFlow = {
  grid: { kw: 19.25, label: "Grid" },
  eldc: { label: "ELDC", sublabel: "(Economic Load Dispatch Center)" },
  loads: { kw: 222.3, label: "Loads", sublabel: "Total Load" },
  status: [
    {
      key: "status",
      label: "Grid Status",
      value: "CONNECTED",
      bg: "#00b956",
    },
    {
      key: "availability",
      label: "Grid Availability",
      value: "99.2%",
      bg: "#eab308", // approximation of the orange/yellow
    },
    {
      key: "import",
      label: "Power Import Now",
      value: "18 kWh",
      bg: "#eab308", // approximation
    },
  ],
};

/* ── Charts ───────────────────────────────────────────────── */

export const gridRealtimeHourly = Array.from({ length: 15 }, (_, i) => {
  const hour = String(i).padStart(2, "0");
  const maxH = 200;
  const h = [24, 24, 24, 24, 117, 140, 174, 187, 201, 191, 160, 156, 117, 92, 110];
  const val = Math.round((h[i] || 50) / maxH * 100);
  return { time: hour, value: val };
});

export const gridMonthlyDaily = Array.from({ length: 15 }, (_, i) => {
  const day = String(i).padStart(2, "0");
  const maxH = 150;
  const h = [78, 50, 113, 142, 60, 133, 142, 136, 130, 104, 78, 61, 120, 100, 125];
  const val = Math.round((h[i] || 50) / maxH * 100);
  return { time: day, value: val };
});

const months = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
export const gridYearlyImport = months.map((month, i) => {
  const maxH = 150;
  const h = [18, 18, 25, 32, 78, 113, 142, 100, 90, 80, 50, 40];
  const val = Math.round((h[i] || 50) / maxH * 100);
  return { time: month, value: val };
});
