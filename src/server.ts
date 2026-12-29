import "./lib/error-capture";

import { consumeLastCapturedError } from "./lib/error-capture";
import { API_PATH, forwardToApi } from "./lib/deployment/forwarder";
import { judge } from "./lib/deployment/guard";
import { API_FORWARDER, DEPLOY_ENV, DEPLOY_TARGET } from "./lib/deployment/target";
import { renderErrorPage, renderNotFoundPage } from "./lib/error-page";

type ServerEntry = {
  fetch: (
    request: Request,
    options?: { context?: { nonce?: string } },
  ) => Promise<Response> | Response;
};

let serverEntryPromise: Promise<ServerEntry> | undefined;

async function getServerEntry(): Promise<ServerEntry> {
  if (!serverEntryPromise) {
    serverEntryPromise = import("@tanstack/react-start/server-entry").then(
      (m) => (m.default ?? m) as ServerEntry,
    );
  }
  return serverEntryPromise;
}

// h3 swallows in-handler throws into a normal 500 Response with body
// {"unhandled":true,"message":"HTTPError"}: try/catch alone never fires for those.
async function normalizeCatastrophicSsrResponse(response: Response): Promise<Response> {
  if (response.status < 500) return response;
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return response;

  const body = await response.clone().text();
  if (!isH3SwallowedErrorBody(body)) return response;

  console.error(consumeLastCapturedError() ?? new Error(`h3 swallowed SSR error: ${body}`));
  return new Response(renderErrorPage(), {
    status: 500,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

function isH3SwallowedErrorBody(body: string): boolean {
  try {
    const payload = JSON.parse(body) as { unhandled?: unknown; message?: unknown };
    return payload.unhandled === true && payload.message === "HTTPError";
  } catch {
    return false;
  }
}

// Security headers on every page this server renders (task E13).
//
// The content security policy is enforced (OR-006). It ran as Report-Only
// first; on 25 Nov 2026 every workspace (mining, processing, export, quality,
// warehousing, logistics, marketplace, governance, onboarding and staff
// vetting) was walked locally with a report collector and nothing was reported,
// so the header was switched to Content-Security-Policy. If a page breaks with
// "Refused to ..." in the console, add the missing origin to the directive
// named in that message rather than switching back to Report-Only.
function apiOrigin(): string {
  const configured = import.meta.env.VITE_API_URL;
  if (typeof configured !== "string" || !configured.trim()) return "http://localhost:8000";
  try {
    return new URL(configured.trim()).origin;
  } catch {
    return "";
  }
}

// A fresh random value for every page. Only scripts that carry it may run, so
// a script slipped into the page some other way is refused (item 3 of the
// December 2026 review; scripts used to be allowed inline across the board).
function makeNonce(): string {
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  return btoa(String.fromCharCode(...bytes));
}

function contentSecurityPolicy(nonce: string): string {
  return [
    "default-src 'self'",
    `script-src 'self' 'nonce-${nonce}'`,
    // Styles stay allowed inline: React style attributes and the chart
    // component's style tag need it, and styles cannot run code.
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
    "font-src 'self' data: https://fonts.gstatic.com",
    "img-src 'self' data: blob: https:",
    // With the forwarder on, pages only ever call their own address.
    `connect-src 'self' ${API_FORWARDER ? "" : apiOrigin()}`.trim(),
    "frame-src 'self' blob:",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
  ].join("; ");
}

function withSecurityHeaders(response: Response, nonce: string): Response {
  const contentType = response.headers.get("content-type") ?? "";
  const secured = new Response(response.body, response);
  // Nothing this server answers may be kept by a shared cache or a browser:
  // pages can hold a signed-in person's data. Built files under /assets are
  // served separately, with their own long cache rule.
  secured.headers.set("Cache-Control", "private, no-store");
  if (!contentType.includes("text/html")) return secured;
  secured.headers.set("Content-Security-Policy", contentSecurityPolicy(nonce));
  secured.headers.set("X-Content-Type-Options", "nosniff");
  secured.headers.set("X-Frame-Options", "DENY");
  secured.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  secured.headers.set("Permissions-Policy", "camera=(self), geolocation=(self), microphone=()");
  return secured;
}

/** The path load balancers call. They use an IP address, so it is answered before the hostname check. */
const HEALTH_PATH = "/healthz";

// First guard: before any page code runs. src/start.ts and the section layouts
// ask the same question again.
function refusal(request: Request): Response | null {
  const url = new URL(request.url);
  if (url.pathname === HEALTH_PATH) {
    return new Response("ok", { headers: { "content-type": "text/plain; charset=utf-8" } });
  }
  const verdict = judge({
    host: request.headers.get("host") ?? url.host,
    pathname: url.pathname,
    search: url.search,
    target: DEPLOY_TARGET,
    env: DEPLOY_ENV,
  });
  if (verdict.kind === "allow") return null;
  if (verdict.kind === "redirect") {
    // 307, not 308: browsers remember a permanent redirect, which would
    // outlive a change of domain.
    return new Response(null, { status: 307, headers: { location: verdict.location } });
  }
  if (verdict.kind === "refuse") {
    return new Response("This address is not served here.", {
      status: 403,
      headers: { "content-type": "text/plain; charset=utf-8" },
    });
  }
  return new Response(renderNotFoundPage(), {
    status: 404,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

/** Settings read while running, so the secret is never part of a build. */
function forward(request: Request): Promise<Response> {
  const hops = Number(process.env["CLIENT_IP_HOPS"] ?? "1");
  return forwardToApi(request, {
    target: DEPLOY_TARGET,
    env: DEPLOY_ENV,
    apiOrigin: apiOrigin(),
    key: process.env["API_FORWARDER_KEY"]?.trim(),
    clientIpHops: Number.isInteger(hops) ? hops : 0,
  });
}

export default {
  async fetch(request: Request) {
    const nonce = makeNonce();
    try {
      // Checks the hostname itself. With the switch off, /api paths are a 404.
      if (API_FORWARDER && new URL(request.url).pathname.startsWith(API_PATH)) {
        return await forward(request);
      }
      const refused = refusal(request);
      if (refused) return withSecurityHeaders(refused, nonce);
      const handler = await getServerEntry();
      const response = await handler.fetch(request, { context: { nonce } });
      return withSecurityHeaders(await normalizeCatastrophicSsrResponse(response), nonce);
    } catch (error) {
      console.error(error);
      return withSecurityHeaders(
        new Response(renderErrorPage(), {
          status: 500,
          headers: { "content-type": "text/html; charset=utf-8" },
        }),
        nonce,
      );
    }
  },
};
