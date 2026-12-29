// The one place that says which hostname opens which part of Beldium, and
// which deployment serves it. Nothing else may hardcode a hostname, a route
// folder or a deployment target: import it from here.
//
// The same code is deployed three times, each with its own DEPLOY_TARGET:
//   hubs        the sector companies' own sites
//   compliance  the reviewers, regulators and Beldium staff
//   money       finance and insurance institutions
// "all" serves every group. It exists only for local work and for the original
// project while its domains are moved out one at a time.
//
// Keep this file free of imports and of anything that needs a browser, a
// bundler or a hosting provider: the build, the lint rule and the tests read it too.

export const GROUPS = ["hubs", "compliance", "money"] as const;
export type Group = (typeof GROUPS)[number];

export const DEPLOY_TARGETS = [...GROUPS, "all"] as const;
export type DeployTarget = (typeof DEPLOY_TARGETS)[number];

export const DEPLOY_ENVS = ["production", "preview", "development"] as const;
export type DeployEnv = (typeof DEPLOY_ENVS)[number];

export type SiteId =
  | "manufacturing"
  | "processing"
  | "export"
  | "warehouse"
  | "qualitycontrol"
  | "marketplace"
  | "compliance"
  | "finance"
  | "insurance";

export interface Site {
  group: Group;
  /** The public address. */
  host: string;
  /** Older or alternative addresses that open the same site. */
  aliases: readonly string[];
  /** First part of the local address, e.g. finance.localhost. */
  local: string;
  /** Build variable that overrides the address, used by staging. */
  urlVariable: string;
}

export const SITES: Record<SiteId, Site> = {
  manufacturing: {
    group: "hubs",
    host: "manufacturing.beldium.com",
    aliases: [],
    local: "manufacturing",
    urlVariable: "VITE_MANUFACTURING_SITE_URL",
  },
  processing: {
    group: "hubs",
    host: "processing.beldium.com",
    aliases: [],
    local: "processing",
    urlVariable: "VITE_PROCESSING_SITE_URL",
  },
  export: {
    group: "hubs",
    host: "export.beldium.com",
    aliases: [],
    local: "export",
    urlVariable: "VITE_EXPORT_SITE_URL",
  },
  warehouse: {
    group: "hubs",
    host: "warehouse.beldium.com",
    aliases: ["warehousing.beldium.com"],
    local: "warehousing",
    urlVariable: "VITE_WAREHOUSE_SITE_URL",
  },
  qualitycontrol: {
    group: "hubs",
    host: "qualitycontrol.beldium.com",
    aliases: ["qac.beldium.com"],
    local: "qualitycontrol",
    urlVariable: "VITE_QC_SITE_URL",
  },
  marketplace: {
    group: "hubs",
    host: "marketplace.beldium.com",
    aliases: [],
    local: "marketplace",
    urlVariable: "VITE_MARKETPLACE_SITE_URL",
  },
  compliance: {
    group: "compliance",
    host: "compliance.beldium.com",
    aliases: [],
    local: "compliance",
    urlVariable: "VITE_COMPLIANCE_SITE_URL",
  },
  finance: {
    group: "money",
    host: "finance.beldium.com",
    aliases: [],
    local: "finance",
    urlVariable: "VITE_FINANCE_SITE_URL",
  },
  insurance: {
    group: "money",
    host: "insurance.beldium.com",
    aliases: [],
    local: "insurance",
    urlVariable: "VITE_INSURANCE_SITE_URL",
  },
};

export const SITE_IDS = Object.keys(SITES) as SiteId[];
const HUB_SITES = SITE_IDS.filter((id) => SITES[id].group === "hubs");

/** Where a deployment sends its default hosting address, and the site a preview link opens as. */
export const DEFAULT_SITE: Record<DeployTarget, SiteId> = {
  hubs: "manufacturing",
  compliance: "compliance",
  money: "finance",
  all: "compliance",
};

/** Default addresses the hosting provider gives a project. Never a real site. */
const PROVIDER_HOST_SUFFIXES = [".vercel.app"];

export interface Section {
  name: string;
  /** Matched against a normalised path (see `normalisePath`). First match wins. */
  pattern: RegExp;
  sites: readonly SiteId[];
}

const under = (...paths: string[]) => new RegExp(`^(?:${paths.join("|")})(?:/|$)`);

export const SECTIONS: readonly Section[] = [
  // Pages every site has.
  { name: "home", pattern: /^\/$/, sites: SITE_IDS },
  {
    name: "account",
    pattern: under("/signin", "/forgot-password", "/onboarding"),
    sites: SITE_IDS,
  },
  // Public certificate check, reached from QR codes.
  { name: "certificate check", pattern: under("/verify"), sites: [...HUB_SITES, "compliance"] },

  // Compliance only.
  {
    name: "compliance workspaces",
    pattern: under("/mining", "/logistics", "/governance", "/staff", "/transactions"),
    sites: ["compliance"],
  },

  // Finance and insurance: institutions on their own site, reviewers and
  // regulators on compliance. The sector's own index and security pages are on both.
  { name: "finance hub", pattern: under("/finance/operator"), sites: ["finance"] },
  {
    name: "finance compliance",
    pattern: under("/finance/partner", "/finance/regulator"),
    sites: ["compliance"],
  },
  { name: "finance", pattern: under("/finance"), sites: ["finance", "compliance"] },
  { name: "insurance hub", pattern: under("/insurance/operator"), sites: ["insurance"] },
  {
    name: "insurance compliance",
    pattern: under("/insurance/partner", "/insurance/regulator"),
    sites: ["compliance"],
  },
  { name: "insurance", pattern: under("/insurance"), sites: ["insurance", "compliance"] },

  // Hubs, split the same way.
  {
    name: "manufacturing hub",
    pattern: under("/manufacturing/operator"),
    sites: ["manufacturing"],
  },
  {
    name: "manufacturing compliance",
    pattern: under("/manufacturing/partner", "/manufacturing/regulator"),
    sites: ["compliance"],
  },
  {
    name: "manufacturing",
    pattern: under("/manufacturing"),
    sites: ["manufacturing", "compliance"],
  },
  { name: "processing hub", pattern: under("/processing/processor"), sites: ["processing"] },
  { name: "processing", pattern: /^\/processing$/, sites: ["processing", "compliance"] },
  { name: "processing compliance", pattern: under("/processing"), sites: ["compliance"] },
  {
    name: "export hub",
    pattern: under("/export/exporter", "/export/dashboard", "/export/shipments/new"),
    sites: ["export"],
  },
  {
    name: "export compliance",
    pattern: under("/export/queue", "/export/exporters", "/export/oversight"),
    sites: ["compliance"],
  },
  { name: "export", pattern: under("/export"), sites: ["export", "compliance"] },
  { name: "warehouse hub", pattern: under("/warehousing/operator"), sites: ["warehouse"] },
  {
    name: "warehouse compliance",
    pattern: under("/warehousing/partner", "/warehousing/regulator"),
    sites: ["compliance"],
  },
  { name: "warehousing", pattern: under("/warehousing"), sites: ["warehouse", "compliance"] },

  // Buyer institutions work in the marketplace hub, compliance personnel and
  // assessors at the desk. The earlier marketplace workspace is on both sites,
  // and so is Quality & Control, for the regulators above it.
  { name: "marketplace hub", pattern: under("/marketplace/hub"), sites: ["marketplace"] },
  { name: "marketplace desk", pattern: under("/marketplace/desk"), sites: ["compliance"] },
  { name: "quality", pattern: under("/quality"), sites: ["qualitycontrol", "compliance"] },
  { name: "marketplace", pattern: under("/marketplace"), sites: ["marketplace", "compliance"] },
];

/**
 * Which group owns the code in a folder or file. Longest match wins, and
 * anything not listed is shared. The lint rule uses this to stop one group
 * importing another's code. Sector code used by more than one group lives in
 * src/shared/sectors.
 */
export const CODE_OWNERS: Readonly<Record<string, Group>> = {
  "src/verticals/export": "hubs",
  "src/verticals/manufacturing": "hubs",
  "src/verticals/manufacturing/access-screens": "compliance",
  "src/verticals/manufacturing/desk": "compliance",
  "src/verticals/processing": "hubs",
  "src/verticals/processing/compliance": "compliance",
  "src/verticals/warehousing": "hubs",
  "src/verticals/warehousing/practice/reviewer": "compliance",
  "src/verticals/warehousing/practice/use-reviewer": "compliance",
  "src/verticals/warehousing/practice/verification": "compliance",
  "src/verticals/finance": "money",
  "src/verticals/finance/compliance": "compliance",
  "src/verticals/finance/field-editor": "compliance",
  "src/verticals/finance/onboarding": "compliance",
  "src/verticals/insurance": "money",
  "src/verticals/insurance/desk": "compliance",
  "src/verticals/marketplace/hub": "hubs",
  "src/verticals/marketplace/desk": "compliance",
  "src/verticals/governance": "compliance",
  "src/verticals/logistics": "compliance",
  "src/verticals/mining": "compliance",
};

/** The home page picks a landing page per site, so it alone may import from every group. */
export const COMPOSITION_FILES: readonly string[] = ["src/routes/index.tsx"];

// --- lookups ----------------------------------------------------------------

/** The hostname of a Host header: lower case, without the port. */
export function hostnameOf(host: string | null | undefined): string {
  return (host ?? "").trim().toLowerCase().replace(/:\d+$/, "");
}

const STAGING_SUFFIX = ".staging.beldium.com";
const LOCAL_HOSTS = ["localhost", "127.0.0.1", "[::1]"];

export function isLocalHostname(host: string): boolean {
  return LOCAL_HOSTS.includes(host) || host.endsWith(".localhost");
}

/** Any address under beldium.com, including sites this app does not serve. */
export function isBeldiumHostname(host: string): boolean {
  return host === "beldium.com" || host.endsWith(".beldium.com");
}

/** The site a real production hostname opens, by exact match only. */
export function productionSite(host: string): SiteId | null {
  return SITE_IDS.find((id) => SITES[id].host === host || SITES[id].aliases.includes(host)) ?? null;
}

/** As `productionSite`, plus the staging and local addresses. */
export function siteForHostname(host: string): SiteId | null {
  const known = productionSite(host);
  if (known) return known;
  const label = host.endsWith(STAGING_SUFFIX)
    ? host.slice(0, -STAGING_SUFFIX.length)
    : host.endsWith(".localhost")
      ? host.slice(0, -".localhost".length)
      : null;
  if (label === null) return null;
  return (
    SITE_IDS.find(
      (id) =>
        SITES[id].local === label ||
        [SITES[id].host, ...SITES[id].aliases].some((h) => h === `${label}.beldium.com`),
    ) ?? null
  );
}

export function isProviderHostname(host: string): boolean {
  return PROVIDER_HOST_SUFFIXES.some((suffix) => host.endsWith(suffix));
}

/**
 * One spelling per path, so "/Finance//operator/" and "/%66inance/operator"
 * are judged as "/finance/operator". The router ignores case, so this must
 * too. Null for a path that cannot be decoded or that tries to climb.
 */
export function normalisePath(pathname: string): string | null {
  let path: string;
  try {
    path = decodeURIComponent(pathname);
  } catch {
    return null;
  }
  path = path
    .toLowerCase()
    .replace(/\\/g, "/")
    .replace(/\/{2,}/g, "/");
  if (path.split("/").some((part) => part === "." || part === "..")) return null;
  if (path.length > 1) path = path.replace(/\/$/, "");
  return path || "/";
}

export function sectionFor(pathname: string): Section | null {
  const path = normalisePath(pathname);
  return path === null ? null : (SECTIONS.find((s) => s.pattern.test(path)) ?? null);
}

export function groupsFor(section: Section): Group[] {
  return GROUPS.filter((g) => section.sites.some((id) => SITES[id].group === g));
}

export function targetServesGroup(target: DeployTarget, group: Group): boolean {
  return target === "all" || target === group;
}

export function targetServesPath(target: DeployTarget, pathname: string): boolean {
  const section = sectionFor(pathname);
  return section !== null && groupsFor(section).some((g) => targetServesGroup(target, g));
}

/** The path a file in src/routes answers, or null for files that are not pages. */
export function pathOfRouteFile(file: string): string | null {
  const name = file.replace(/\.tsx?$/, "");
  if (name === file || name === "__root") return null;
  const parts = name.split(".").filter((part) => part !== "index");
  return `/${parts.join("/")}`;
}

// --- build settings ---------------------------------------------------------

export function parseDeployTarget(value: string | undefined): DeployTarget | null {
  const target = value?.trim();
  return DEPLOY_TARGETS.find((t) => t === target) ?? null;
}

export function parseDeployEnv(value: string | undefined): DeployEnv | null {
  const env = value?.trim();
  return DEPLOY_ENVS.find((e) => e === env) ?? null;
}
