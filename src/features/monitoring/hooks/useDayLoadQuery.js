import { useQueries } from "@tanstack/react-query";
import { useMemo } from "react";

import { useAuth } from "../../auth/context/AuthContext";
import { useDevices } from "../../devices/context/DevicesContext";

/**
 * Returns today's date as YYYY-MM-DD in the local timezone.
 */
function getTodayDate() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

/**
 * Map device_type to the chart series key used by DayLoadCurveChart.
 * Falls back to lowercase device_type if no explicit mapping exists.
 */
const DEVICE_TYPE_TO_SERIES = {
  Solar: "solar",
  Grid: "grid",
  BESS: "bess",
  DG: "dgSet",
};

function formatHour12(utcDate) {
  const h = utcDate.getUTCHours();
  const m = utcDate.getUTCMinutes();
  const hh12 = h % 12 === 0 ? 12 : h % 12;
  const suffix = h < 12 ? "AM" : "PM";
  return `${String(hh12).padStart(2, "0")}:${String(m).padStart(2, "0")} ${suffix}`;
}

/**
 * Fetches day-load generation data for ALL devices in parallel, then
 * merges each device's time-series points into a single chart dataset.
 *
 * GET /api/v1/client/devices/:deviceId/generation/day/
 *   ?date=YYYY-MM-DD&timezone=UTC
 *
 * Each device's points are mapped to its chart series key (solar, grid,
 * bess, dgSet) based on device_type.
 *
 * Returns:
 *   - chartData  — merged array of { time, solar, grid, bess, dgSet }
 *   - summaries  — { [seriesKey]: { generated, current_power_kw, peak_power_kw } }
 *   - isLoading / error / refetch
 */
export function useDayLoadQuery() {
  const { authenticatedRequest, isAuthenticated } = useAuth();
  const { devices, isLoading: devicesLoading } = useDevices();

  const date = getTodayDate();

  // Build a query per device
  const queries = useQueries({
    queries: devices.map((device) => ({
      queryKey: ["generation-day", device.id, date],
      queryFn: () => {
        const params = new URLSearchParams({
          date,
          timezone: "UTC",
        });
        return authenticatedRequest(
          `/api/v1/client/devices/${device.id}/generation/day/?${params}`,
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
  const { chartData, summaries } = useMemo(() => {
    if (isLoading || !devices.length) {
      return { chartData: [], summaries: {} };
    }

    // Collect all unique time-stamps across all devices
    const timeMap = new Map(); // timeISO → { time (label), solar, grid, bess, dgSet }
    const sums = {};

    devices.forEach((device, idx) => {
      const result = queries[idx]?.data;
      // Some devices return null entirely — skip them
      if (!result || !result.points) return;

      const seriesKey =
        DEVICE_TYPE_TO_SERIES[device.device_type] ??
        device.device_type.toLowerCase();

      // Store summary per series key
      if (result.summary) {
        // If multiple devices share a series key, accumulate
        if (!sums[seriesKey]) {
          sums[seriesKey] = {
            generated: 0,
            current_power_kw: 0,
            peak_power_kw: 0,
          };
        }
        sums[seriesKey].generated += result.summary.generated ?? 0;
        sums[seriesKey].current_power_kw +=
          result.summary.current_power_kw ?? 0;
        sums[seriesKey].peak_power_kw = Math.max(
          sums[seriesKey].peak_power_kw,
          result.summary.peak_power_kw ?? 0,
        );
      }

      // Map points into the shared time-series
      for (const pt of result.points) {
        const d = new Date(pt.time);
        // Round to nearest hour for alignment
        const roundedDate = new Date(d);
        roundedDate.setUTCMinutes(0, 0, 0);
        const key = roundedDate.toISOString();

        if (!timeMap.has(key)) {
          timeMap.set(key, {
            timeISO: key,
            time: formatHour12(roundedDate),
            hour: roundedDate.getUTCHours(),
            solar: 0,
            bess: 0,
            grid: 0,
            dgSet: 0,
          });
        }
        const entry = timeMap.get(key);
        // Use the latest (max) value for the rounded hour
        entry[seriesKey] = Math.max(entry[seriesKey] ?? 0, pt.value);
      }
    });

    // Sort by hour and return
    const sorted = Array.from(timeMap.values()).sort(
      (a, b) => a.hour - b.hour,
    );

    return { chartData: sorted, summaries: sums };
  }, [devices, queries, isLoading]);

  const refetch = () => queries.forEach((q) => q.refetch());

  return {
    chartData,
    summaries,
    isLoading,
    error,
    refetch,
  };
}
