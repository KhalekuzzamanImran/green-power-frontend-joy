import { useState, useEffect, useCallback, useRef } from "react";
import { useAuth } from "../../auth/context/AuthContext";
import { useWebSocket } from "../../../shared/hooks/useWebSocket";
import { WS_TELEMETRY_URL } from "../../../shared/lib/config";

const OFFLINE_TIMEOUT_MS = 120_000; // 2 minutes
const STALE_CHECK_INTERVAL_MS = 10_000; // check every 10 s

/**
 * Hook to manage live PV telemetry from WebSocket.
 * Sums 3-phase power and handles offline timeout.
 */
export function usePvTelemetry() {
  const { session, refreshAccessToken } = useAuth();
  const [pvKw, setPvKw] = useState(0);
  const [pvStatus, setPvStatus] = useState("online");
  const lastDataTimeRef = useRef(Date.now());

  // Keep a ref to session so getToken's identity never changes
  const sessionRef = useRef(session);
  useEffect(() => { sessionRef.current = session; }, [session]);

  // Stable callback — identity never changes
  const getToken = useCallback(async () => {
    try {
      const token = await refreshAccessToken();
      return token;
    } catch {
      // Fallback to existing token if refresh fails
      return sessionRef.current?.tokens?.access;
    }
    // refreshAccessToken itself is stable (wrapped in useCallback in AuthContext)
  }, [refreshAccessToken]);

  // Stable callback — identity never changes
  const handleMessage = useCallback((data) => {
    const power = data?.raw_data?.power;
    if (power) {
      const totalKw =
        (power.phase_a || 0) + (power.phase_b || 0) + (power.phase_c || 0);
      setPvKw(totalKw);
      setPvStatus("online");
      lastDataTimeRef.current = Date.now();
    }
  }, []);

  const { isConnected, isAuthenticated } = useWebSocket({
    url: WS_TELEMETRY_URL,
    getToken,
    onMessage: handleMessage,
    enabled: !!session?.tokens?.access,
  });

  // Periodically check if data has gone stale → mark PV offline
  useEffect(() => {
    const interval = setInterval(() => {
      if (Date.now() - lastDataTimeRef.current > OFFLINE_TIMEOUT_MS) {
        setPvStatus("offline");
        setPvKw(0);
      }
    }, STALE_CHECK_INTERVAL_MS);

    return () => clearInterval(interval);
  }, []);

  return { pvKw, pvStatus, isConnected, isAuthenticated };
}
