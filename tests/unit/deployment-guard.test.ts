import { describe, expect, test } from "bun:test";
import { readFileSync, readdirSync } from "node:fs";
import { resolve } from "node:path";

import { judge } from "../../src/lib/deployment/guard";
import {
  GROUPS,
  SITES,
  groupsFor,
  pathOfRouteFile,
  sectionFor,
  targetServesPath,
  type DeployEnv,
  type DeployTarget,
} from "../../src/lib/deployment/map";
import {
  ALL_HOSTS,
  COMMON_PAGES,
  DISGUISED_PATHS,
  HOME,
  HOSTS,
  MAIN_ADDRESS,
  PAGES,
  REFUSED_HOSTS,
} from "../expected";

const ROUTES = resolve(import.meta.dir, "../../src/routes");
const routeFiles = readdirSync(ROUTES).filter((file) => pathOfRouteFile(file) !== null);

const verdict = (
  host: string | null,
  pathname: string,
  target: DeployTarget,
  env: DeployEnv = "production",
) => judge({ host, pathname, target, env }).kind;

describe("the map", () => {
  test("lists exactly the expected addresses in each group", () => {
    for (const group of GROUPS) {
      const listed = Object.values(SITES)
        .filter((site) => site.group === group)
        .flatMap((site) => [site.host, ...site.aliases]);
      expect(listed.sort()).toEqual([...HOSTS[group]].sort());
    }
  });

  test("links to the address each site really uses", () => {
    const hosts = Object.fromEntries(Object.entries(SITES).map(([id, site]) => [id, site.host]));
    expect(hosts).toEqual(MAIN_ADDRESS);
  });

  test("covers every page in src/routes", () => {
    const unlisted = routeFiles.filter((file) => !sectionFor(pathOfRouteFile(file) ?? ""));
    expect(unlisted).toEqual([]);
  });
});

describe.each([...GROUPS])("the %s deployment", (target) => {
  test("opens each of its pages only on the right address", () => {
    for (const host of HOSTS[target]) {
      for (const page of COMMON_PAGES)
        expect([host, page, verdict(host, page, target)]).toEqual([host, page, "allow"]);
      for (const [page, hosts] of Object.entries(PAGES)) {
        const want = hosts.includes(host) ? "allow" : "not-found";
        expect([host, page, verdict(host, page, target)]).toEqual([host, page, want]);
      }
    }
  });

  test("refuses the other groups' addresses", () => {
    for (const host of ALL_HOSTS.filter((h) => !HOSTS[target].includes(h)))
      expect([host, verdict(host, "/signin", target)]).toEqual([host, "refuse"]);
  });

  test("refuses unknown and missing addresses", () => {
    for (const host of [...REFUSED_HOSTS, "", null])
      expect([host, verdict(host, "/signin", target)]).toEqual([host, "refuse"]);
  });

  test("sees through unusual spellings of another group's page", () => {
    for (const path of DISGUISED_PATHS[target].map((p) => p.split("?")[0] ?? ""))
      expect([path, verdict(HOME[target], path, target)]).toEqual([path, "not-found"]);
  });

  test("sends the default hosting address to a real one, and never off the site", () => {
    const go = (pathname: string, search = "") => {
      const result = judge({
        host: "some-project.vercel.app",
        pathname,
        search,
        target,
        env: "production",
      });
      return result.kind === "redirect" ? result.location : result.kind;
    };
    expect(go("/signin", "?a=1")).toBe(`https://${HOME[target]}/signin?a=1`);
    for (const path of ["//evil.example/x", "/\\evil.example", "/https://evil.example"])
      expect(new URL(go(path)).host).toBe(HOME[target]);
  });

  test("previews and local work open its own pages on any address, and nothing else", () => {
    for (const env of ["preview", "development"] as const) {
      for (const host of ["some-branch.vercel.app", "localhost", "127.0.0.1"]) {
        for (const [page, hosts] of Object.entries(PAGES)) {
          const own = hosts.some((h) => HOSTS[target].includes(h));
          expect([page, verdict(host, page, target, env)]).toEqual([
            page,
            own ? "allow" : "not-found",
          ]);
        }
      }
    }
  });
});

test("the original single project keeps opening everything until its domains have moved", () => {
  for (const host of ALL_HOSTS)
    for (const page of [...COMMON_PAGES, ...Object.keys(PAGES)])
      expect([host, page, verdict(host, page, "all")]).toEqual([host, page, "allow"]);
});

test("every page that belongs to one group has a guarded layout or its own guard", () => {
  const unguarded = routeFiles.filter((file) => {
    const section = sectionFor(pathOfRouteFile(file) ?? "");
    if (!section || groupsFor(section).length === GROUPS.length) return false;
    const parts = file.replace(/\.tsx$/, "").split(".");
    return !parts.some((_, i) => {
      try {
        const source = readFileSync(
          resolve(ROUTES, `${parts.slice(0, i + 1).join(".")}.tsx`),
          "utf8",
        );
        return /beforeLoad[\s\S]*requireServedHere|requireServedHere\(/.test(source);
      } catch {
        return false;
      }
    });
  });
  expect(unguarded).toEqual([]);
});

test("the root route checks every page", () => {
  expect(readFileSync(resolve(ROUTES, "__root.tsx"), "utf8")).toMatch(/beforeLoad: guardEveryPage/);
});

test("no page is served by a target that should not have it", () => {
  for (const [page, hosts] of Object.entries(PAGES))
    for (const target of GROUPS)
      expect([page, target, targetServesPath(target, page)]).toEqual([
        page,
        target,
        hosts.some((h) => HOSTS[target].includes(h)),
      ]);
});
