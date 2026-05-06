import { createContext, useCallback, useContext, useMemo } from "react";

import { useDevicesQuery } from "../hooks/useDevicesQuery";

const DevicesContext = createContext(null);

/**
 * Provides the device list to the entire dashboard tree.
 *
 * Place this inside <AuthProvider> (needs auth) and inside
 * <QueryClientProvider> (needs React Query).
 *
 * All child components can call useDevices() to access:
 *   - devices          — full array of device objects
 *   - isLoading        — true while the initial fetch is in-flight
 *   - error            — error object if the fetch failed
 *   - getDeviceById    — helper: (id) => device | undefined
 *   - getDevicesByType — helper: (type) => device[]   e.g. "Photovoltaic", "Grid", "BESS", "DG"
 *   - getDeviceByName  — helper: (name) => device | undefined
 *   - getDeviceByCode  — helper: (code) => device | undefined  e.g. "DEVICE_CODE_001"
 *   - refetch          — manually re-fetch devices
 */
export function DevicesProvider({ children }) {
  const { data, isLoading, error, refetch } = useDevicesQuery();

  const devices = useMemo(() => data?.results ?? [], [data]);

  const getDeviceById = useCallback(
    (id) => devices.find((d) => d.id === id),
    [devices],
  );

  const getDevicesByType = useCallback(
    (type) => devices.filter((d) => d.device_type === type),
    [devices],
  );

  const getDeviceByName = useCallback(
    (name) => devices.find((d) => d.name === name),
    [devices],
  );

  const getDeviceByCode = useCallback(
    (code) => devices.find((d) => d.code === code),
    [devices],
  );

  const value = useMemo(
    () => ({
      devices,
      isLoading,
      error,
      refetch,
      getDeviceById,
      getDevicesByType,
      getDeviceByName,
      getDeviceByCode,
    }),
    [devices, isLoading, error, refetch, getDeviceById, getDevicesByType, getDeviceByName, getDeviceByCode],
  );

  return (
    <DevicesContext.Provider value={value}>{children}</DevicesContext.Provider>
  );
}

/**
 * Access the device list and helpers from any component inside
 * <DevicesProvider>.
 */
export function useDevices() {
  const ctx = useContext(DevicesContext);
  if (!ctx) {
    throw new Error("useDevices must be used inside DevicesProvider.");
  }
  return ctx;
}
