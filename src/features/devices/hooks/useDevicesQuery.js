import { useQuery } from "@tanstack/react-query";

import { useAuth } from "../../auth/context/AuthContext";

/**
 * React Query hook that fetches the client's devices via the
 * authenticated request helper. Only runs when the user is
 * authenticated.
 *
 * Returns the standard useQuery result object.
 */
export function useDevicesQuery() {
  const { authenticatedRequest, isAuthenticated } = useAuth();

  return useQuery({
    queryKey: ["devices"],
    queryFn: () => authenticatedRequest("/api/v1/client/devices/"),
    enabled: isAuthenticated,
    staleTime: 5 * 60_000, // devices rarely change — 5 min
    gcTime: 10 * 60_000,
  });
}
