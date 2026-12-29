// Which Beldium site the browser is on, and the address of a page on another
// one. The hostnames themselves live in src/lib/deployment/map.ts.
//
// These checks read `window.location`, so they only mean something in the
// browser. Callers run them from effects, event handlers and client-only
// routes (`ssr: false`).

import {
  DEFAULT_SITE,
  SITES,
  isBeldiumHostname,
  isLocalHostname,
  siteForHostname,
  type SiteId,
} from "./deployment/map";
import { DEPLOY_ENV, DEPLOY_TARGET } from "./deployment/target";

const PREVIEW_SITE_KEY = "beldium.preview-site.v1";

/**
 * A preview link has no sector in its address. In a preview of one group it
 * opens as that group's main site, and `?site=insurance` picks another one for
 * the rest of the tab. Never used in production builds.
 */
function previewSite(): SiteId | null {
  if (DEPLOY_ENV === "production") return null;
  const known = (value: string | null): SiteId | null =>
    value !== null && Object.hasOwn(SITES, value) ? (value as SiteId) : null;
  try {
    const asked = known(new URLSearchParams(window.location.search).get("site"));
    if (asked) window.sessionStorage.setItem(PREVIEW_SITE_KEY, asked);
    const chosen = asked ?? known(window.sessionStorage.getItem(PREVIEW_SITE_KEY));
    if (chosen) return chosen;
  } catch {
    // Storage blocked: fall back to the default below.
  }
  return DEPLOY_TARGET === "all" ? null : DEFAULT_SITE[DEPLOY_TARGET];
}

/** The site the browser is on, or null on plain localhost and on previews of every group. */
export function currentSite(): SiteId | null {
  if (typeof window === "undefined") return null;
  return siteForHostname(window.location.hostname) ?? previewSite();
}

/** True on the Quality & Control site. */
export function isQcHost(): boolean {
  return currentSite() === "qualitycontrol";
}

/** True on the warehouse operators' site. */
export function isWarehouseHost(): boolean {
  return currentSite() === "warehouse";
}

/** True on the processing companies' site. */
export function isProcessingHost(): boolean {
  return currentSite() === "processing";
}

/** True on the Export Hub. */
export function isExportHost(): boolean {
  return currentSite() === "export";
}

/** True on the Finance Hub. */
export function isFinanceHost(): boolean {
  return currentSite() === "finance";
}

/** True on the Insurance Hub. */
export function isInsuranceHost(): boolean {
  return currentSite() === "insurance";
}

/** True on the Manufacturing Hub. */
export function isManufacturingHost(): boolean {
  return currentSite() === "manufacturing";
}

/** True on the marketplace site. */
export function isMarketplaceHost(): boolean {
  return currentSite() === "marketplace";
}

/**
 * True on the deployed compliance site. False on localhost and on previews of
 * every group, so local work and previews never bounce away.
 */
export function isOtherBeldiumHost(): boolean {
  return currentSite() === "compliance";
}

/** True on the compliance site, or plain localhost in development. */
export function isComplianceHost(): boolean {
  if (typeof window === "undefined") return false;
  const host = window.location.hostname;
  return isOtherBeldiumHost() || host === "localhost" || host === "127.0.0.1";
}

const env = import.meta.env as Record<string, string | undefined>;

/**
 * Full URL of a path on a Beldium site. A build variable wins (staging);
 * locally it is the site's .localhost name on the same port, and plain
 * localhost for compliance.
 */
export function siteUrl(site: SiteId, path: string): string {
  const { host, local, urlVariable } = SITES[site];
  const configured = env[urlVariable];
  if (configured) return `${configured.replace(/\/$/, "")}${path}`;
  if (typeof window !== "undefined" && isLocalHostname(window.location.hostname)) {
    const { protocol, port } = window.location;
    const name = site === "compliance" ? "localhost" : `${local}.localhost`;
    return `${protocol}//${name}${port ? `:${port}` : ""}${path}`;
  }
  return `https://${host}${path}`;
}

export const qcUrl = (path: string): string => siteUrl("qualitycontrol", path);
export const complianceUrl = (path: string): string => siteUrl("compliance", path);
export const warehouseUrl = (path: string): string => siteUrl("warehouse", path);
export const processingUrl = (path: string): string => siteUrl("processing", path);
export const exportUrl = (path: string): string => siteUrl("export", path);
export const financeUrl = (path: string): string => siteUrl("finance", path);
export const insuranceUrl = (path: string): string => siteUrl("insurance", path);
export const marketplaceUrl = (path: string): string => siteUrl("marketplace", path);
export const manufacturingUrl = (path: string): string => siteUrl("manufacturing", path);

/** These send the browser to another site, keeping the given path. */
export const goToQcHost = (path: string): void =>
  window.location.replace(siteUrl("qualitycontrol", path));
export const goToComplianceHost = (path: string): void =>
  window.location.replace(siteUrl("compliance", path));
export const goToWarehouseHost = (path: string): void =>
  window.location.replace(siteUrl("warehouse", path));
export const goToProcessingHost = (path: string): void =>
  window.location.replace(siteUrl("processing", path));
export const goToExportHost = (path: string): void =>
  window.location.replace(siteUrl("export", path));
export const goToFinanceHost = (path: string): void =>
  window.location.replace(siteUrl("finance", path));
export const goToInsuranceHost = (path: string): void =>
  window.location.replace(siteUrl("insurance", path));
export const goToMarketplaceHost = (path: string): void =>
  window.location.replace(siteUrl("marketplace", path));
export const goToManufacturingHost = (path: string): void =>
  window.location.replace(siteUrl("manufacturing", path));

/**
 * The address to send someone to when an onboarding option points at another
 * Beldium site, or null when it must not be followed.
 *
 * The address comes from the API, so it is checked before the browser goes
 * there: https on beldium.com or one of its subdomains, or a path inside this
 * app. Plain http and localhost are allowed in development only, where the
 * portals run on local ports.
 */
export function safeBeldiumRedirect(target: string): string | null {
  if (typeof window === "undefined") return null;
  let url: URL;
  try {
    url = new URL(target, window.location.origin);
  } catch {
    return null;
  }
  if (url.origin === window.location.origin) return url.href;
  const host = url.hostname;
  const beldium = isBeldiumHostname(host);
  if (url.protocol === "https:" && beldium) return url.href;
  const local = isLocalHostname(host);
  if (import.meta.env.DEV && local && (url.protocol === "http:" || url.protocol === "https:")) {
    return url.href;
  }
  return null;
}

/**
 * Keeps each side of a sector on its own site, signed in or not. A page of
 * the sector's own companies (operators, processors, exporters, financing
 * institutions) opened on the compliance site moves to the sector's site, and
 * a compliance page (desk, partner, regulator, reviewer activation) opened on
 * the sector's site moves to the compliance site, keeping the path. Pages
 * both sides share pass `null` and stay where they are. Localhost and preview
 * URLs never move.
 */
export function keepSideOnItsSite(
  userSide: boolean | null,
  onSectorSite: boolean,
  goToSectorSite: (path: string) => void,
): void {
  if (userSide === null || typeof window === "undefined") return;
  const { pathname, search, hash } = window.location;
  const path = `${pathname}${search}${hash}`;
  if (userSide && isOtherBeldiumHost()) goToSectorSite(path);
  else if (!userSide && onSectorSite) goToComplianceHost(path);
}
