import { Navigate } from "react-router-dom";

import { LoadingScreen } from "../../../shared/ui/LoadingScreen";
import { useAuth } from "../context/AuthContext";

export function AuthenticatedClientGuard({ children }) {
  const { isAuthenticated, isBootstrapping, user, portalContext } = useAuth();

  if (isBootstrapping) {
    return <LoadingScreen />;
  }

  if (!isAuthenticated || user?.role !== "CLIENT") {
    return <Navigate to="/" replace />;
  }

  if (!portalContext?.primary_mapping) {
    return <Navigate to="/" replace />;
  }

  return children;
}

export function PublicOnlyGuard({ children }) {
  const { isAuthenticated, isBootstrapping, user, portalContext } = useAuth();

  if (isBootstrapping) {
    return <LoadingScreen />;
  }

  if (isAuthenticated && user?.role === "CLIENT" && portalContext?.primary_mapping) {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
}
