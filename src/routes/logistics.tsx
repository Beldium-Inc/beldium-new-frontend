import { requireServedHere } from "@/lib/deployment/route-guard";
import { createFileRoute, Outlet, useNavigate } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import { useEffect, useState } from "react";

import { AppStateProvider, useApp } from "@/verticals/logistics/store";
import type { Role } from "@/verticals/logistics/mock-data";
import { useSession } from "@/lib/session";
import { useSignOut } from "@/lib/sign-out";
import { homeFor, roleIn } from "@/lib/verticals";
import { rememberOnboardingSector, storedOnboardingRole } from "@/lib/onboarding/store";
import {
  LOGISTICS_FIRM_PENDING_HOME,
  LOGISTICS_FIRM_SEAT,
  fetchAccountSetup,
  isLogisticsComplianceFirm,
  isSetupApproved,
} from "@/lib/onboarding/setup";

export const Route = createFileRoute("/logistics")({
  beforeLoad: requireServedHere,
  head: () => ({
    meta: [
      { title: "Beldium Logistics Compliance" },
      {
        name: "description",
        content:
          "Carrier accreditation, fleet and driver compliance, and movement audit for Nigerian mineral logistics.",
      },
    ],
  }),
  component: LogisticsLayout,
});

function LogisticsLayout() {
  const { session, hydrated } = useSession();
  const signOut = useSignOut();
  const navigate = useNavigate();

  const role = session?.vertical === "logistics" ? session.role : null;
  const valid = role !== null && roleIn("logistics", role) !== undefined;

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
    <div data-vertical="logistics">
      <AppStateProvider role={role as Role} onSignOut={signOut}>
        {role === "partner" ? <PartnerOutlet /> : <Outlet />}
      </AppStateProvider>
    </div>
  );
}

/** Every partner page reads the signed-in company, so it has to be there first. */
function PartnerOutlet() {
  const { myCompany, isLoading, error } = useApp();
  const { signIn } = useSession();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [setupFailed, setSetupFailed] = useState(false);
  // A partner account with no company has nothing to open here. A failed
  // request is not the same as "no company", so an error keeps the screen
  // below instead.
  const needsRegistration = !isLoading && !myCompany && !error;

  useEffect(() => {
    if (!needsRegistration) return;
    let cancelled = false;
    setSetupFailed(false);
    // Ask the API what this account registered before sending it anywhere.
    fetchAccountSetup(queryClient)
      .then((setup) => {
        if (cancelled) return;
        // A compliance firm never registers a haulage company: it waits on its
        // pending review dashboard, then works the review desk once approved.
        if (isLogisticsComplianceFirm(setup)) {
          if (isSetupApproved(setup)) {
            signIn("logistics", LOGISTICS_FIRM_SEAT);
            navigate({ to: homeFor("logistics", LOGISTICS_FIRM_SEAT), replace: true });
          } else {
            rememberOnboardingSector("logistics");
            navigate({ to: LOGISTICS_FIRM_PENDING_HOME, replace: true });
          }
          return;
        }
        // No compliance application: a haulage company that has not
        // registered yet, unless this device remembers a compliance signup.
        navigate({
          to: "/onboarding/application",
          search: storedOnboardingRole() === "compliance-org" ? {} : { flow: "logistics-company" },
          replace: true,
        });
      })
      // Never guess on a failed check: a wrong guess is what sent compliance
      // firms to the company form.
      .catch(() => {
        if (!cancelled) setSetupFailed(true);
      });
    return () => {
      cancelled = true;
    };
  }, [needsRegistration, navigate, queryClient, signIn]);

  if (myCompany) return <Outlet />;
  const failed = Boolean(error) || setupFailed;
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-3 bg-background">
      <p className="text-sm text-muted-foreground">
        {failed
          ? "This workspace could not be loaded. Please try again."
          : isLoading
            ? "Loading workspace…"
            : "Checking your registration…"}
      </p>
      {failed && (
        <button
          type="button"
          className="text-sm font-medium underline underline-offset-4"
          onClick={() => window.location.reload()}
        >
          Try again
        </button>
      )}
    </div>
  );
}
