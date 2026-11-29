import { createFileRoute, Outlet, useNavigate } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import { useEffect } from "react";

import { AppStateProvider, useApp } from "@/verticals/logistics/store";
import type { Role } from "@/verticals/logistics/mock-data";
import { useSession } from "@/lib/session";
import { useSignOut } from "@/lib/sign-out";
import { roleIn } from "@/lib/verticals";
import { storedOnboardingRole } from "@/lib/onboarding/store";
import { fetchAccountSetup } from "@/lib/onboarding/setup";

export const Route = createFileRoute("/logistics")({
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
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  // A partner account with no company yet has nothing to open here: take it
  // straight to the company registration. A failed request is not the same as
  // "no company", so an error keeps the screen below instead.
  const needsRegistration = !isLoading && !myCompany && !error;

  useEffect(() => {
    if (!needsRegistration) return;
    // Ask the account what it actually registered. A compliance firm with its
    // own application goes to where that application stands (a pending review
    // dashboard once submitted); only an account with no compliance application
    // is sent to the registration form.
    const toRegistration = () =>
      navigate({
        to: "/onboarding/application",
        search: storedOnboardingRole() === "compliance-org" ? {} : { flow: "logistics-company" },
        replace: true,
      });
    fetchAccountSetup(queryClient)
      .then((setup) => {
        if (setup.application) navigate({ to: setup.resumeTo, replace: true });
        else toRegistration();
      })
      .catch(toRegistration);
  }, [needsRegistration, navigate, queryClient]);

  if (myCompany) return <Outlet />;
  return (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <p className="text-sm text-muted-foreground">
        {isLoading
          ? "Loading workspace…"
          : needsRegistration
            ? "Opening company registration…"
            : "This workspace could not be loaded. Please try again."}
      </p>
    </div>
  );
}
