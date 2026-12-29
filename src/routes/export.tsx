import { requireServedHere } from "@/lib/deployment/route-guard";
import { createFileRoute, Outlet, useNavigate, useRouterState } from "@tanstack/react-router";
import { useEffect } from "react";

import { StoreProvider } from "@/shared/sectors/export/store";
import type { Role } from "@/shared/sectors/export/mock-data";
import {
  goToComplianceHost,
  goToExportHost,
  isExportHost,
  isOtherBeldiumHost,
  keepSideOnItsSite,
} from "@/lib/hosts";
import { useSession } from "@/lib/session";
import { useSignOut } from "@/lib/sign-out";
import { homeFor, roleIn } from "@/lib/verticals";

export const Route = createFileRoute("/export")({
  beforeLoad: requireServedHere,
  head: () => ({
    meta: [
      { title: "Beldium Export Compliance" },
      {
        name: "description",
        content:
          "Consignment verification, evidence review and export compliance records for Nigerian mineral exports.",
      },
    ],
  }),
  component: ExportLayout,
});

// The exporter workspace (the Export Hub) and the exporter's own record pages.
const EXPORTER_ONLY = /^\/export\/(exporter|dashboard|shipments\/new)(\/|$)/;
// The compliance desk: review queue, exporter register and regulator oversight.
const DESK_ONLY = /^\/export\/(queue|exporters|oversight)(\/|$)/;

/** Where a seat may not go, as the page it is sent to instead, or null. */
function wrongSide(role: string, pathname: string): string | null {
  if (role === "exporter") return DESK_ONLY.test(pathname) ? homeFor("export", role) : null;
  return EXPORTER_ONLY.test(pathname) ? homeFor("export", role) : null;
}

function ExportLayout() {
  const { session, hydrated } = useSession();
  const signOut = useSignOut();
  const navigate = useNavigate();

  const pathname = useRouterState({ select: (s) => s.location.pathname });

  // Exporter pages live on export.beldium.com, desk and regulator pages on the
  // compliance site, for everyone.
  useEffect(() => {
    const userSide = EXPORTER_ONLY.test(pathname) ? true : DESK_ONLY.test(pathname) ? false : null;
    keepSideOnItsSite(userSide, isExportHost(), goToExportHost);
  }, [pathname]);

  const role = session?.vertical === "export" ? session.role : null;
  const valid = role !== null && roleIn("export", role) !== undefined;
  const redirectTo = valid && role ? wrongSide(role, pathname) : null;

  // Exporters work on export.beldium.com (the Export Hub); the compliance
  // operators and regulators who verify them work on the compliance site. A
  // session on the wrong site is sent across, keeping the path.
  useEffect(() => {
    if (!role) return;
    const { pathname: path, search, hash } = window.location;
    const full = `${path}${search}${hash}`;
    if (role === "exporter" && isOtherBeldiumHost()) goToExportHost(full);
    else if (role !== "exporter" && isExportHost()) goToComplianceHost(full);
  }, [role]);

  // Exporters do not see the compliance desk, and the desk does not see the
  // exporter workspace: each is sent to its own home.
  useEffect(() => {
    if (redirectTo) navigate({ to: redirectTo, replace: true });
  }, [redirectTo, navigate]);

  useEffect(() => {
    if (hydrated && !valid) navigate({ to: "/signin" });
  }, [hydrated, valid, navigate]);

  if (!hydrated || !valid || redirectTo) {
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
    <div data-vertical="export">
      <StoreProvider role={role as Role} onSignOut={signOut}>
        <Outlet />
      </StoreProvider>
    </div>
  );
}
