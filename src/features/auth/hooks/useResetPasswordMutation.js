import { useMutation } from "@tanstack/react-query";

import { confirmResetPasswordApi } from "../api/authApi";

export function useResetPasswordMutation() {
  return useMutation({
    mutationFn: confirmResetPasswordApi,
  });
}
