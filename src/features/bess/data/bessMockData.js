/**
 * BESS Source Dashboard — mock data
 * Values are derived from the Figma design (node 502:4503).
 */

/* ── KPI cards ────────────────────────────────────────────── */

export const bessKpiRow1 = [
  {
    key: "charge-rate",
    label: "Charge Rate",
    value: "25 kW",
    note: "Max Capacity: 30 kW · Utilization: 83%",
    delta: -5.1,
  },
  {
    key: "duration",
    label: "Duration at Current Loade",
    value: "2.5 hr",
    note: "Based on Current Load: 10 kW",
    delta: -5.1,
  },
  {
    key: "discharge-energy",
    label: "Discharge Energy (Today)",
    value: "110 kWh",
    note: "Target: 15.0% by Q4",
    delta: -5.1,
  },
  {
    key: "round-trip",
    label: "Round Trip Efficiency",
    value: "92%",
    note: "Loss: 8% · Last Cycle Avg",
    delta: 5.1,
  },
  {
    key: "peak-power",
    label: "Peak Power",
    value: "25 kW",
    note: "Today's Max · Limit: 30 kW",
    delta: 5.1,
  },
];

export const bessKpiRow2 = [
  {
    key: "discharge-rate",
    label: "Discharge Rate",
    value: "20 kW",
    note: "Max Capacity: 30 kW · Utilization: 67%",
    delta: 5.1,
  },
  {
    key: "charge-energy",
    label: "Charge Energy (Today)",
    value: "120 kWh",
    note: "Daily Target: 150 kWh · 80% Completed",
    delta: 5.1,
  },
  {
    key: "net-energy",
    label: "Net Energy (Today)",
    value: "-10 kWh",
    note: "Discharge > Charge by 10 kWh",
    delta: 5.1,
  },
  {
    key: "cycle-count",
    label: "Cycle Count(this month)",
    value: "45 cycles",
    note: "Estimated Life: 6000 cycles · 76% Used",
    delta: 5.1,
  },
  {
    key: "cumulative-cycle",
    label: "Cumulative Cycle Count",
    value: "4565 cycles",
    note: "Battery Health: 88% · Degradation: 12%",
    delta: 5.1,
  },
];

/* ── Power flow ───────────────────────────────────────────── */

export const bessPowerFlow = {
  bess: { kw: 33.3, label: "BESS" },
  eldc: { label: "ELDC", sublabel: "(Economic Load Dispatch Center)" },
  loads: { kw: 352.7, label: "Loads", sublabel: "Total Load" },
  status: [
    {
      key: "soc",
      label: "State of Charge",
      value: "68%",
      gradient: "linear-gradient(153deg, #f5d103 0.56%, #ab9100 97.34%)",
    },
    {
      key: "soh",
      label: "State of Health",
      value: "96%",
      gradient: "linear-gradient(153deg, #22c55e 0.56%, #15803d 97.34%)",
    },
    {
      key: "capacity",
      label: "Available Capacity",
      value: "320 kWh",
      gradient: "linear-gradient(153deg, #3b82f6 0.56%, #1d4ed8 97.34%)",
    },
  ],
};

/* ── Real-time BESS Power Uses (hourly, 12 hours shown) ── */

export const bessRealtimeHourly = Array.from({ length: 12 }, (_, i) => {
  const hour = String(i).padStart(2, "0");
  // Heights loosely match Figma bar proportions
  const heights = [48, 59, 117, 113, 174, 187, 163, 156, 160, 156, 78, 61];
  const maxH = 201;
  const kWh = Math.round((heights[i] / maxH) * 35);
  return { hour, kWh };
});

/* ── Day-wise Monthly Generation (30 days) ──────────────── */

function randomBessDaily(seed) {
  // Deterministic pseudo-random from seed
  const x = Math.sin(seed * 127.1) * 43758.5453;
  return Math.abs(x - Math.floor(x));
}

export const bessMonthlyGeneration = Array.from({ length: 30 }, (_, i) => {
  const day = String(i + 1).padStart(2, "0");
  const r = randomBessDaily(i + 1);
  const kWh = Math.round(40 + r * 120);
  return { day, kWh };
});

// Average line value
export const bessMonthlyAverage =
  Math.round(
    bessMonthlyGeneration.reduce((s, d) => s + d.kWh, 0) /
      bessMonthlyGeneration.length,
  );
