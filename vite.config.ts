// @lovable.dev/vite-tanstack-config already includes the following: do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { loadEnv } from "vite";
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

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

export default defineConfig({
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
  },
});
