import { requireServedHere } from "@/lib/deployment/route-guard";
import { createFileRoute, Outlet, useNavigate, useRouterState } from "@tanstack/react-router";
import { useEffect } from "react";

import { DemoProvider } from "@/shared/sectors/marketplace/store";
import type { Role } from "@/shared/sectors/marketplace/demo-data";
import {
  goToComplianceHost,
  goToMarketplaceHost,
  isMarketplaceHost,
  isOtherBeldiumHost,
  keepSideOnItsSite,
} from "@/lib/hosts";
import { useSession } from "@/lib/session";
import { useSignOut } from "@/lib/sign-out";
import { homeFor, roleIn } from "@/lib/verticals";

export const Route = createFileRoute("/marketplace")({
  beforeLoad: requireServedHere,
  head: () => ({
    meta: [
      { title: "Beldium Marketplace" },
      {
        name: "description",
        content:
          "Coordinated mineral procurement, institutional eligibility and purchasing capacity on Beldium.",
      },
    ],
  }),
  component: MarketplaceLayout,
});

// Three workspaces share /marketplace:
//   /marketplace/hub   Marketplace Hub, the buyer institutions' own site
//                      (marketplace.beldium.com), practice data for now.
//   /marketplace/desk  Marketplace Compliance Hub on the compliance site:
//                      Beldium compliance personnel and the financial
//                      institutions that assess purchasing capacity.
//   everything else    the earlier API backed workspace (operator, buyer,
//                      offtaker, OEM), kept as it was.
const HUB = /^\/marketplace\/hub(\/|$)/;
const DESK = /^\/marketplace\/desk(\/|$)/;

/** Which workspaces each seat may open. */
function allowed(role: string, pathname: string): boolean {
  if (HUB.test(pathname)) return role === "institution";
  if (DESK.test(pathname)) return role === "operator" || role === "assessor";
  return role === "operator" || role === "buyer" || role === "offtaker" || role === "oem";
}

function MarketplaceLayout() {
  const { session, hydrated } = useSession();
  const signOut = useSignOut();
  const navigate = useNavigate();
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  // Hub pages live on marketplace.beldium.com, desk pages on the compliance
  // site, for everyone. The earlier workspace stays wherever it is opened.
  useEffect(() => {
    const userSide = HUB.test(pathname) ? true : DESK.test(pathname) ? false : null;
    keepSideOnItsSite(userSide, isMarketplaceHost(), goToMarketplaceHost);
  }, [pathname]);

  const role = session?.vertical === "marketplace" ? session.role : null;
  const valid = role !== null && roleIn("marketplace", role) !== undefined;
  const fits = valid && allowed(role, pathname);

  // Buyer institutions work on marketplace.beldium.com; everyone else on the
  // compliance site. A session on the wrong site is sent across.
  useEffect(() => {
    if (!role) return;
    const { pathname, search, hash } = window.location;
    const path = `${pathname}${search}${hash}`;
    if (role === "institution" && isOtherBeldiumHost()) goToMarketplaceHost(path);
    else if (role !== "institution" && isMarketplaceHost()) goToComplianceHost(path);
  }, [role]);

  useEffect(() => {
    if (!hydrated || !role) {
      if (hydrated) navigate({ to: "/signin" });
      return;
    }
    if (!valid) navigate({ to: "/signin" });
    else if (!fits) navigate({ to: homeFor("marketplace", role), replace: true });
  }, [hydrated, valid, fits, role, navigate]);

  if (!hydrated || !valid || !fits) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <p className="text-sm text-muted-foreground">
          {hydrated ? "Redirecting…" : "Loading workspace…"}
        </p>
      </div>
    );
  }

  // The hub and the desk keep practice data in the browser until the API
  // exists (see src/verticals/marketplace/hub and desk), so they skip the
  // earlier workspace's API provider.
  if (HUB.test(pathname) || DESK.test(pathname)) {
    return (
      // data-vertical scopes this dashboard's theme tokens (see src/styles.css).
      <div data-vertical="marketplace">
        <Outlet />
      </div>
    );
  }

  return (
    <div data-vertical="marketplace">
      <DemoProvider role={role as Role} onSignOut={signOut}>
        <Outlet />
      </DemoProvider>
    </div>
  );
}
