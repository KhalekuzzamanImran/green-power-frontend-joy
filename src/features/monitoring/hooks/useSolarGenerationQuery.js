import { useQuery } from "@tanstack/react-query";
import { useMemo } from "react";

import { useAuth } from "../../auth/context/AuthContext";
import { useDevices } from "../../devices/context/DevicesContext";

/**
 * Returns today's midnight (00:00:00) as a UTC ISO string.
 * e.g. "2026-05-06T00:00:00.000Z"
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
 * Returns the current UTC hour — used as part of the query key so the
 * query refetches automatically when the hour rolls over.
 */
function getCurrentUTCHour() {
  return new Date().getUTCHours();
}

const METRIC_KEYS = "POWER_PHASE_A,POWER_PHASE_B,POWER_PHASE_C";
const BUCKET = "1h";
const LIMIT = 3000;

/**
 * Fetches the solar generation chart data from the API for the
 * "Photovoltaic" device.
 *
 * GET /api/v1/client/devices/:deviceId/chart-data/
 *   ?metric_keys=POWER_PHASE_A,POWER_PHASE_B,POWER_PHASE_C
 *   &bucket=1h
 *   &start=<today 00:00 UTC>
 *   &end=<now UTC>
 *   &limit=300
 *
 * The API returns an array of time-bucket objects, each containing the
 * three phase power values. We sum all phases to produce total solar
 * power (kW) per hour.
 *
 * Provides:
 *   - chartData   — array of { time: "HH:MM", value: number }
 *   - raw         — the full API response
 *   - isLoading / error / refetch
 */
export function useSolarGenerationQuery() {
  const { authenticatedRequest, isAuthenticated } = useAuth();
  const { getDevicesByType, isLoading: devicesLoading } = useDevices();

  // Resolve Photovoltaic device via device_type
  const solarInverter = getDevicesByType("Photovoltaic")[0];
  const deviceId = solarInverter?.id;

  const queryResult = useQuery({
    queryKey: [
      "solar-chart-data",
      deviceId,
      // Re-run the query each hour so start/end stay accurate
      getCurrentUTCHour(),
    ],
    queryFn: () => {
      const params = new URLSearchParams({
        metric_keys: METRIC_KEYS,
        bucket: BUCKET,
        start: getTodayStartUTC(),
        end: getNowUTC(),
        limit: String(LIMIT),
      });
      return authenticatedRequest(
        `/api/v1/client/devices/${deviceId}/chart-data/?${params}`,
      );
    },
    enabled: isAuthenticated && !!deviceId,
    staleTime: 60_000,       // consider fresh for 1 min
    refetchInterval: 60_000, // auto-refetch every 1 min for live data
  });

  // Transform the response into chart-friendly shape.
  //
  // Response shape:
  // {
  //   series: [
  //     { metric_key: "POWER_PHASE_A", points: [{ time, value }, ...] },
  //     { metric_key: "POWER_PHASE_B", points: [...] },
  //     { metric_key: "POWER_PHASE_C", points: [...] },
  //   ]
  // }
  //
  // For each hourly bucket, sum all three phase values → total solar kW.
  const chartData = useMemo(() => {
    const series = queryResult.data?.series;
    if (!Array.isArray(series) || series.length === 0) return [];

    // Accumulate per-time totals across all phases
    // timeMap: ISO string → { time (label), total }
    const timeMap = new Map();

    for (const s of series) {
      if (!Array.isArray(s.points)) continue;

      for (const pt of s.points) {
        const iso = pt.time;
        if (!timeMap.has(iso)) {
          const d = new Date(iso);
          const hh = String(d.getUTCHours()).padStart(2, "0");
          const mm = String(d.getUTCMinutes()).padStart(2, "0");
          timeMap.set(iso, { iso, time: `${hh}:${mm}`, value: 0 });
        }
        timeMap.get(iso).value += pt.value ?? 0;
      }
    }

    // Sort chronologically and return
    return Array.from(timeMap.values())
      .sort((a, b) => a.iso.localeCompare(b.iso))
      .map(({ time, value }) => ({ time, value: +value.toFixed(3) }));
  }, [queryResult.data]);

  return {
    chartData,
    raw: queryResult.data ?? null,
    isLoading: devicesLoading || queryResult.isLoading,
    error: queryResult.error,
    refetch: queryResult.refetch,
  };
}
