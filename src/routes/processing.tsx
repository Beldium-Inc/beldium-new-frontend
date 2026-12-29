import { requireServedHere } from "@/lib/deployment/route-guard";
import { createFileRoute, Outlet, useNavigate, useRouterState } from "@tanstack/react-router";
import { useEffect } from "react";

import { AppShell } from "@/shared/sectors/processing/AppShell";
import { AppStateProvider, type Role } from "@/shared/sectors/processing/store";
import {
  goToComplianceHost,
  goToProcessingHost,
  isOtherBeldiumHost,
  isProcessingHost,
  keepSideOnItsSite,
} from "@/lib/hosts";
import { useSession } from "@/lib/session";
import { useSignOut } from "@/lib/sign-out";
import { homeFor, roleIn } from "@/lib/verticals";

/** The processing company's own workspace. Everything else under /processing is the desk. */
const PROCESSOR_PREFIX = "/processing/processor";

function onProcessorSide(pathname: string): boolean {
  return pathname === PROCESSOR_PREFIX || pathname.startsWith(`${PROCESSOR_PREFIX}/`);
}

export const Route = createFileRoute("/processing")({
  beforeLoad: requireServedHere,
  head: () => ({
    meta: [
      { title: "Beldium Processing Compliance" },
      {
        name: "description",
        content:
          "Processor onboarding, traceability, incidents and environmental monitoring for Nigerian mineral processing facilities.",
      },
    ],
  }),
  component: ProcessingLayout,
});

function ProcessingLayout() {
  const { session, hydrated } = useSession();
  const signOut = useSignOut();
  const navigate = useNavigate();

  const pathname = useRouterState({ select: (s) => s.location.pathname });

  // Processor pages live on processing.beldium.com, desk, regulator and
  // reviewer activation pages on the compliance site, for everyone.
  useEffect(() => {
    const userSide =
      pathname === "/processing" || pathname === "/processing/" ? null : onProcessorSide(pathname);
    keepSideOnItsSite(userSide, isProcessingHost(), goToProcessingHost);
  }, [pathname]);

  const role = session?.vertical === "processing" ? session.role : null;
  const valid = role !== null && roleIn("processing", role) !== undefined;

  // Processing companies work on processing.beldium.com; the compliance
  // operators and regulators who verify them work on the compliance site. A
  // session on the wrong site is sent across, keeping the path.
  useEffect(() => {
    if (!role) return;
    const { pathname: path, search, hash } = window.location;
    const full = `${path}${search}${hash}`;
    if (role === "processor" && isOtherBeldiumHost()) goToProcessingHost(full);
    else if (role !== "processor" && isProcessingHost()) goToComplianceHost(full);
  }, [role]);

  // The two sides never share screens: a processor is kept to its own
  // workspace, and the desk roles never open the processor workspace.
  const wrongSide =
    valid &&
    pathname !== "/processing" &&
    pathname !== "/processing/" &&
    (role === "processor") !== onProcessorSide(pathname);
  useEffect(() => {
    if (wrongSide && role) navigate({ to: homeFor("processing", role), replace: true });
  }, [wrongSide, role, navigate]);

  useEffect(() => {
    if (hydrated && !valid) navigate({ to: "/signin" });
  }, [hydrated, valid, navigate]);

  if (!hydrated || !valid || wrongSide) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <p className="text-sm text-muted-foreground">
          {!hydrated
            ? "Loading workspace…"
            : valid
              ? "Opening your workspace…"
              : "Redirecting to sign in…"}
        </p>
      </div>
    );
  }

  return (
    // data-vertical scopes this dashboard's theme tokens (see src/styles.css).
    <div data-vertical="processing">
      <AppStateProvider role={role as Role} onSignOut={signOut}>
        <AppShell>
          <Outlet />
        </AppShell>
      </AppStateProvider>
    </div>
  );
}
