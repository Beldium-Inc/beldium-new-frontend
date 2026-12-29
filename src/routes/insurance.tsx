import { requireServedHere } from "@/lib/deployment/route-guard";
import { createFileRoute, Outlet, useNavigate, useRouterState } from "@tanstack/react-router";
import { useEffect } from "react";

import {
  goToComplianceHost,
  goToInsuranceHost,
  isInsuranceHost,
  isOtherBeldiumHost,
  keepSideOnItsSite,
} from "@/lib/hosts";
import { useSession } from "@/lib/session";
import { roleIn } from "@/lib/verticals";

export const Route = createFileRoute("/insurance")({
  beforeLoad: requireServedHere,
  head: () => ({
    meta: [
      { title: "Beldium Insurance" },
      {
        name: "description",
        content: "Insurance institution eligibility, underwriting, coverage and claims on Beldium.",
      },
    ],
  }),
  component: InsuranceLayout,
});

function InsuranceLayout() {
  const { session, hydrated } = useSession();
  const navigate = useNavigate();
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  // Institution pages live on insurance.beldium.com, partner and regulator pages
  // on the compliance site, for everyone.
  useEffect(() => {
    const userSide = /^\/insurance\/operator(\/|$)/.test(pathname)
      ? true
      : /^\/insurance\/(partner|regulator)(\/|$)/.test(pathname)
        ? false
        : null;
    keepSideOnItsSite(userSide, isInsuranceHost(), goToInsuranceHost);
  }, [pathname]);

  const role = session?.vertical === "insurance" ? session.role : null;
  const valid = role !== null && roleIn("insurance", role) !== undefined;

  // Insurance institutions work on insurance.beldium.com; the insurance
  // compliance reviewers and regulators work on the compliance site. A
  // session on the wrong site is sent across, keeping the path.
  useEffect(() => {
    if (!role) return;
    const { pathname, search, hash } = window.location;
    const path = `${pathname}${search}${hash}`;
    if (role === "operator" && isOtherBeldiumHost()) goToInsuranceHost(path);
    else if (role !== "operator" && isInsuranceHost()) goToComplianceHost(path);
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
    // Practice data lives in src/shared/sectors/insurance/store.ts until the API exists.
    <div data-vertical="insurance">
      <Outlet />
    </div>
  );
}
