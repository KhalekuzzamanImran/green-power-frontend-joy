import { useEffect, useRef, useState, useCallback } from "react";

/**
 * Reusable WebSocket hook with authentication, auto-reconnect, and token refresh.
 *
 * All callbacks (getToken, onMessage) are stored in refs so that the connection
 * lifecycle only depends on `url` and `enabled` — not on callback identity.
 * This prevents the infinite reconnect loop that occurs when a callback changes
 * on every render (e.g. because it closes over mutable state like `session`).
 *
 * @param {Object}   options
 * @param {string}   options.url       - WebSocket URL
 * @param {Function} options.getToken  - Async fn that returns a fresh access token
 * @param {Function} options.onMessage - Callback for data messages (fires after auth_ok)
 * @param {boolean}  options.enabled   - Whether the connection should be active
 */
export function useWebSocket({ url, getToken, onMessage, enabled = true }) {
  const [isConnected, setIsConnected] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [error, setError] = useState(null);

  // ── Stable refs for callbacks & mutable flags ──────────────────────────
  const getTokenRef = useRef(getToken);
  const onMessageRef = useRef(onMessage);
  const wsRef = useRef(null);
  const reconnectTimerRef = useRef(null);
  const reconnectAttemptsRef = useRef(0);
  const isDisposedRef = useRef(false);
  const isAuthenticatedRef = useRef(false);

  // Keep refs in sync with latest props (no effect re-run)
  useEffect(() => { getTokenRef.current = getToken; }, [getToken]);
  useEffect(() => { onMessageRef.current = onMessage; }, [onMessage]);

  // ── Core connect function — depends ONLY on url ───────────────────────
  const connect = useCallback(async () => {
    if (isDisposedRef.current) return;

    // Tear down any existing socket before opening a new one
    if (wsRef.current) {
      wsRef.current.onclose = null; // prevent the old onclose from scheduling a reconnect
      wsRef.current.close();
      wsRef.current = null;
    }

    let token;
    try {
      token = await getTokenRef.current();
    } catch (err) {
      console.error("[WebSocket] getToken failed:", err);
      setError("Failed to obtain auth token");
      scheduleReconnect();
      return;
    }

    if (isDisposedRef.current || !token) return;

    const ws = new WebSocket(url);
    wsRef.current = ws;

    ws.onopen = () => {
      console.log("[WebSocket] Connected, authenticating…");
      setIsConnected(true);
      setError(null);
      ws.send(JSON.stringify({ type: "auth", token }));
    };

    ws.onmessage = (event) => {
      if (isDisposedRef.current) return;

      try {
        const data = JSON.parse(event.data);

        if (data.type === "auth_ok") {
          console.log("[WebSocket] Authenticated successfully");
          isAuthenticatedRef.current = true;
          setIsAuthenticated(true);
          reconnectAttemptsRef.current = 0;
          return;
        }

        if (data.type === "auth_err") {
          console.error("[WebSocket] Authentication error:", data);
          setError("Authentication failed");
          ws.close();
          return;
        }

        // Forward data messages only after auth
        if (isAuthenticatedRef.current) {
          onMessageRef.current(data);
        }
      } catch (err) {
        console.error("[WebSocket] Failed to parse message:", err);
      }
    };

    ws.onerror = () => {
      console.error("[WebSocket] Connection error");
      setError("WebSocket error occurred");
    };

    ws.onclose = () => {
      setIsConnected(false);
      setIsAuthenticated(false);
      isAuthenticatedRef.current = false;
      wsRef.current = null;
      scheduleReconnect();
    };
  }, [url]); // intentionally only `url` — callbacks come from refs

  // ── Reconnect with exponential back-off ────────────────────────────────
  const scheduleReconnect = useCallback(() => {
    if (isDisposedRef.current) return;

    const delay = Math.min(
      1000 * Math.pow(2, reconnectAttemptsRef.current),
      30000,
    );
    console.log(
      `[WebSocket] Reconnecting in ${delay}ms… (attempt ${reconnectAttemptsRef.current + 1})`,
    );

    reconnectTimerRef.current = setTimeout(() => {
      reconnectAttemptsRef.current += 1;
      connect();
    }, delay);
  }, [connect]);

  // ── Lifecycle — connect when enabled, clean up on unmount ──────────────
  useEffect(() => {
    isDisposedRef.current = false;

    if (enabled) {
      connect();
    }

    return () => {
      isDisposedRef.current = true;
      clearTimeout(reconnectTimerRef.current);
      if (wsRef.current) {
        wsRef.current.onclose = null; // prevent reconnect during teardown
        wsRef.current.close();
        wsRef.current = null;
      }
      setIsConnected(false);
      setIsAuthenticated(false);
      isAuthenticatedRef.current = false;
    };
  }, [url, enabled, connect]);

  return { isConnected, isAuthenticated, error };
}
