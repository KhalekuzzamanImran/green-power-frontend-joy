import { useQuery } from "@tanstack/react-query";
import { useMemo } from "react";

import { useAuth } from "../../auth/context/AuthContext";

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
 * Fetches fleet generation data from the API.
 *
 * GET /api/v1/client/fleet-generation/?date=YYYY-MM-DD&timezone=UTC
 *
 * Provides:
 *   - series           — [{ period, pv, grid, dgSet }] for the stacked bar chart
 *   - vsYesterdayPct   — daily vs yesterday percentage change
 *   - raw              — the full API response
 *   - isLoading / error / refetch
 */
export function useFleetGenerationQuery() {
  const { authenticatedRequest, isAuthenticated } = useAuth();

  const queryResult = useQuery({
    queryKey: ["fleet-generation", getTodayDate()],
    queryFn: () => {
      const params = new URLSearchParams({
        date: getTodayDate(),
        timezone: "UTC",
      });
      return authenticatedRequest(
        `/api/v1/client/fleet-generation/?${params}`,
      );
    },
    enabled: isAuthenticated,
    staleTime: 60_000,
    refetchInterval: 60_000,
  });

  // Transform API periods into the chart's series shape
  const series = useMemo(() => {
    const periods = queryResult.data?.periods;
    if (!periods) return [];

    const map = [
      { apiKey: "daily", label: "TODAY" },
      { apiKey: "monthly", label: "MONTHLY" },
      { apiKey: "cumulative", label: "TOTAL" },
    ];

    return map
      .filter((m) => periods[m.apiKey])
      .map((m) => {
        const p = periods[m.apiKey];
        return {
          period: m.label,
          pv: p.pv ?? 0,
          grid: p.grid ?? 0,
          dgSet: p.dg ?? 0, // API uses "dg", chart uses "dgSet"
        };
      });
  }, [queryResult.data]);

  const vsYesterdayPct =
    queryResult.data?.comparison?.daily_vs_yesterday_pct ?? 0;

  return {
    series,
    vsYesterdayPct,
    raw: queryResult.data ?? null,
    isLoading: queryResult.isLoading,
    error: queryResult.error,
    refetch: queryResult.refetch,
  };
}
