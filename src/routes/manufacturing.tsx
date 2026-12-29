import { requireServedHere } from "@/lib/deployment/route-guard";
import { createFileRoute, Outlet, useNavigate, useRouterState } from "@tanstack/react-router";
import { useEffect } from "react";

import {
  goToComplianceHost,
  goToManufacturingHost,
  isExportHost,
  isFinanceHost,
  isInsuranceHost,
  isManufacturingHost,
  isOtherBeldiumHost,
  isProcessingHost,
  isQcHost,
  isWarehouseHost,
  keepSideOnItsSite,
} from "@/lib/hosts";
import { useSession } from "@/lib/session";
import { roleIn } from "@/lib/verticals";

export const Route = createFileRoute("/manufacturing")({
  beforeLoad: requireServedHere,
  head: () => ({
    meta: [
      { title: "Beldium Manufacturing" },
      {
        name: "description",
        content:
          "Manufacturing eligibility, procurement, production, quality release and dispatch across Beldium's mineral supply chain.",
      },
    ],
  }),
  component: ManufacturingLayout,
});

function ManufacturingLayout() {
  const { session, hydrated } = useSession();
  const navigate = useNavigate();
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  // Institution pages live on manufacturing.beldium.com; compliance
  // professional and regulator pages on the compliance site, for everyone.
  // A manufacturing page opened on another sector's site moves to the
  // compliance site first, keeping the path.
  useEffect(() => {
    if (
      isQcHost() ||
      isWarehouseHost() ||
      isProcessingHost() ||
      isExportHost() ||
      isFinanceHost() ||
      isInsuranceHost()
    ) {
      const { pathname: p, search, hash } = window.location;
      goToComplianceHost(`${p}${search}${hash}`);
      return;
    }
    const userSide = /^\/manufacturing\/operator(\/|$)/.test(pathname)
      ? true
      : /^\/manufacturing\/(partner|regulator)(\/|$)/.test(pathname)
        ? false
        : null;
    keepSideOnItsSite(userSide, isManufacturingHost(), goToManufacturingHost);
  }, [pathname]);

  const role = session?.vertical === "manufacturing" ? session.role : null;
  const valid = role !== null && roleIn("manufacturing", role) !== undefined;

  // Manufacturing institutions work on manufacturing.beldium.com; the
  // manufacturing compliance professionals and regulators work on the
  // compliance site. A session on the wrong site is sent across, keeping the path.
  useEffect(() => {
    if (!role) return;
    const { pathname: p, search, hash } = window.location;
    const path = `${p}${search}${hash}`;
    if (role === "operator" && isOtherBeldiumHost()) goToManufacturingHost(path);
    else if (role !== "operator" && isManufacturingHost()) goToComplianceHost(path);
  }, [role]);

  useEffect(() => {
    if (hydrated && !valid) navigate({ to: "/signin" });
  }, [hydrated, valid, navigate]);

  if (!hydrated || !valid) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <p className="text-sm text-muted-foreground">
          {hydrated ? "Redirecting to sign in…" : "Loading workspace…"}
        </p>
      </div>
    );
  }

  return (
    // data-vertical scopes this dashboard's theme tokens (see src/styles.css).
    // Practice data lives in src/shared/sectors/manufacturing/store.ts and
    // src/verticals/manufacturing/hub/store.ts until the API exists.
    <div data-vertical="manufacturing">
      <Outlet />
    </div>
  );
}
