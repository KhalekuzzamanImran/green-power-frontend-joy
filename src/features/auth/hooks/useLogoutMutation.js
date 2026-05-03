import { useMutation, useQueryClient } from "@tanstack/react-query";

import { useAuth } from "../context/AuthContext";
import { logoutApi } from "../api/authApi";

export function useLogoutMutation() {
  const { session, clearSession } = useAuth();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () =>
      logoutApi({
        accessToken: session?.tokens?.access,
        refreshToken: session?.tokens?.refresh,
      }),
    onSettled: () => {
      // Always clear session and cache, even if the server call fails
      // (token may already be expired on the server side)
      clearSession();
      queryClient.clear();
    },
  });
}
