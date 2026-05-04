import { apiRequest } from "../../../shared/lib/api";

/**
 * Fetch all devices for the authenticated client.
 *
 * GET /api/v1/client/devices/
 * Header: Authorization: Bearer <access_token>
 *
 * Returns { results: Device[] }
 */
export async function fetchDevices(accessToken) {
  return apiRequest("/api/v1/client/devices/", {
    headers: { Authorization: `Bearer ${accessToken}` },
  });
}
