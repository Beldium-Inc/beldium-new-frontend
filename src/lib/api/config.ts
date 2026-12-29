import { API_FORWARDER } from "@/lib/deployment/target";

// Where the Django API lives. `VITE_API_URL` is the origin only; the version
// prefix is owned here so callers pass paths like "/auth/me/".
//
// The localhost default is for `vite dev` only. A production build with no
// `VITE_API_URL` must fail, so the app never ships pointing at localhost.
// vite.config.ts stops CI builds that are missing the value.
const DEV_ORIGIN = "http://localhost:8000";

const configured = import.meta.env.VITE_API_URL;
const hasConfigured = typeof configured === "string" && configured.trim() !== "";

if (!hasConfigured && !import.meta.env.DEV) {
  throw new Error("VITE_API_URL is not set. Set it to the API origin before building.");
}

export const API_ORIGIN = (hasConfigured ? configured.trim() : DEV_ORIGIN).replace(/\/+$/, "");

export const API_PREFIX = "/api/v1";

/**
 * Where the browser sends API calls: this site's own address when the
 * forwarder is on (src/lib/deployment/forwarder.ts), else the API itself.
 */
export function browserApiOrigin(): string {
  return API_FORWARDER && typeof window !== "undefined" ? window.location.origin : API_ORIGIN;
}

/** Absolute URL for an API path. Accepts "/auth/me/" or "auth/me/". */
export function apiUrl(path: string): string {
  return `${browserApiOrigin()}${API_PREFIX}/${path.replace(/^\/+/, "")}`;
}
