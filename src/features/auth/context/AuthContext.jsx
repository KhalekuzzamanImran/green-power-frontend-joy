import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

import { apiRequest } from "../../../shared/lib/api";
import {
  clearStoredSession,
  loadStoredSession,
  saveStoredSession,
} from "../../../shared/lib/storage";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [session, setSession] = useState(() => loadStoredSession());
  const [isBootstrapping, setIsBootstrapping] = useState(true);

  const persistSession = useCallback((nextSession) => {
    setSession(nextSession);
    if (nextSession) {
      saveStoredSession(nextSession);
    } else {
      clearStoredSession();
    }
  }, []);

  const clearSession = useCallback(() => {
    persistSession(null);
  }, [persistSession]);

  const refreshAccessToken = useCallback(async () => {
    if (!session?.tokens?.refresh) {
      throw new Error("No refresh token available.");
    }

    const refreshed = await apiRequest("/api/v1/auth/refresh/", {
      method: "POST",
      body: JSON.stringify({ refresh: session.tokens.refresh }),
    });

    const nextSession = {
      ...session,
      tokens: {
        access: refreshed.access,
        refresh: refreshed.refresh || session.tokens.refresh,
      },
    };
    persistSession(nextSession);
    return nextSession.tokens.access;
  }, [persistSession, session]);

  const authenticatedRequest = useCallback(
    async (path, options = {}, allowRetry = true) => {
      if (!session?.tokens?.access) {
        throw new Error("You are not authenticated.");
      }

      try {
        return await apiRequest(path, {
          ...options,
          headers: {
            ...(options.headers || {}),
            Authorization: `Bearer ${session.tokens.access}`,
          },
        });
      } catch (error) {
        if (error.status === 401 && allowRetry && session?.tokens?.refresh) {
          const nextAccess = await refreshAccessToken();
          return apiRequest(path, {
            ...options,
            headers: {
              ...(options.headers || {}),
              Authorization: `Bearer ${nextAccess}`,
            },
          });
        }
        throw error;
      }
    },
    [refreshAccessToken, session],
  );

  // Bootstrap: validate the stored session on mount
  useEffect(() => {
    let cancelled = false;

    async function bootstrap() {
      if (!session?.tokens?.access || session?.user?.role !== "CLIENT") {
        setIsBootstrapping(false);
        return;
      }

      try {
        await authenticatedRequest("/api/v1/auth/me/");
        if (!session.portalContext) {
          const portalContext = await authenticatedRequest(
            "/api/v1/client/portal-context/",
          );
          if (!cancelled) {
            persistSession({ ...session, portalContext });
          }
        }
      } catch {
        if (!cancelled) {
          clearSession();
        }
      } finally {
        if (!cancelled) {
          setIsBootstrapping(false);
        }
      }
    }

    bootstrap();

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const value = useMemo(
    () => ({
      session,
      user: session?.user || null,
      portalContext: session?.portalContext || null,
      isAuthenticated: Boolean(session?.tokens?.access && session?.user),
      isBootstrapping,

      // Session management — used by auth mutation hooks
      persistSession,
      clearSession,

      // Authenticated fetch — used by dashboard data hooks (until migrated)
      authenticatedRequest,
    }),
    [
      authenticatedRequest,
      clearSession,
      isBootstrapping,
      persistSession,
      session,
    ],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider.");
  }
  return context;
}
