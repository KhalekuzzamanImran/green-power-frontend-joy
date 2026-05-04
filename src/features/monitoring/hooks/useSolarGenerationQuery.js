import { useQuery } from "@tanstack/react-query";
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
 * Fetches the solar-generation day curve from the API for the
 * "Solar Inverter" device.
 *
 * GET /api/v1/client/devices/:deviceId/solar-generation/day/
 *   ?date=YYYY-MM-DD&timezone=UTC&bucket=5m&source=auto
 *
 * Provides:
 *   - chartData   — array of { time, value } (time formatted as "HH:MM")
 *   - summary     — { generated_today, current_power_kw, peak_power_kw, last_sample_time }
 *   - raw         — the full API response
 *   - isLoading / error / refetch
 */
export function useSolarGenerationQuery() {
  const { authenticatedRequest, isAuthenticated } = useAuth();
  const { getDeviceByName, isLoading: devicesLoading } = useDevices();

  const solarInverter = getDeviceByName("Solar Inverter");
  const deviceId = solarInverter?.id;

  const queryResult = useQuery({
    queryKey: ["solar-generation-day", deviceId, getTodayDate()],
    queryFn: () => {
      const date = getTodayDate();
      const params = new URLSearchParams({
        date,
        timezone: "UTC",
        bucket: "5m",
        source: "auto",
      });
      return authenticatedRequest(
        `/api/v1/client/devices/${deviceId}/solar-generation/day/?${params}`,
      );
    },
    enabled: isAuthenticated && !!deviceId,
    staleTime: 60_000, // refresh every 1 min
    refetchInterval: 60_000, // auto-refetch every 1 min for live data
  });

  // Transform the API points[] into chart-friendly shape
  const chartData = useMemo(() => {
    const points = queryResult.data?.points;
    if (!points?.length) return [];

    return points.map((p) => {
      const d = new Date(p.time);
      const hh = String(d.getUTCHours()).padStart(2, "0");
      const mm = String(d.getUTCMinutes()).padStart(2, "0");
      return {
        time: `${hh}:${mm}`,
        value: p.value,
      };
    });
  }, [queryResult.data]);

  const summary = queryResult.data?.summary ?? null;

  return {
    chartData,
    summary,
    raw: queryResult.data ?? null,
    isLoading: devicesLoading || queryResult.isLoading,
    error: queryResult.error,
    refetch: queryResult.refetch,
  };
}
