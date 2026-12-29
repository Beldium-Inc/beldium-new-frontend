// @lovable.dev/vite-tanstack-config already includes the following: do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { readdirSync } from "node:fs";
import { resolve } from "node:path";
import { loadEnv } from "vite";
import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import {
  DEPLOY_ENVS,
  DEPLOY_TARGETS,
  parseDeployEnv,
  parseDeployTarget,
  pathOfRouteFile,
  targetServesPath,
  type DeployEnv,
  type DeployTarget,
} from "./src/lib/deployment/map";

// CI builds must set VITE_API_URL. Without it the build would fall back to
// localhost, so stop here with a clear message instead.
// A Vercel build without the variable uses the production API, because every
// Vercel project of this app serves a beldium.com site. Setting the variable
// in the Vercel project still wins.
const PRODUCTION_API = "https://api.beldium.com";
let apiUrl =
  process.env["VITE_API_URL"] || loadEnv("production", process.cwd(), "VITE_")["VITE_API_URL"];
// The staging site must never talk to production. A build of the `staging` branch
// has to name the staging API, so a forgotten variable stops the build instead of
// quietly pointing staging at production data (work pack F2, docs/release_checklist.md).
if (process.env["VERCEL_GIT_COMMIT_REF"] === "staging") {
  const origin = (() => {
    try {
      return new URL((apiUrl ?? "").trim()).origin;
    } catch {
      return "";
    }
  })();
  if (!origin || origin === PRODUCTION_API) {
    throw new Error(
      `The staging branch must be built with VITE_API_URL=https://api-staging.beldium.com (got "${apiUrl ?? ""}"). ` +
        "Set it for the staging branch in the Vercel project (Settings, Environment Variables).",
    );
  }
}
if (process.env["VERCEL"] && !apiUrl?.trim()) {
  console.warn(`VITE_API_URL is not set in this Vercel project. Using ${PRODUCTION_API}.`);
  process.env["VITE_API_URL"] = PRODUCTION_API;
  apiUrl = PRODUCTION_API;
}
if (process.env["CI"] && !apiUrl?.trim()) {
  throw new Error(
    "VITE_API_URL is missing. Set it as a CI variable (for example http://localhost:8000 for a test build).",
  );
}

// Which group of sites this build serves (src/lib/deployment/map.ts). A
// production build must name it: guessing could put finance or compliance pages
// on a hub address. `vite dev`, `build:dev` and the Lovable editor are never
// deployed to a Beldium address, so they default to everything.
const isBuild = process.argv.includes("build");
const isDevelopmentBuild = process.argv.some(
  (arg, i, args) =>
    arg === "--mode=development" || (arg === "development" && args[i - 1] === "--mode"),
);
const isLovableSandbox =
  process.env["LOVABLE_SANDBOX"] === "1" || Boolean(process.env["DEV_SERVER__PROJECT_PATH"]);
const mustName = isBuild && !isDevelopmentBuild && !isLovableSandbox;

function deployTarget(): DeployTarget {
  const value = process.env["DEPLOY_TARGET"];
  const target = parseDeployTarget(value);
  if (target) return target;
  if (value?.trim() || mustName) {
    throw new Error(
      `DEPLOY_TARGET is ${value?.trim() ? `"${value}", which is not valid` : "missing"}. ` +
        `Set it to one of: ${DEPLOY_TARGETS.join(", ")}.`,
    );
  }
  return "all";
}

// production refuses every hostname that is not in the map. Vercel's own
// variable is only a convenience: other hosts set DEPLOY_ENV. When neither is
// set a build counts as production, the strictest choice.
function deployEnv(): DeployEnv {
  const value = process.env["DEPLOY_ENV"];
  if (value?.trim()) {
    const env = parseDeployEnv(value);
    if (env) return env;
    throw new Error(`DEPLOY_ENV is "${value}". Set it to one of: ${DEPLOY_ENVS.join(", ")}.`);
  }
  return mustName ? (parseDeployEnv(process.env["VERCEL_ENV"]) ?? "production") : "development";
}

const target = deployTarget();
const env = deployEnv();

// Phase 3 switches, off unless set to "on". Both need the API changes in
// docs/backend-changes-for-leke.md first.
function isOn(name: string): boolean {
  const value = process.env[name]?.trim() ?? "";
  if (value === "" || value === "off") return false;
  if (value === "on") return true;
  throw new Error(`${name} is "${value}". Set it to "on" or "off".`);
}
const apiForwarder = isOn("API_FORWARDER");
const staffStepUp = isOn("STAFF_STEP_UP");
if (apiForwarder && target !== "compliance" && target !== "money") {
  throw new Error(
    `API_FORWARDER=on is only for the compliance and money targets (this is "${target}"). ` +
      "The hubs call the API directly.",
  );
}

// Leave the other groups' pages out of the build, so their code is not even
// downloadable. The route list for a single group is written outside src/, and
// the committed src/routeTree.gen.ts keeps describing every page.
const excluded = readdirSync(resolve("src/routes")).filter((file) => {
  const path = pathOfRouteFile(file);
  return path !== null && !targetServesPath(target, path);
});
const groupRouteTree = target === "all" ? null : resolve(`.tanstack/routeTree.${target}.gen.ts`);
const escapeRegExp = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

export default defineConfig({
  vite: {
    define: {
      __DEPLOY_TARGET__: JSON.stringify(target),
      __DEPLOY_ENV__: JSON.stringify(env),
      __API_FORWARDER__: JSON.stringify(apiForwarder),
      __STAFF_STEP_UP__: JSON.stringify(staffStepUp),
    },
    ...(groupRouteTree
      ? { resolve: { alias: [{ find: "./routeTree.gen", replacement: groupRouteTree }] } }
      : {}),
  },
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
    ...(groupRouteTree
      ? {
          router: {
            generatedRouteTree: groupRouteTree,
            routeFileIgnorePattern: `^(${excluded.map(escapeRegExp).join("|")})$`,
          },
        }
      : {}),
  },
});
