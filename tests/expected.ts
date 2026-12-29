// What each address should open, written out by hand on purpose. It repeats
// src/lib/deployment/map.ts so that a mistake in the map fails a test instead
// of quietly changing what the tests expect.
import type { DeployTarget, Group, SiteId } from "../src/lib/deployment/map";

export const HOSTS: Record<Group, readonly string[]> = {
  hubs: [
    "manufacturing.beldium.com",
    "processing.beldium.com",
    "export.beldium.com",
    "warehouse.beldium.com",
    "warehousing.beldium.com",
    "qualitycontrol.beldium.com",
    "qac.beldium.com",
    "marketplace.beldium.com",
  ],
  compliance: ["compliance.beldium.com"],
  money: ["finance.beldium.com", "insurance.beldium.com"],
};
export const ALL_HOSTS = Object.values(HOSTS).flat();

/** The address links go to, per site. Each must be the one people really use. */
export const MAIN_ADDRESS: Record<SiteId, string> = {
  manufacturing: "manufacturing.beldium.com",
  processing: "processing.beldium.com",
  export: "export.beldium.com",
  warehouse: "warehousing.beldium.com",
  qualitycontrol: "qualitycontrol.beldium.com",
  marketplace: "marketplace.beldium.com",
  compliance: "compliance.beldium.com",
  finance: "finance.beldium.com",
  insurance: "insurance.beldium.com",
};

/** Where a deployment's default hosting address leads. */
export const HOME: Record<Group, string> = {
  hubs: "manufacturing.beldium.com",
  compliance: "compliance.beldium.com",
  money: "finance.beldium.com",
};

/** Pages every address has. */
export const COMMON_PAGES = ["/", "/signin", "/forgot-password", "/onboarding/sector"];

/** Internal pages, and the only addresses that open them. */
export const PAGES: Record<string, readonly string[]> = {
  "/manufacturing/operator": ["manufacturing.beldium.com"],
  "/processing/processor": ["processing.beldium.com"],
  "/export/exporter": ["export.beldium.com"],
  "/warehousing/operator": ["warehouse.beldium.com", "warehousing.beldium.com"],
  "/marketplace/hub": ["marketplace.beldium.com"],
  "/quality/dashboard": ["qualitycontrol.beldium.com", "qac.beldium.com", "compliance.beldium.com"],

  "/finance/operator": ["finance.beldium.com"],
  "/insurance/operator": ["insurance.beldium.com"],

  "/finance/partner": ["compliance.beldium.com"],
  "/finance/regulator": ["compliance.beldium.com"],
  "/insurance/partner": ["compliance.beldium.com"],
  "/insurance/regulator": ["compliance.beldium.com"],
  "/manufacturing/partner": ["compliance.beldium.com"],
  "/manufacturing/regulator": ["compliance.beldium.com"],
  "/processing/dashboard": ["compliance.beldium.com"],
  "/export/queue": ["compliance.beldium.com"],
  "/export/oversight": ["compliance.beldium.com"],
  "/warehousing/partner": ["compliance.beldium.com"],
  "/warehousing/regulator": ["compliance.beldium.com"],
  "/marketplace/desk": ["compliance.beldium.com"],
  "/mining/dashboard": ["compliance.beldium.com"],
  "/logistics/operator": ["compliance.beldium.com"],
  "/governance/dashboard": ["compliance.beldium.com"],
  "/staff/compliance-vetting": ["compliance.beldium.com"],
  "/transactions": ["compliance.beldium.com"],
};

/** Hostnames that look right but are not ours, or are ours but served elsewhere. */
export const REFUSED_HOSTS = [
  "evil.example.com",
  "finance.evil.example",
  "finance.beldium.com.evil.example",
  "evilfinance.beldium.com",
  "finance.beldium.com.",
  "new.beldium.com",
  "miners.beldium.com",
  "logistics.beldium.com",
  "finance.staging.beldium.com",
  "finance.localhost",
  "localhost",
  "10.0.0.4",
];

/** Another group's page, reached by an unusual spelling, per target. */
export const DISGUISED_PATHS: Record<Group, readonly string[]> = {
  hubs: spellings("/finance/operator"),
  compliance: spellings("/finance/operator"),
  money: spellings("/finance/partner"),
};

function spellings(path: string): string[] {
  return [
    path.toUpperCase(),
    `/${path}`,
    `${path}/`,
    path.replace("/f", "/%66"),
    path.replace(/\/(\w+)$/, "%2F$1"),
    path.replace("/finance", "/signin/../finance"),
    `/signin/%2e%2e${path}`,
    `${path}?next=/signin`,
  ];
}

export const servesGroup = (target: DeployTarget, group: Group) =>
  target === "all" || target === group;
