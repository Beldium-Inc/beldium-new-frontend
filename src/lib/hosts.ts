// Beldium serves several dashboards from one deployment. Quality & Control is a
// sector of its own, so labs and Q&C operators use it on its own subdomain
// (qualitycontrol.beldium.com): same app, same server, so attaching the domain
// to the deployment is all the hosting it needs. The older qac.beldium.com
// address is treated the same way so existing links keep working.
//
// These checks read `window.location`, so they only mean something in the
// browser. Callers run them from effects, event handlers and client-only
// routes (`ssr: false`).

export const QC_HOST = "qualitycontrol.beldium.com";
export const COMPLIANCE_HOST = "compliance.beldium.com";
// Warehouse operators run their facilities on their own front-facing site,
// warehousing.beldium.com. The older warehouse.beldium.com address is treated
// the same way so existing links keep working. The compliance partners and
// regulators who review warehouses stay on compliance.
export const WAREHOUSE_HOST = "warehousing.beldium.com";
// Processing companies (processors and toll processors) run their workspace on
// their own front-facing site. The compliance operators and regulators who
// verify them stay on compliance.
export const PROCESSING_HOST = "processing.beldium.com";
// Exporters (the sector's own companies) work on the Export Hub. The
// compliance operators and regulators who verify them stay on compliance.
export const EXPORT_HOST = "export.beldium.com";
// Financing institutions (banks, DFIs, credit funds) work on the Finance Hub.
// The compliance partners who verify them stay on compliance.
export const FINANCE_HOST = "finance.beldium.com";
// Insurance institutions (insurers, reinsurers, brokers, agents, adjusters)
// work on the Insurance Hub. The insurance compliance reviewers and the
// regulators who read along stay on compliance.
export const INSURANCE_HOST = "insurance.beldium.com";
// Manufacturing institutions (manufacturers and institutional mineral buyers)
// work on the Manufacturing Hub. The manufacturing compliance professionals and
// the regulators who read along stay on compliance.
export const MANUFACTURING_HOST = "manufacturing.beldium.com";
// Buyer institutions (industrial buyers, manufacturers, offtakers) work on the
// Marketplace Hub. The marketplace compliance personnel and the financial
// institutions that assess purchasing capacity stay on compliance.
export const MARKETPLACE_HOST = "marketplace.beldium.com";

const QC_PREFIXES = ["qualitycontrol.", "qac."];
const WAREHOUSE_PREFIXES = ["warehouse.", "warehousing."];
const PROCESSING_PREFIXES = ["processing."];
const EXPORT_PREFIXES = ["export."];
const FINANCE_PREFIXES = ["finance."];
const INSURANCE_PREFIXES = ["insurance."];
const MANUFACTURING_PREFIXES = ["manufacturing."];
const MARKETPLACE_PREFIXES = ["marketplace."];

function hostname(): string | null {
  return typeof window === "undefined" ? null : window.location.hostname;
}

/** True when the given hostname is the Quality & Control site. */
export function isQcHostname(host: string): boolean {
  return QC_PREFIXES.some((p) => host.startsWith(p));
}

/** True on qualitycontrol.beldium.com, qac.beldium.com and their staging hosts. */
export function isQcHost(): boolean {
  const host = hostname();
  return host !== null && isQcHostname(host);
}

/** True when the given hostname is the warehouse operators' site. */
export function isWarehouseHostname(host: string): boolean {
  return WAREHOUSE_PREFIXES.some((p) => host.startsWith(p));
}

/**
 * True on warehousing.beldium.com, the older warehouse.beldium.com,
 * warehousing.localhost and their staging hosts.
 */
export function isWarehouseHost(): boolean {
  const host = hostname();
  return host !== null && isWarehouseHostname(host);
}

/** True when the given hostname is the processing companies' site. */
export function isProcessingHostname(host: string): boolean {
  return PROCESSING_PREFIXES.some((p) => host.startsWith(p));
}

/** True on processing.beldium.com, processing.localhost and their staging hosts. */
export function isProcessingHost(): boolean {
  const host = hostname();
  return host !== null && isProcessingHostname(host);
}

/** True when the given hostname is the Export Hub for exporters. */
export function isExportHostname(host: string): boolean {
  return EXPORT_PREFIXES.some((p) => host.startsWith(p));
}

/** True on export.beldium.com, export.localhost and their staging hosts. */
export function isExportHost(): boolean {
  const host = hostname();
  return host !== null && isExportHostname(host);
}

/** True when the given hostname is the Finance Hub for financing institutions. */
export function isFinanceHostname(host: string): boolean {
  return FINANCE_PREFIXES.some((p) => host.startsWith(p));
}

/** True on finance.beldium.com, finance.localhost and their staging hosts. */
export function isFinanceHost(): boolean {
  const host = hostname();
  return host !== null && isFinanceHostname(host);
}

/** True when the given hostname is the Insurance Hub for insurance institutions. */
export function isInsuranceHostname(host: string): boolean {
  return INSURANCE_PREFIXES.some((p) => host.startsWith(p));
}

/** True on insurance.beldium.com, insurance.localhost and their staging hosts. */
export function isInsuranceHost(): boolean {
  const host = hostname();
  return host !== null && isInsuranceHostname(host);
}

/** True when the given hostname is the Manufacturing Hub for manufacturing institutions. */
export function isManufacturingHostname(host: string): boolean {
  return MANUFACTURING_PREFIXES.some((p) => host.startsWith(p));
}

/** True on manufacturing.beldium.com, manufacturing.localhost and their staging hosts. */
export function isManufacturingHost(): boolean {
  const host = hostname();
  return host !== null && isManufacturingHostname(host);
}

/** True when the given hostname is the Marketplace Hub for buyer institutions. */
export function isMarketplaceHostname(host: string): boolean {
  return MARKETPLACE_PREFIXES.some((p) => host.startsWith(p));
}

/** True on marketplace.beldium.com, marketplace.localhost and their staging hosts. */
export function isMarketplaceHost(): boolean {
  const host = hostname();
  return host !== null && isMarketplaceHostname(host);
}

/**
 * True on a deployed Beldium host other than the Quality & Control, warehouse
 * operator, processing company, Export Hub, Finance Hub, Insurance Hub and
 * Manufacturing Hub and Marketplace Hub ones. False on
 * localhost and preview URLs, so local work and previews never bounce away.
 */
export function isOtherBeldiumHost(): boolean {
  const host = hostname();
  if (
    !host ||
    isQcHost() ||
    isWarehouseHost() ||
    isProcessingHost() ||
    isExportHost() ||
    isFinanceHost() ||
    isInsuranceHost() ||
    isManufacturingHost() ||
    isMarketplaceHost()
  ) {
    return false;
  }
  return host === "beldium.com" || host.endsWith(".beldium.com");
}

/**
 * True on the compliance site: a deployed Beldium host other than Q&C, or
 * plain localhost in development. False on preview URLs, so they never bounce.
 */
export function isComplianceHost(): boolean {
  const host = hostname();
  return isOtherBeldiumHost() || host === "localhost" || host === "127.0.0.1";
}

/**
 * Full URL of a path on the Quality & Control host. Locally the Q&C site is
 * qualitycontrol.localhost on the same port, which browsers resolve to this
 * machine, so links between the two sites also work in development.
 */
export function qcUrl(path: string): string {
  const configured = import.meta.env["VITE_QC_SITE_URL"] as string | undefined;
  if (configured) return `${configured.replace(/\/$/, "")}${path}`;
  if (typeof window !== "undefined") {
    const { protocol, hostname, port } = window.location;
    if (hostname === "localhost" || hostname === "127.0.0.1") {
      return `${protocol}//qualitycontrol.localhost${port ? `:${port}` : ""}${path}`;
    }
  }
  return `https://${QC_HOST}${path}`;
}

/**
 * Full URL of a path on the compliance site, where regulators above Quality &
 * Control sign in. Locally that is plain localhost on the same port.
 */
export function complianceUrl(path: string): string {
  const configured = import.meta.env["VITE_COMPLIANCE_SITE_URL"] as string | undefined;
  if (configured) return `${configured.replace(/\/$/, "")}${path}`;
  if (typeof window !== "undefined") {
    const { protocol, hostname, port } = window.location;
    if (hostname.endsWith(".localhost")) {
      return `${protocol}//localhost${port ? `:${port}` : ""}${path}`;
    }
  }
  return `https://${COMPLIANCE_HOST}${path}`;
}

/**
 * Full URL of a path on the warehouse operators' site
 * (warehousing.beldium.com). Locally that is warehousing.localhost on the
 * same port.
 */
export function warehouseUrl(path: string): string {
  const configured = import.meta.env["VITE_WAREHOUSE_SITE_URL"] as string | undefined;
  if (configured) return `${configured.replace(/\/$/, "")}${path}`;
  if (typeof window !== "undefined") {
    const { protocol, hostname, port } = window.location;
    if (hostname === "localhost" || hostname === "127.0.0.1" || hostname.endsWith(".localhost")) {
      return `${protocol}//warehousing.localhost${port ? `:${port}` : ""}${path}`;
    }
  }
  return `https://${WAREHOUSE_HOST}${path}`;
}

/**
 * Full URL of a path on the processing companies' site. Locally that is
 * processing.localhost on the same port.
 */
export function processingUrl(path: string): string {
  const configured = import.meta.env["VITE_PROCESSING_SITE_URL"] as string | undefined;
  if (configured) return `${configured.replace(/\/$/, "")}${path}`;
  if (typeof window !== "undefined") {
    const { protocol, hostname, port } = window.location;
    if (hostname === "localhost" || hostname === "127.0.0.1" || hostname.endsWith(".localhost")) {
      return `${protocol}//processing.localhost${port ? `:${port}` : ""}${path}`;
    }
  }
  return `https://${PROCESSING_HOST}${path}`;
}

/** Sends the browser to the processing companies' site, keeping the given path. */
export function goToProcessingHost(path: string): void {
  window.location.replace(processingUrl(path));
}

/**
 * Full URL of a path on the Export Hub. Locally that is export.localhost on the
 * same port.
 */
export function exportUrl(path: string): string {
  const configured = import.meta.env["VITE_EXPORT_SITE_URL"] as string | undefined;
  if (configured) return `${configured.replace(/\/$/, "")}${path}`;
  if (typeof window !== "undefined") {
    const { protocol, hostname, port } = window.location;
    if (hostname === "localhost" || hostname === "127.0.0.1" || hostname.endsWith(".localhost")) {
      return `${protocol}//export.localhost${port ? `:${port}` : ""}${path}`;
    }
  }
  return `https://${EXPORT_HOST}${path}`;
}

/** Sends the browser to the Export Hub, keeping the given path. */
export function goToExportHost(path: string): void {
  window.location.replace(exportUrl(path));
}

/**
 * Full URL of a path on the Finance Hub. Locally that is finance.localhost on
 * the same port.
 */
export function financeUrl(path: string): string {
  const configured = import.meta.env["VITE_FINANCE_SITE_URL"] as string | undefined;
  if (configured) return `${configured.replace(/\/$/, "")}${path}`;
  if (typeof window !== "undefined") {
    const { protocol, hostname, port } = window.location;
    if (hostname === "localhost" || hostname === "127.0.0.1" || hostname.endsWith(".localhost")) {
      return `${protocol}//finance.localhost${port ? `:${port}` : ""}${path}`;
    }
  }
  return `https://${FINANCE_HOST}${path}`;
}

/** Sends the browser to the Finance Hub, keeping the given path. */
export function goToFinanceHost(path: string): void {
  window.location.replace(financeUrl(path));
}

/**
 * Full URL of a path on the Insurance Hub. Locally that is insurance.localhost
 * on the same port.
 */
export function insuranceUrl(path: string): string {
  const configured = import.meta.env["VITE_INSURANCE_SITE_URL"] as string | undefined;
  if (configured) return `${configured.replace(/\/$/, "")}${path}`;
  if (typeof window !== "undefined") {
    const { protocol, hostname, port } = window.location;
    if (hostname === "localhost" || hostname === "127.0.0.1" || hostname.endsWith(".localhost")) {
      return `${protocol}//insurance.localhost${port ? `:${port}` : ""}${path}`;
    }
  }
  return `https://${INSURANCE_HOST}${path}`;
}

/** Sends the browser to the Insurance Hub, keeping the given path. */
export function goToInsuranceHost(path: string): void {
  window.location.replace(insuranceUrl(path));
}

/**
 * Full URL of a path on the Manufacturing Hub. Locally that is
 * manufacturing.localhost on the same port.
 */
export function manufacturingUrl(path: string): string {
  const configured = import.meta.env["VITE_MANUFACTURING_SITE_URL"] as string | undefined;
  if (configured) return `${configured.replace(/\/$/, "")}${path}`;
  if (typeof window !== "undefined") {
    const { protocol, hostname, port } = window.location;
    if (hostname === "localhost" || hostname === "127.0.0.1" || hostname.endsWith(".localhost")) {
      return `${protocol}//manufacturing.localhost${port ? `:${port}` : ""}${path}`;
    }
  }
  return `https://${MANUFACTURING_HOST}${path}`;
}

/** Sends the browser to the Manufacturing Hub, keeping the given path. */
export function goToManufacturingHost(path: string): void {
  window.location.replace(manufacturingUrl(path));
}

/**
 * Full URL of a path on the Marketplace Hub. Locally that is
 * marketplace.localhost on the same port.
 */
export function marketplaceUrl(path: string): string {
  const configured = import.meta.env["VITE_MARKETPLACE_SITE_URL"] as string | undefined;
  if (configured) return `${configured.replace(/\/$/, "")}${path}`;
  if (typeof window !== "undefined") {
    const { protocol, hostname, port } = window.location;
    if (hostname === "localhost" || hostname === "127.0.0.1" || hostname.endsWith(".localhost")) {
      return `${protocol}//marketplace.localhost${port ? `:${port}` : ""}${path}`;
    }
  }
  return `https://${MARKETPLACE_HOST}${path}`;
}

/** Sends the browser to the Marketplace Hub, keeping the given path. */
export function goToMarketplaceHost(path: string): void {
  window.location.replace(marketplaceUrl(path));
}

/** Sends the browser to the warehouse operators' site, keeping the given path. */
export function goToWarehouseHost(path: string): void {
  window.location.replace(warehouseUrl(path));
}

/** Sends the browser to the compliance site, keeping the given path. */
export function goToComplianceHost(path: string): void {
  window.location.replace(complianceUrl(path));
}

/** Sends the browser to the Quality & Control host, keeping the given path. */
export function goToQcHost(path: string): void {
  window.location.replace(qcUrl(path));
}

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
  const beldium = host === "beldium.com" || host.endsWith(".beldium.com");
  if (url.protocol === "https:" && beldium) return url.href;
  const local = host === "localhost" || host.endsWith(".localhost");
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
