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

function createSessionPayload({ access, refresh, user, portalContext }) {
  return {
    tokens: { access, refresh },
    user,
    portalContext: portalContext || null,
  };
}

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

  const loadPortalContext = useCallback(async () => {
    const portalContext = await authenticatedRequest("/api/v1/client/portal-context/");
    const nextSession = {
      ...session,
      portalContext,
    };
    persistSession(nextSession);
    return portalContext;
  }, [authenticatedRequest, persistSession, session]);

  const login = useCallback(
    async ({ email, password }) => {
      const result = await apiRequest("/api/v1/auth/login/", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      });

      if (result.user.role !== "CLIENT") {
        clearSession();
        return {
          ok: false,
          reason: "admin_only",
          message:
            "This portal is only for client users. Admin and O&M users must use the Django admin panel.",
        };
      }

      const baseSession = createSessionPayload({
        access: result.access,
        refresh: result.refresh,
        user: result.user,
      });
      persistSession(baseSession);

      try {
        const portalContext = await apiRequest("/api/v1/client/portal-context/", {
          headers: {
            Authorization: `Bearer ${result.access}`,
          },
        });
        persistSession({
          ...baseSession,
          portalContext,
        });
        return { ok: true, portalContext };
      } catch (error) {
        clearSession();
        throw error;
      }
    },
    [clearSession, persistSession],
  );

  const logout = useCallback(async () => {
    try {
      if (session?.tokens?.access && session?.tokens?.refresh) {
        await apiRequest("/api/v1/auth/logout/", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${session.tokens.access}`,
          },
          body: JSON.stringify({ refresh: session.tokens.refresh }),
        });
      }
    } catch {
      // Clear local state even if the backend token is already expired.
    } finally {
      clearSession();
    }
  }, [clearSession, session]);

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
          await loadPortalContext();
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
  }, [
    authenticatedRequest,
    clearSession,
    loadPortalContext,
    session?.portalContext,
    session?.tokens?.access,
    session?.user?.role,
  ]);

  const value = useMemo(
    () => ({
      session,
      user: session?.user || null,
      portalContext: session?.portalContext || null,
      isAuthenticated: Boolean(session?.tokens?.access && session?.user),
      isBootstrapping,
      login,
      logout,
      loadPortalContext,
      authenticatedRequest,
    }),
    [
      authenticatedRequest,
      isBootstrapping,
      loadPortalContext,
      login,
      logout,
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
