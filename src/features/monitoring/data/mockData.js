const HOURS_24 = Array.from({ length: 24 }, (_, i) => i);

function solarForHour(h) {
  if (h < 6 || h > 18) return 0;
  const peak = 12.75;
  const spread = 4.5;
  return Math.max(0, 4.2 * Math.exp(-Math.pow((h - peak) / spread, 2)));
}

function dayLoadSolarForHour(h) {
  if (h < 6 || h > 18) return 0;
  return Math.max(0, 2.4 * Math.exp(-Math.pow((h - 13) / 4.5, 2)));
}

const solarCurve = HOURS_24.map((h) => {
  const time = `${String(h).padStart(2, "0")}:00`;
  const solar = Number(solarForHour(h).toFixed(2));
  return {
    time,
    solar,
    baseline: Number((solar * 0.92).toFixed(2)),
    bess: h >= 17 && h <= 22 ? 1.2 : 0,
    grid: h < 7 || h > 18 ? 1.6 : 0.4,
    dgSet: h >= 19 && h <= 23 ? 0.8 : 0,
  };
});

const dayLoad = HOURS_24.map((h) => {
  const hh12 = h % 12 === 0 ? 12 : h % 12;
  const suffix = h < 12 ? "AM" : "PM";
  const solar = Number(dayLoadSolarForHour(h).toFixed(2));
  const bess = h >= 17 && h <= 21 ? 0.6 : 0;
  const grid = h < 6 ? 2.1 : h > 19 ? 1.4 : 0.3;
  const dgSet = h >= 18 && h <= 22 ? 0.9 : 0;
  return {
    time: `${String(hh12).padStart(2, "0")}:00 ${suffix}`,
    hour: h,
    solar,
    bess,
    grid,
    dgSet,
  };
});

export const mockMonitoring = {
  site: {
    name: "Industrial Complex, Sector 62",
    cod: "01/01/2026",
    mapImage: "/assets/monitoring/site/site-map.png",
  },
  alerts: {
    critical: [
      {
        id: "alert-1",
        title: "Inverter Failure - Site B4",
        detail: "Technician dispatched. ETA: 45m",
      },
    ],
    info: [
      {
        id: "alert-2",
        title: "BESS Thermal Optimization",
        detail: "Automatic fan speed adjustment active.",
      },
    ],
  },
  weather: {
    tempF: 86,
    humidityPct: 70,
    windMs: 3.09,
    windDirDeg: 220,
    city: "Dhaka, Bangladesh",
  },
  generation: {
    dg: {
      label: "DG Generation",
      value: 300.1,
      unit: "GWh",
      delta: -5.1,
      note: "Target: 15.0% by Q4",
    },
    solar: {
      label: "Solar Generation",
      value: 18000,
      unit: "GWh",
      active: true,
      note: "Carbon Offset: 14,280 Tons CO2",
    },
  },
  emissions: [
    { key: "coal", label: "STD Coal Savings", value: 25, unit: "kg", delta: 30.4 },
    { key: "co2", label: "Reduction CO\u2082 Emis", value: 30, unit: "kg", delta: 12.4 },
    { key: "so2", label: "Reducing SO\u2082 Emis", value: 50, unit: "kg", delta: 14.7 },
    { key: "nox", label: "NO\u2093 Reduction", value: 50, unit: "kg", delta: 17.0 },
    { key: "carbon", label: "Carbon Powder Redu", value: 50, unit: "kg", delta: 19.99 },
  ],
  airQuality: [
    { key: "pm1", label: "PM-1.0", unit: "ug/m3", value: 500, threshold: "< 300" },
    { key: "pm25", label: "PM-2.5", unit: "ug/m3", value: 500, threshold: "< 300" },
    { key: "pm10", label: "PM-10", unit: "ug/m3", value: 500, threshold: "< 300" },
    { key: "humidity", label: "HUMIDITY", unit: "\u00b0C | \u00b0F", value: 50, sub: "Wind: 11 km/h" },
  ],
  savings: {
    currency: "BDT",
    solar: 145670,
    dg: 145670,
    gridEquivalent: 145670,
    cumulative: 145670,
  },
  powerFlow: {
    inverterFilter: "All Inverter",
    kpis: [
      { key: "solar", label: "Today's Solar", value: "1,847 kWh" },
      { key: "grid", label: "Today's Grid", value: "876 kWh" },
      { key: "bess", label: "BESS Discharge", value: "423 kWh" },
      { key: "savings", label: "Today's Savings", value: "\u09f312,450" },
      { key: "net", label: "Net Grid Export", value: "423 kWh" },
    ],
    equipment: {
      pv: { kw: 16.3 },
      bess: { kw: 16.3 },
      grid: { kw: 16.3 },
      generator: { kw: 16.3 },
    },
    eldc: { totalLoadTop: 606.7, totalLoadBottom: 606.7 },
  },
  fleet: {
    vsYesterdayPct: 4.2,
    series: [
      { period: "TODAY", pv: 42, grid: 12, dgSet: 6 },
      { period: "MONTHLY", pv: 24, grid: 10, dgSet: 4 },
      { period: "TOTAL", pv: 48, grid: 14, dgSet: 8 },
    ],
  },
  solarCurve,
  dayLoad,
  limits: {
    sanctionedLoadMW: 4.5,
    peakSolarMW: 4.2,
    peakSolarTime: "12:45",
  },
  sideNav: {
    activeKey: "grid-tied-home",
    items: [
      {
        key: "grid-tied-home",
        label: "Grid Tied Home",
        icon: "grid-tied-home",
        expandable: true,
        defaultOpen: true,
        children: [
          { key: "solar", label: "Solar", icon: "solar" },
          { key: "bess", label: "BESS", icon: "bess" },
          { key: "grid", label: "Grid", icon: "grid" },
          { key: "dg", label: "DG", icon: "dg" },
        ],
      },
      {
        key: "residence",
        label: "Residence",
        icon: "residence",
        expandable: true,
        children: [],
      },
    ],
    secondary: [
      { key: "alerts", label: "Alerts", icon: "alerts", badge: "2 ACTIVE" },
      { key: "support", label: "Support", icon: "support" },
    ],
  },
};
