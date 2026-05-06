import { useQuery } from "@tanstack/react-query";
import { useMemo } from "react";

import { useAuth } from "../../auth/context/AuthContext";
import { useDevices } from "../../devices/context/DevicesContext";

/**
 * Returns the start of the current month as a UTC ISO string.
 * e.g. "2026-05-01T00:00:00.000Z"
 */
function getMonthStartUTC() {
  const now = new Date();
  return new Date(
    Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1, 0, 0, 0, 0),
  ).toISOString();
}

/**
 * Returns the current moment as a UTC ISO string.
 */
function getNowUTC() {
  return new Date().toISOString();
}

const METRIC_KEYS = "POWER_PHASE_A,POWER_PHASE_B,POWER_PHASE_C";
const BUCKET = "1d";
const LIMIT = 3000;

/**
 * Fetches the solar generation chart data for the current month
 * with a 1d (daily) bucket.
 *
 * Provides:
 *   - chartData   — array of { time: "DD", value: number }
 *   - raw         — the full API response
 *   - isLoading / error / refetch
 */
export function useSolarMonthlyQuery() {
  const { authenticatedRequest, isAuthenticated } = useAuth();
  const { getDevicesByType, isLoading: devicesLoading } = useDevices();

  const solarInverter = getDevicesByType("Photovoltaic")[0];
  const deviceId = solarInverter?.id;

  const queryResult = useQuery({
    queryKey: ["solar-monthly-chart", deviceId, getMonthStartUTC()],
    queryFn: () => {
      const params = new URLSearchParams({
        metric_keys: METRIC_KEYS,
        bucket: BUCKET,
        start: getMonthStartUTC(),
        end: getNowUTC(),
        limit: String(LIMIT),
      });
      return authenticatedRequest(
        `/api/v1/client/devices/${deviceId}/chart-data/?${params}`,
      );
    },
    enabled: isAuthenticated && !!deviceId,
    staleTime: 5 * 60_000, // 5 min
  });

  const chartData = useMemo(() => {
    const series = queryResult.data?.series;
    if (!Array.isArray(series) || series.length === 0) return [];

    const timeMap = new Map();

    for (const s of series) {
      if (!Array.isArray(s.points)) continue;
      for (const pt of s.points) {
        const iso = pt.time;
        if (!timeMap.has(iso)) {
          const d = new Date(iso);
          // Label is the day of month (e.g., "01", "02")
          const day = String(d.getUTCDate()).padStart(2, "0");
          timeMap.set(iso, { iso, time: day, value: 0 });
        }
        timeMap.get(iso).value += pt.value ?? 0;
      }
    }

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
