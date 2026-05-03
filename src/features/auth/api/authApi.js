import { apiRequest } from "../../../shared/lib/api";

export async function loginApi({ email, password }) {
  return apiRequest("/api/v1/auth/login/", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
}

export async function logoutApi({ accessToken, refreshToken }) {
  return apiRequest("/api/v1/auth/logout/", {
    method: "POST",
    headers: { Authorization: `Bearer ${accessToken}` },
    body: JSON.stringify({ refresh: refreshToken }),
  });
}

export async function refreshTokenApi(refreshToken) {
  return apiRequest("/api/v1/auth/refresh/", {
    method: "POST",
    body: JSON.stringify({ refresh: refreshToken }),
  });
}

export async function fetchMe(accessToken) {
  return apiRequest("/api/v1/auth/me/", {
    headers: { Authorization: `Bearer ${accessToken}` },
  });
}

export async function fetchPortalContext(accessToken) {
  return apiRequest("/api/v1/client/portal-context/", {
    headers: { Authorization: `Bearer ${accessToken}` },
  });
}

export async function forgotPasswordApi({ email }) {
  return apiRequest("/api/v1/auth/forgot-password/", {
    method: "POST",
    body: JSON.stringify({ email }),
  });
}

export async function validateResetTokenApi({ uid, token }) {
  return apiRequest("/api/v1/auth/reset-password/validate/", {
    method: "POST",
    body: JSON.stringify({ uid, token }),
  });
}

export async function confirmResetPasswordApi({
  uid,
  token,
  new_password,
  confirm_password,
}) {
  return apiRequest("/api/v1/auth/reset-password/confirm/", {
    method: "POST",
    body: JSON.stringify({ uid, token, new_password, confirm_password }),
  });
}
