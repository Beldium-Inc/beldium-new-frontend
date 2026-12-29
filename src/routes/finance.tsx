import { requireServedHere } from "@/lib/deployment/route-guard";
import { createFileRoute, Outlet, useNavigate, useRouterState } from "@tanstack/react-router";
import { useEffect } from "react";

import { BeldiumProvider } from "@/shared/sectors/finance/store";
import { BeldiumWorkspaceProvider } from "@/shared/sectors/finance/workspace";
import {
  goToComplianceHost,
  goToFinanceHost,
  isFinanceHost,
  isOtherBeldiumHost,
  keepSideOnItsSite,
} from "@/lib/hosts";
import { useSession } from "@/lib/session";
import { roleIn } from "@/lib/verticals";

export const Route = createFileRoute("/finance")({
  beforeLoad: requireServedHere,
  head: () => ({
    meta: [
      { title: "Beldium Finance" },
      {
        name: "description",
        content:
          "Financing institution verification, conditions and mineral transaction finance on Beldium.",
      },
    ],
  }),
  component: FinanceLayout,
});

function FinanceLayout() {
  const { session, hydrated } = useSession();
  const navigate = useNavigate();
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  // Institution pages live on finance.beldium.com, partner and regulator pages
  // on the compliance site, for everyone.
  useEffect(() => {
    const userSide = /^\/finance\/operator(\/|$)/.test(pathname)
      ? true
      : /^\/finance\/(partner|regulator)(\/|$)/.test(pathname)
        ? false
        : null;
    keepSideOnItsSite(userSide, isFinanceHost(), goToFinanceHost);
  }, [pathname]);

  const role = session?.vertical === "finance" ? session.role : null;
  const valid = role !== null && roleIn("finance", role) !== undefined;

  // Financing institutions work on finance.beldium.com; the finance compliance
  // partners and regulators who verify them work on the compliance site. A
  // session on the wrong site is sent across, keeping the path.
  useEffect(() => {
    if (!role) return;
    const { pathname, search, hash } = window.location;
    const path = `${pathname}${search}${hash}`;
    if (role === "operator" && isOtherBeldiumHost()) goToFinanceHost(path);
    else if (role !== "operator" && isFinanceHost()) goToComplianceHost(path);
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
    // Both providers hold practice data in this tab until the finance API exists.
    <div data-vertical="finance">
      <BeldiumProvider>
        <BeldiumWorkspaceProvider>
          <Outlet />
        </BeldiumWorkspaceProvider>
      </BeldiumProvider>
    </div>
  );
}
