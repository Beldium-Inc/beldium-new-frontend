import {
  DEFAULT_SITE,
  SITES,
  hostnameOf,
  isProviderHostname,
  productionSite,
  sectionFor,
  targetServesGroup,
  targetServesPath,
  type DeployEnv,
  type DeployTarget,
} from "./map";

export type Verdict =
  | { kind: "allow" }
  /** Not a page of this deployment or of this site. */
  | { kind: "not-found" }
  /** Not an address this deployment answers to. */
  | { kind: "refuse" }
  /** The provider's default address: go to the real one. */
  | { kind: "redirect"; location: string };

const ALLOW: Verdict = { kind: "allow" };
const NOT_FOUND: Verdict = { kind: "not-found" };

/**
 * May this deployment answer this request? The same answer is asked for three
 * times (server entry, request middleware, route), so no single one of them is
 * the only guard.
 *
 * Production answers only to its own exact hostnames, and each hostname opens
 * only its own sections. Previews and local work open every section of their
 * target on any address. "all" keeps today's behaviour, where the pages
 * themselves move people to the right site.
 */
export function judge(input: {
  host: string | null | undefined;
  pathname: string;
  search?: string;
  target: DeployTarget;
  env: DeployEnv;
}): Verdict {
  const { pathname, target, env } = input;
  const host = hostnameOf(input.host);

  if (env === "production") {
    if (isProviderHostname(host)) {
      const home = SITES[DEFAULT_SITE[target]].host;
      const path = targetServesPath(target, pathname) ? `${pathname}${input.search ?? ""}` : "/";
      // A path of "//elsewhere.example" would leave the site, so slashes are collapsed.
      return { kind: "redirect", location: `https://${home}${path.replace(/^[/\\]+/, "/")}` };
    }
    const site = productionSite(host);
    if (!site || !targetServesGroup(target, SITES[site].group)) return { kind: "refuse" };
    const section = sectionFor(pathname);
    if (!section) return NOT_FOUND;
    return target === "all" || section.sites.includes(site) ? ALLOW : NOT_FOUND;
  }

  return targetServesPath(target, pathname) ? ALLOW : NOT_FOUND;
}
