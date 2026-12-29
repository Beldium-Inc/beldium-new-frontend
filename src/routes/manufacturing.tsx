import { createFileRoute, Outlet, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";

import {
  goToComplianceHost,
  isExportHost,
  isFinanceHost,
  isProcessingHost,
  isQcHost,
  isWarehouseHost,
} from "@/lib/hosts";
import { useSession } from "@/lib/session";
import { roleIn } from "@/lib/verticals";

export const Route = createFileRoute("/manufacturing")({
  head: () => ({
    meta: [
      { title: "Beldium Manufacturing Compliance" },
      {
        name: "description",
        content:
          "Independent industrial assurance and manufacturing eligibility across Beldium's mineral supply chain.",
      },
    ],
  }),
  component: ManufacturingLayout,
});

function ManufacturingLayout() {
  const { session, hydrated } = useSession();
  const navigate = useNavigate();

  // Every manufacturing page so far is a compliance page (the reviewers and
  // the regulators), so it belongs on the compliance site. Opened on another
  // sector's site, it moves across, keeping the path. The Manufacturing Hub
  // for manufacturers will get its own site and an operator seat later.
  useEffect(() => {
    if (
      isQcHost() ||
      isWarehouseHost() ||
      isProcessingHost() ||
      isExportHost() ||
      isFinanceHost()
    ) {
      const { pathname, search, hash } = window.location;
      goToComplianceHost(`${pathname}${search}${hash}`);
    }
  }, []);

  const role = session?.vertical === "manufacturing" ? session.role : null;
  const valid = role !== null && roleIn("manufacturing", role) !== undefined;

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
    // Practice data lives in src/verticals/manufacturing/store.ts until the API exists.
    <div data-vertical="manufacturing">
      <Outlet />
    </div>
  );
}
