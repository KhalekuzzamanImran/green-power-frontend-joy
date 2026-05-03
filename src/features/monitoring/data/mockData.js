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

function formatHour12(h) {
  const hh = Math.floor(h);
  const mm = Math.round((h - hh) * 60);
  const hh12 = hh % 12 === 0 ? 12 : hh % 12;
  const suffix = hh < 12 ? "AM" : "PM";
  return `${String(hh12).padStart(2, "0")}:${String(mm).padStart(2, "0")} ${suffix}`;
}

/**
 * Day-load curve — each source dominates a different time window
 * (matches the Figma reference).
 *   Grid   : 00:00 – 08:00 (rising, then a dip)
 *   DG Set : 07:30 – 09:30 (small spike)
 *   Solar  : 10:00 – 20:00 (bell curve, peak around 14:00)
 *   BESS   : 20:00 – 23:30 (evening peak with slight chatter)
 * Sampled every 30 min for smoother area curves.
 */
const dayLoad = Array.from({ length: 48 }, (_, i) => {
  const h = i * 0.5;
  const entry = {
    time: formatHour12(h),
    hour: h,
    solar: 0,
    bess: 0,
    grid: 0,
    dgSet: 0,
  };

  if (h < 7) {
    entry.grid = 1.6 + (h / 7) * 2.0;
  } else if (h < 8) {
    entry.grid = Math.max(0, 3.6 - (h - 7) * 3.0);
  }

  if (h >= 7.5 && h < 9.5) {
    entry.dgSet = Math.sin(((h - 7.5) / 2) * Math.PI) * 1.1;
  }

  if (h >= 10 && h < 20) {
    const t = (h - 10) / 10;
    entry.solar = 3.4 * Math.exp(-Math.pow((t - 0.4) / 0.32, 2));
    if (h >= 19) entry.solar = Math.max(0, entry.solar - (h - 19) * 1.2);
  }

  if (h >= 20 && h < 24) {
    const t = (h - 20) / 4;
    const noise = 0.25 * Math.sin(h * 5.5);
    entry.bess = Math.max(0, 1.6 + Math.sin(t * Math.PI) * 1.6 + noise);
  }

  return entry;
});

export const mockInverterData = {
  kpis: [
    { id: "total-nrg-gen", label: "TOTAL NRG GEN (TODAY)", value: "7,388 kWh", subLabel: "Total Solar Production", color: "purple" },
    { id: "total-grid-cons", label: "TOTAL GRID CONS", value: "3,504 kWh", subLabel: "Grid Usage", color: "blue" },
    { id: "total-bess-activity", label: "TOTAL BESS ACTIVITY", value: "1,692 kWh", subLabel: "+1,200 kWh | -1,692 kWh", color: "blue-purple" },
    { id: "total-savings", label: "TOTAL SAVINGS", value: "৳ 12,450", subLabel: "Today's Savings", color: "green" },
    { id: "efficiency-ratio", label: "EFFICIENCY RATIO", value: "82% Efficient", subLabel: "Load / Production", color: "blue" },
    { id: "total-load-cons", label: "TOTAL LOAD CONS", value: "2,426 kW", subLabel: "Total Load", color: "blue-purple" },
    { id: "inverter-status", label: "INVERTER STATUS", value: "18 / 20 Online", subLabel: "Neutral / Critical", color: "green" }
  ],
  inverters: Array.from({ length: 14 }, (_, i) => ({
    id: `Inverter ${String(i + 1).padStart(2, "0")}`,
    status: [2, 6, 10].includes(i) ? "Warning" : "Active",
    solar: { value: "1,847 kWh", label: "Solar Generation" },
    grid: { value: "876 kWh", label: "Grid Usage" },
    battery: { value: "423 kWh", label: "Battery Activity" },
    gridExport: { value: "423 kWh", label: "Grid Export" }
  }))
};

// Manually tweak some inverter rows to match screenshot
mockInverterData.inverters[4].solar.value = "1,200 kWh";
mockInverterData.inverters[4].grid.value = "650 kWh";
mockInverterData.inverters[4].battery.value = "550 kWh";
mockInverterData.inverters[4].gridExport.value = "200 kWh";

mockInverterData.inverters[5].solar.value = "2,100 kWh";
mockInverterData.inverters[5].grid.value = "1,000 kWh";
mockInverterData.inverters[5].battery.value = "800 kWh";
mockInverterData.inverters[5].gridExport.value = "600 kWh";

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
    { key: "coal", label: "STD Coal Savings", value: 25, unit: "kg", delta: 30.4, progress: 58 },
    { key: "co2", label: "Reduction CO\u2082 Emis", value: 30, unit: "kg", delta: 12.4, progress: 78 },
    { key: "so2", label: "Reducing SO\u2082 Emis", value: 50, unit: "kg", delta: 14.7, progress: 51 },
    { key: "nox", label: "NO\u2082 Reduction", value: 50, unit: "kg", delta: 17.0, progress: 78 },
    { key: "carbon", label: "Carbon Powder Redu", value: 50, unit: "kg", delta: 19.99, progress: 78 },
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
    sources: {
      pv: { kw: 16.3, status: "online", direction: "forward" },
      bess: { kw: 16.3, status: "online", direction: "forward" },
      grid: { kw: 16.3, status: "online", direction: "forward" },
      generator: { kw: 16.3, status: "online", direction: "forward" },
    },
    loads: [
      { id: "load-top", kw: 606.7, status: "online" },
      { id: "load-bottom", kw: 606.7, status: "online" },
    ],
    eldc: { status: "online" },
  },
  fleet: {
    vsYesterdayPct: 4.2,
    series: [
      { period: "TODAY", grid: 42, dgSet: 11, pv: 47 },
      { period: "MONTHLY", grid: 11, dgSet: 3, pv: 60 },
      { period: "TOTAL", grid: 45, dgSet: 12, pv: 34 },
    ],
  },
  residence: {
    site: {
      name: "XYZ Limited\nIndustrial Complex,\nSector 62",
      cod: "01/01/2026",
      mapImage: "/assets/monitoring/site/site-map.png",
    },
    billing: {
      monthlyBill: 15000,
      solarSavings: 2000,
    },
    kpis: [
      { id: "solar-gen", label: "SOLAR GEN", value: "200 kWh", subLabel: "Goal: 300 kWh", delta: 5.1 },
      { id: "bess-soc", label: "BESS SOC", value: "78 %", subLabel: "Health: 98%", delta: 5.1 },
      { id: "estd-bess-backup", label: "ESTD BESS BACKUP", value: "2 hr", subLabel: "Load: 5.5 kW", delta: 5.1 },
      { id: "dg-generation", label: "DG GENERATION", value: "2 kWh", subLabel: "Today: 15 kWh", delta: 5.1 },
      { id: "solar-perf-ratio", label: "SOLAR PERF RATIO", value: "85%", subLabel: "Ideal: >90%", delta: 5.1 },
      { id: "bess-chrg-rate", label: "BESS CHRG / DC RATE", value: "12 kWh", subLabel: "Input: 8 kW", delta: 5.1 },
      { id: "total-apt-cons", label: "TOTAL APT CONS", value: "1250 kWh", subLabel: "Limit: 1500 kWh", delta: 5.1 },
      { id: "common-area-cons", label: "COMMON AREA CONS", value: "450 kWh", subLabel: "Limit: 600 kWh", delta: 5.1 },
    ],
    powerFlow: {
      inverterFilter: "All Inverter",
      kpis: [
        { key: "solar", label: "Today's Solar", value: "1,847 kWh" },
        { key: "bess", label: "BESS Discharge", value: "423 kWh" },
      ],
      sources: {
        pv: { kw: 16.3, status: "online", direction: "forward" },
        bess: { kw: 16.3, status: "online", direction: "forward" },
        grid: { kw: 16.3, status: "online", direction: "forward" },
        generator: { kw: 16.3, status: "online", direction: "forward" },
      },
      loads: [
        { id: "load-apt", label: "Loads", value: "606.7 kW", status: "online" },
        { id: "load-common", label: "Loads", value: "606.7 kW", status: "online" },
      ],
      eldc: { status: "online" },
    },
    airQuality: [
      { key: "pm1", label: "PM-1.0", unit: "ug/m3", value: 500, threshold: "< 300" },
      { key: "humidity", label: "HUMIDITY", unit: "°C | °F", value: 50, sub: "Wind: 11 km/h" },
    ],
    emissions: [
      { key: "coal", label: "STD Coal Savings", value: 25, unit: "kg", delta: 30.4, progress: 58 },
      { key: "co2", label: "Reduction CO₂ Emis", value: 30, unit: "kg", delta: 12.4, progress: 78 },
      { key: "so2", label: "Reducing SO₂ Emis", value: 50, unit: "kg", delta: 14.7, progress: 51 },
      { key: "nox", label: "NO₂ Reduction", value: 50, unit: "kg", delta: 17.0, progress: 78 },
    ],
    fleet: {
      vsYesterdayPct: 4.2,
      series: [
        { period: "TODAY",      grid: 33, dgSet: 81, pv: 51 },
        { period: "MONTHLY",    grid: 47, dgSet: 88, pv: 52 },
        { period: "CUMULATIVE", grid: 44, dgSet: 23, pv: 89 },
      ],
    },
  },
  apartment: {
    site: {
      name: "XYZ Limited\nIndustrial Complex,\nSector 62",
      cod: "01/01/2026",
      mapImage: "/assets/monitoring/site/site-map.png",
    },
    billing: {
      monthlyBill: 15000,
      solarSavings: 2000,
    },
    kpis: [
      { id: "solar-gen", label: "SOLAR GEN", value: "200 kWh", subLabel: "Goal: 300 kWh", delta: 5.1 },
      { id: "bess-soc", label: "BESS SOC", value: "78 %", subLabel: "Health: 98%", delta: 5.1 },
      { id: "estd-bess-backup", label: "ESTD BESS BACKUP", value: "2 hr", subLabel: "Load: 5.5 kW", delta: 5.1 },
      { id: "dg-generation", label: "DG GENERATION", value: "2 kWh", subLabel: "Today: 15 kWh", delta: 5.1 },
      { id: "solar-perf-ratio", label: "SOLAR PERF RATIO", value: "85%", subLabel: "Ideal: >90%", delta: 5.1 },
      { id: "bess-chrg-rate", label: "BESS CHRG / DC RATE", value: "12 kWh", subLabel: "Input: 8 kW", delta: 5.1 },
      { id: "total-apt-cons", label: "TOTAL APT CONS", value: "1250 kWh", subLabel: "Limit: 1500 kWh", delta: 5.1 },
      { id: "common-area-cons", label: "COMMON AREA CONS", value: "450 kWh", subLabel: "Limit: 600 kWh", delta: 5.1 },
    ],
    powerFlow: {
      inverterFilter: "All Inverter",
      kpis: [
        { key: "solar", label: "Today's Solar", value: "1,847 kWh" },
        { key: "bess", label: "BESS Discharge", value: "423 kWh" },
      ],
      sources: {
        pv: { kw: 16.3, status: "online", direction: "forward" },
        bess: { kw: 16.3, status: "online", direction: "forward" },
        grid: { kw: 16.3, status: "online", direction: "forward" },
        generator: { kw: 16.3, status: "online", direction: "forward" },
      },
      loads: [
        { id: "load-apt", label: "Loads", value: "606.7 kW", status: "online" },
        { id: "load-common", label: "Loads", value: "606.7 kW", status: "online" },
      ],
      eldc: { status: "online" },
    },
    airQuality: [
      { key: "pm1", label: "PM-1.0", unit: "ug/m3", value: 500, threshold: "< 300" },
      { key: "humidity", label: "HUMIDITY", unit: "°C | °F", value: 50, sub: "Wind: 11 km/h" },
    ],
    emissions: [
      { key: "coal", label: "STD Coal Savings", value: 25, unit: "kg", delta: 30.4, progress: 58 },
      { key: "co2", label: "Reduction CO₂ Emis", value: 30, unit: "kg", delta: 12.4, progress: 78 },
      { key: "so2", label: "Reducing SO₂ Emis", value: 50, unit: "kg", delta: 14.7, progress: 51 },
      { key: "nox", label: "NO₂ Reduction", value: 50, unit: "kg", delta: 17.0, progress: 78 },
    ],
    fleet: {
      vsYesterdayPct: 4.2,
      series: [
        { period: "TODAY",      grid: 33, dgSet: 81, pv: 51 },
        { period: "MONTHLY",    grid: 47, dgSet: 88, pv: 52 },
        { period: "CUMULATIVE", grid: 44, dgSet: 23, pv: 89 },
      ],
    },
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
        defaultOpen: true,
        children: [
          { key: "apartment", label: "Apartment", icon: "residence" },
        ],
      },
      {
        key: "inverter",
        label: "All Inverter",
        icon: "inverter",
        expandable: false,
      },
    ],
    secondary: [
      { key: "alerts", label: "Alerts", icon: "alerts", badge: "2 ACTIVE" },
      { key: "support", label: "Support", icon: "support" },
    ],
  },
};
