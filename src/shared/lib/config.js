export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL?.replace(/\/$/, "") || "";

export const ADMIN_BASE_URL =
  import.meta.env.VITE_ADMIN_BASE_URL || "http://127.0.0.1:8100/admin/";

export const WS_TELEMETRY_URL =
  import.meta.env.VITE_WS_TELEMETRY_URL || "ws://165.22.221.252:8765";
