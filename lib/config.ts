// export const API_BASE_URL = (
//   process.env.NEXT_PUBLIC_API_URL ||
//   "http://localhost:8001/api/v1"
// ).replace(/\/+$/, "");

// const configuredWs = (process.env.NEXT_PUBLIC_WS_URL || "").trim();

// export const WS_URL =
//   configuredWs || `${API_BASE_URL.replace(/^http/i, "ws")}/ws/events`;

// export const ASSISTANT_NAME = "Vision";
// export const DEFAULT_WAKE_PHRASE = "Wanda, wake up!";

const API_BASE_URL = (
  process.env.NEXT_PUBLIC_API_URL ||
  "http://localhost:8001"
).replace(/\/+$/, "");

const configuredWs = (
  process.env.NEXT_PUBLIC_WS_URL || ""
).trim();

export { API_BASE_URL };

export const WS_URL =
  configuredWs ||
  `${API_BASE_URL.replace(/^http/i, "ws")}/ws/events`;

export const ASSISTANT_NAME = "Vision";

export const DEFAULT_WAKE_PHRASE = "Wanda, wake up!";
