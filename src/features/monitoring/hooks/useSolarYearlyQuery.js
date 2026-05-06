import { useQuery } from "@tanstack/react-query";
import { useMemo } from "react";

import { useAuth } from "../../auth/context/AuthContext";
import { useDevices } from "../../devices/context/DevicesContext";

/**
 * Returns the start of the current year as a UTC ISO string.
 * e.g. "2026-01-01T00:00:00.000Z"
 */
function getYearStartUTC() {
  const now = new Date();
  return new Date(
    Date.UTC(now.getUTCFullYear(), 0, 1, 0, 0, 0, 0),
  ).toISOString();
}

/**
 * Returns the current moment as a UTC ISO string.
 */
function getNowUTC() {
  return new Date().toISOString();
}

const METRIC_KEYS = "POWER_PHASE_A,POWER_PHASE_B,POWER_PHASE_C";
const BUCKET = "1month";
const LIMIT = 3000;

const MONTH_NAMES = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];

/**
 * Fetches the solar generation chart data for the current year
 * with a 1month bucket.
 *
 * Provides:
 *   - chartData   — array of { time: "MMM", value: number }
 *   - raw         — the full API response
 *   - isLoading / error / refetch
 */
export function useSolarYearlyQuery() {
  const { authenticatedRequest, isAuthenticated } = useAuth();
  const { getDevicesByType, isLoading: devicesLoading } = useDevices();

  const solarInverter = getDevicesByType("Photovoltaic")[0];
  const deviceId = solarInverter?.id;

  const queryResult = useQuery({
    queryKey: ["solar-yearly-chart", deviceId, getYearStartUTC()],
    queryFn: () => {
      const params = new URLSearchParams({
        metric_keys: METRIC_KEYS,
        bucket: BUCKET,
        start: getYearStartUTC(),
        end: getNowUTC(),
        limit: String(LIMIT),
      });
      return authenticatedRequest(
        `/api/v1/client/devices/${deviceId}/chart-data/?${params}`,
      );
    },
    enabled: isAuthenticated && !!deviceId,
    staleTime: 60 * 60_000, // 1 hour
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
          // Label is the month name (e.g., "JAN", "FEB")
          const month = MONTH_NAMES[d.getUTCMonth()];
          timeMap.set(iso, { iso, time: month, value: 0 });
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
