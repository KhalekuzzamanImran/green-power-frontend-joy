import { useQueries } from "@tanstack/react-query";
import { useMemo } from "react";

import { useAuth } from "../../auth/context/AuthContext";
import { useDevices } from "../../devices/context/DevicesContext";

/**
 * Returns today's midnight (00:00:00) as a UTC ISO string.
 */
function getTodayStartUTC() {
  const now = new Date();
  return new Date(
    Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate(), 0, 0, 0, 0),
  ).toISOString();
}

/**
 * Returns the current moment as a UTC ISO string.
 */
function getNowUTC() {
  return new Date().toISOString();
}

/**
 * Returns the current UTC hour — used as part of the query key so queries
 * refresh automatically when the hour rolls over.
 */
function getCurrentUTCHour() {
  return new Date().getUTCHours();
}

/**
 * Maps device_type (as returned by the API) to the chart series key
 * used by DayLoadCurveChart.
 *
 * API device_type values:
 *   "Photovoltaic" → solar inverter
 *   "Grid"         → grid / energy meter
 *   "BESS"         → battery energy storage
 *   "DG"           → diesel generator
 */
const DEVICE_TYPE_TO_SERIES = {
  Photovoltaic: "solar",
  Grid: "grid",
  BESS: "bess",
  DG: "dgSet",
};

const METRIC_KEYS = "POWER_PHASE_A,POWER_PHASE_B,POWER_PHASE_C";
const BUCKET = "1h";
const LIMIT = 300;

function formatHour12(utcDate) {
  const h = utcDate.getUTCHours();
  const m = utcDate.getUTCMinutes();
  const hh12 = h % 12 === 0 ? 12 : h % 12;
  const suffix = h < 12 ? "AM" : "PM";
  return `${String(hh12).padStart(2, "0")}:${String(m).padStart(2, "0")} ${suffix}`;
}

/**
 * Sums POWER_PHASE_A + B + C per time bucket from a device's chart-data
 * API response.
 *
 * Response shape:
 * {
 *   series: [
 *     { metric_key: "POWER_PHASE_A", points: [{ time, value }, ...] },
 *     { metric_key: "POWER_PHASE_B", points: [...] },
 *     { metric_key: "POWER_PHASE_C", points: [...] },
 *   ]
 * }
 *
 * Returns: Map<isoString, totalKw>
 */
function sumPhasesFromSeries(series) {
  const totals = new Map(); // ISO → total kW

  for (const s of series) {
    if (!Array.isArray(s.points)) continue;
    for (const pt of s.points) {
      totals.set(pt.time, (totals.get(pt.time) ?? 0) + (pt.value ?? 0));
    }
  }

  return totals;
}

/**
 * Fetches day-load chart data for ALL devices in parallel using the
 * chart-data API, then merges each device's 3-phase power into a single
 * unified time-series dataset for the Integrated Day Load Curve chart.
 *
 * GET /api/v1/client/devices/:deviceId/chart-data/
 *   ?metric_keys=POWER_PHASE_A,POWER_PHASE_B,POWER_PHASE_C
 *   &bucket=1h
 *   &start=<today 00:00 UTC>
 *   &end=<now UTC>
 *   &limit=300
 *
 * For each device:
 *   - All three phase values for each hourly bucket are summed → total kW
 *   - Mapped to its chart series key (solar, grid, bess, dgSet) by device_type
 *
 * Returns:
 *   - chartData  — merged array of { time, solar, grid, bess, dgSet }
 *   - isLoading / error / refetch
 */
export function useDayLoadQuery() {
  const { authenticatedRequest, isAuthenticated } = useAuth();
  const { devices, isLoading: devicesLoading } = useDevices();

  const currentHour = getCurrentUTCHour();

  // One query per device — all run in parallel
  const queries = useQueries({
    queries: devices.map((device) => ({
      queryKey: ["chart-data-day", device.id, currentHour],
      queryFn: () => {
        const params = new URLSearchParams({
          metric_keys: METRIC_KEYS,
          bucket: BUCKET,
          start: getTodayStartUTC(),
          end: getNowUTC(),
          limit: String(LIMIT),
        });
        return authenticatedRequest(
          `/api/v1/client/devices/${device.id}/chart-data/?${params}`,
        );
      },
      enabled: isAuthenticated && devices.length > 0,
      staleTime: 60_000,
      refetchInterval: 60_000,
    })),
  });

  const isLoading = devicesLoading || queries.some((q) => q.isLoading);
  const allFailed = queries.length > 0 && queries.every((q) => q.isError);
  const error = allFailed ? queries.find((q) => q.error)?.error : null;

  // Merge all device responses into a unified time-series
  const chartData = useMemo(() => {
    if (devicesLoading || !devices.length) return [];

    // timeMap: ISO string → { time (12h label), hour, solar, grid, bess, dgSet }
    const timeMap = new Map();

    devices.forEach((device, idx) => {
      const result = queries[idx]?.data;
      // Skip devices that returned nothing or errored
      if (!result?.series || !Array.isArray(result.series)) return;

      const seriesKey =
        DEVICE_TYPE_TO_SERIES[device.device_type] ??
        device.device_type?.toLowerCase();

      if (!seriesKey) return;

      // Sum the three phases per hourly bucket
      const phaseTotals = sumPhasesFromSeries(result.series);

      for (const [iso, totalKw] of phaseTotals) {
        if (!timeMap.has(iso)) {
          const d = new Date(iso);
          timeMap.set(iso, {
            timeISO: iso,
            time: formatHour12(d),
            hour: d.getUTCHours(),
            solar: 0,
            grid: 0,
            bess: 0,
            dgSet: 0,
          });
        }
        // If multiple devices share a series key, accumulate
        const entry = timeMap.get(iso);
        entry[seriesKey] = +(( entry[seriesKey] + totalKw)).toFixed(3);
      }
    });

    // Sort chronologically by hour
    return Array.from(timeMap.values()).sort((a, b) => a.hour - b.hour);
  }, [devices, queries, devicesLoading]);

  const refetch = () => queries.forEach((q) => q.refetch());

  return {
    chartData,
    isLoading,
    error,
    refetch,
  };
}
