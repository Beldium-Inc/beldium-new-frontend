import { siteForHostname, type SiteId } from "@/lib/deployment/map";
import { currentHostname } from "@/lib/deployment/route-guard";

// Route `head()` runs on the server for the first page load and in the browser
// after that, so the host is read from wherever it is running. Reading it on
// the server is what keeps the first tab title right, before any script.
const SITE_NAMES: Partial<Record<SiteId, string>> = {
  qualitycontrol: "Beldium Quality & Control",
  warehouse: "Beldium Warehouse Operators",
  processing: "Beldium Processing",
  export: "Beldium Export Hub",
  finance: "Beldium Finance Hub",
  insurance: "Beldium Insurance Hub",
  manufacturing: "Beldium Manufacturing Hub",
  marketplace: "Beldium Marketplace",
};

/**
 * A page title for the site the person is on. The pages shared by every site
 * (home, sign-in, onboarding) are titled for the compliance site; on the other
 * sites they carry that site's name.
 */
export function siteTitle(title: string): string {
  const site = siteForHostname(currentHostname());
  const name = site ? SITE_NAMES[site] : undefined;
  return name ? title.replace(/Beldium Compliance( Platform)?/, () => name) : title;
}
