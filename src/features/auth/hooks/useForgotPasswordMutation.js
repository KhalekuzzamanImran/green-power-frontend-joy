import { useMutation } from "@tanstack/react-query";

import { forgotPasswordApi } from "../api/authApi";

export function useForgotPasswordMutation() {
  return useMutation({
    mutationFn: forgotPasswordApi,
  });
}
