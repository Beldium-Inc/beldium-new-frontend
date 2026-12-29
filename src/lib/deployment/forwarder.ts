// The API forwarder. On compliance, finance and insurance the browser calls its
// own address, and this passes the call on to the API. That is what lets each
// of those sites have a session cookie the others never see.
//
// Off unless the build sets API_FORWARDER=on. The API must be ready first: see
// docs/backend-changes-for-leke.md.
//
// Nothing here may log a token, a cookie, a code, a request body or a query.
import {
  DEFAULT_SITE,
  SITES,
  hostnameOf,
  isLocalHostname,
  productionSite,
  siteForHostname,
  targetServesGroup,
  type DeployEnv,
  type DeployTarget,
  type SiteId,
} from "./map";

export const API_PATH = "/api/v1/";

/**
 * The __Host- prefix makes the browser itself refuse the cookie unless it is
 * Secure, has no Domain and covers the whole site, so it can never be shared
 * with another Beldium hostname.
 */
export const SESSION_COOKIE = "__Host-beldium_session";
/** The API's own name for the same cookie. The browser never sees it. */
const API_COOKIE = "beldium_refresh";

const MAX_BODY_BYTES = 30 * 1024 * 1024;
const TIMEOUT_MS = 55_000;
const MIN_KEY_LENGTH = 32;

// The first part of every API path a site may call. A site missing here has no
// forwarder at all.
const ACCOUNT_AREAS = [
  "auth",
  "compliance-applications",
  "invitations",
  "join-requests",
  "onboarding",
  "organisations",
  "platform-stats",
];
const ALLOWED_AREAS: Partial<Record<SiteId, readonly string[]>> = {
  finance: [...ACCOUNT_AREAS, "finance"],
  insurance: ACCOUNT_AREAS,
  compliance: [
    ...ACCOUNT_AREAS,
    "dashboard",
    "ecosystem",
    "export",
    "finance",
    "governance",
    "logistics",
    "marketplace",
    "mining",
    "processing",
    "quality",
    "vault",
    "warehousing",
  ],
};
/** Called by the payment provider, never by a person. */
const NEVER_FORWARDED = /^marketplace\/payments(\/|$)/;

const READS = ["GET"];
const WRITES = ["POST", "PUT", "PATCH", "DELETE"];

const REQUEST_HEADERS = ["accept", "content-type", "user-agent"];
const RESPONSE_HEADERS = ["content-type", "content-disposition", "retry-after"];

export interface ForwarderSettings {
  target: DeployTarget;
  env: DeployEnv;
  /** Origin of the API, without a path. */
  apiOrigin: string;
  /** Shared secret that proves to the API that a call came through here. */
  key: string | undefined;
  /** How many proxies in front of this server add to X-Forwarded-For. */
  clientIpHops: number;
}

/** The API's own error shape, so the pages show the message as usual. */
function failure(status: number, code: string, message: string): Response {
  return answer(
    JSON.stringify({ status: "failed", message, error: { code, details: null } }),
    status,
    new Headers({ "content-type": "application/json" }),
  );
}

// API answers now come from the site's own address, so a file someone uploaded
// must never be able to run as a page of that site.
function answer(body: BodyInit | null, status: number, headers: Headers): Response {
  headers.set("cache-control", "private, no-store");
  headers.set("x-content-type-options", "nosniff");
  headers.set("content-security-policy", "default-src 'none'; frame-ancestors 'none'; sandbox");
  return new Response(body, { status, headers });
}

function siteOf(host: string, target: DeployTarget, env: DeployEnv): SiteId | null {
  const site =
    env === "production"
      ? productionSite(host)
      : (siteForHostname(host) ?? (target === "all" ? null : DEFAULT_SITE[target]));
  return site && targetServesGroup(target, SITES[site].group) ? site : null;
}

/** The approved API path, or null. Anything encoded, doubled or climbing is refused. */
function approvedPath(pathname: string, site: SiteId): string | null {
  if (!/^\/api\/v1\/[A-Za-z0-9_./-]+$/.test(pathname)) return null;
  const path = pathname.slice(API_PATH.length);
  if (path.split("/").some((part, i) => part === "." || part === ".." || (part === "" && i === 0)))
    return null;
  if (path.includes("//") || NEVER_FORWARDED.test(path)) return null;
  const area = path.split("/")[0] ?? "";
  return ALLOWED_AREAS[site]?.includes(area) ? path : null;
}

/** A write must come from a page of this same address. */
function isOwnOrigin(request: Request, hostHeader: string, env: DeployEnv): boolean {
  const fetchSite = request.headers.get("sec-fetch-site");
  if (fetchSite && fetchSite !== "same-origin") return false;
  let origin: URL;
  try {
    origin = new URL(request.headers.get("origin") ?? "");
  } catch {
    return false;
  }
  if (origin.host !== hostHeader.trim().toLowerCase()) return false;
  if (origin.protocol === "https:") return true;
  return env !== "production" && origin.protocol === "http:" && isLocalHostname(origin.hostname);
}

function readCookie(header: string | null, name: string): string {
  for (const part of (header ?? "").split(";")) {
    const at = part.indexOf("=");
    if (at > 0 && part.slice(0, at).trim() === name) return part.slice(at + 1).trim();
  }
  return "";
}

/** The API's refresh cookie rewritten as this hostname's own, or null for any other cookie. */
function sessionCookieFrom(setCookie: string): string | null {
  const [pair = "", ...attributes] = setCookie.split(";");
  const at = pair.indexOf("=");
  if (at < 1 || pair.slice(0, at).trim() !== API_COOKIE) return null;
  const value = pair
    .slice(at + 1)
    .trim()
    .replace(/^"|"$/g, "");
  const maxAge = attributes
    .map((attribute) => /^\s*max-age=(-?\d+)\s*$/i.exec(attribute)?.[1])
    .find((found) => found !== undefined);
  const age = value ? maxAge : "0";
  return [
    `${SESSION_COOKIE}=${value}`,
    "Path=/",
    ...(age === undefined ? [] : [`Max-Age=${age}`]),
    "HttpOnly",
    "Secure",
    "SameSite=Strict",
  ].join("; ");
}

/** The visitor's address: the entry our own outermost proxy wrote, never one the visitor sent. */
function clientIp(request: Request, hops: number): string | null {
  const entries = (request.headers.get("x-forwarded-for") ?? "")
    .split(",")
    .map((entry) => entry.trim())
    .filter(Boolean);
  if (hops < 1 || entries.length < hops) return null;
  const ip = entries[entries.length - hops] ?? "";
  return /^[0-9a-fA-F.:]{3,45}$/.test(ip) ? ip : null;
}

/** The request body, or null when it is larger than we accept. */
async function readLimited(request: Request): Promise<Uint8Array<ArrayBuffer> | null> {
  if (Number(request.headers.get("content-length") ?? 0) > MAX_BODY_BYTES) return null;
  const chunks: Uint8Array[] = [];
  let size = 0;
  const reader = request.body?.getReader();
  while (reader) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > MAX_BODY_BYTES) {
      await reader.cancel();
      return null;
    }
    chunks.push(value);
  }
  const body = new Uint8Array(size);
  let offset = 0;
  for (const chunk of chunks) {
    body.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return body;
}

/** Page script never needs the refresh token, so it is taken out of sign-in answers. */
function withoutRefreshToken(text: string): string {
  try {
    const data = JSON.parse(text) as unknown;
    if (data === null || typeof data !== "object" || !("refresh" in data)) return text;
    const { refresh: _removed, ...rest } = data;
    return JSON.stringify(rest);
  } catch {
    return text;
  }
}

export async function forwardToApi(
  request: Request,
  settings: ForwarderSettings,
): Promise<Response> {
  const { target, env, apiOrigin, key, clientIpHops } = settings;
  const url = new URL(request.url);
  const hostHeader = request.headers.get("host") ?? url.host;

  const site = siteOf(hostnameOf(hostHeader), target, env);
  if (!site) return failure(403, "host_refused", "This address is not served here.");

  const path = approvedPath(url.pathname, site);
  if (!path) return failure(404, "not_found", "Not found.");

  const isWrite = WRITES.includes(request.method);
  if (!isWrite && !READS.includes(request.method))
    return failure(405, "method_not_allowed", "Method not allowed.");
  if (isWrite && !isOwnOrigin(request, hostHeader, env))
    return failure(403, "origin_refused", "This request did not come from this site.");

  if (!key || key.length < MIN_KEY_LENGTH) {
    console.error("[api-forwarder] API_FORWARDER_KEY is missing or too short");
    return failure(503, "forwarder_not_configured", "Sign in is not available right now.");
  }

  const headers = new Headers();
  for (const name of REQUEST_HEADERS) {
    const value = request.headers.get(name);
    if (value) headers.set(name, value);
  }
  const authorization = request.headers.get("authorization") ?? "";
  if (/^Bearer [\w.-]+$/.test(authorization)) headers.set("authorization", authorization);
  // Set here from the checked hostname, never copied from the browser.
  headers.set(
    "origin",
    env === "production" ? `https://${SITES[site].host}` : `${url.protocol}//${hostHeader}`,
  );
  headers.set("x-beldium-forwarder-key", key);
  const ip = clientIp(request, clientIpHops);
  if (ip) headers.set("x-beldium-client-ip", ip);

  const isAuth = path.startsWith("auth/");
  const session = isAuth ? readCookie(request.headers.get("cookie"), SESSION_COOKIE) : "";
  if (/^[\w.-]+$/.test(session)) headers.set("cookie", `${API_COOKIE}=${session}`);

  const body = isWrite ? await readLimited(request) : undefined;
  if (body === null) return failure(413, "request_too_large", "This file is too large to send.");

  let upstream: Response;
  try {
    upstream = await fetch(`${apiOrigin}${API_PATH}${path}${url.search}`, {
      method: request.method,
      headers,
      redirect: "manual",
      signal: AbortSignal.timeout(TIMEOUT_MS),
      ...(body && body.byteLength > 0 ? { body } : {}),
    });
  } catch {
    // The error text can hold the address with its query, so it is not logged.
    console.error(
      `[api-forwarder] no answer from the API: ${request.method} ${path.split("/")[0]}`,
    );
    return failure(502, "api_unavailable", "Cannot reach the Beldium API. Try again shortly.");
  }
  // The API answers directly. A redirect could point a token somewhere else.
  if (upstream.status >= 300 && upstream.status < 400) {
    await upstream.body?.cancel();
    return failure(502, "api_redirected", "The Beldium API gave an unexpected answer.");
  }

  const out = new Headers();
  for (const name of RESPONSE_HEADERS) {
    const value = upstream.headers.get(name);
    if (value) out.set(name, value);
  }
  if (!isAuth) return answer(hasBody(upstream) ? upstream.body : null, upstream.status, out);

  for (const setCookie of upstream.headers.getSetCookie()) {
    const own = sessionCookieFrom(setCookie);
    if (own) out.append("set-cookie", own);
  }
  const text = await upstream.text();
  return answer(hasBody(upstream) ? withoutRefreshToken(text) : null, upstream.status, out);
}

const hasBody = (response: Response) => ![204, 205, 304].includes(response.status);
