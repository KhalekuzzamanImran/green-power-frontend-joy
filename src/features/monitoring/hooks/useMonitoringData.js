import { useCallback, useMemo } from "react";

import { mockMonitoring } from "../data/mockData";

const noop = () => Promise.resolve();

export function useMonitoringData() {
  const refetch = useCallback(noop, []);

  return useMemo(
    () => ({
      data: mockMonitoring,
      loading: false,
      error: null,
      refetch,
    }),
    [refetch],
  );
}
