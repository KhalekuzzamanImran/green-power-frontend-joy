import { useQuery } from "@tanstack/react-query";

import { validateResetTokenApi } from "../api/authApi";

export function useValidateResetToken(uid, token) {
  return useQuery({
    queryKey: ["auth", "validate-reset-token", uid, token],
    queryFn: () => validateResetTokenApi({ uid, token }),
    enabled: Boolean(uid && token),
    retry: 0,
    staleTime: Infinity,
    refetchOnWindowFocus: false,
  });
}
