import { useMutation } from "@tanstack/react-query";

import { useAuth } from "../context/AuthContext";
import { fetchPortalContext, loginApi } from "../api/authApi";

export function useLoginMutation() {
  const { persistSession, clearSession } = useAuth();

  return useMutation({
    mutationFn: loginApi,
    onSuccess: async (result) => {
      if (result.user.role !== "CLIENT") {
        clearSession();
        // Throw so the mutation enters `error` state with this message
        throw new Error(
          "This portal is only for client users. Admin and O&M users must use the Django admin panel.",
        );
      }

      const baseSession = {
        tokens: { access: result.access, refresh: result.refresh },
        user: result.user,
        portalContext: null,
      };
      persistSession(baseSession);

      try {
        const portalContext = await fetchPortalContext(result.access);
        persistSession({ ...baseSession, portalContext });
      } catch {
        clearSession();
        throw new Error("Failed to load portal context.");
      }
    },
  });
}
