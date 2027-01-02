import { createFileRoute, Navigate, useNavigate } from "@tanstack/react-router";
import * as React from "react";
import { Loader2 } from "lucide-react";
import { AuthShell } from "@/components/onboarding/ui";
import { useApplicationContext } from "@/lib/onboarding/application";
import { ParticipantApplicationFlow } from "@/components/onboarding/ParticipantApplicationFlow";
import { RegulatorAccessRequest } from "@/components/onboarding/RegulatorAccessRequest";
import { IndependentQualityApplicationFlow } from "@/components/onboarding/IndependentQualityApplicationFlow";
import { LogisticsCompanyApplicationFlow } from "@/components/onboarding/LogisticsCompanyApplicationFlow";
import { OrgApplicationFlow } from "@/components/onboarding/OrgApplicationFlow";
import { IndependentReviewerApplicationFlow } from "@/components/onboarding/IndependentReviewerApplicationFlow";
import { QualityOrgApplicationFlow } from "@/components/onboarding/QualityOrgApplicationFlow";
import { QualityProfessionalApplicationFlow } from "@/components/onboarding/QualityProfessionalApplicationFlow";
import { reviewerSector } from "@/lib/onboarding/independent-reviewer";
import { useOnboarding } from "@/lib/onboarding/store";
import { useSession } from "@/lib/session";
import { siteTitle } from "@/lib/site-title";
import { isMarketplaceHost } from "@/lib/hosts";

export const Route = createFileRoute("/onboarding/application")({
  component: ApplicationPage,
  validateSearch: (
    search: Record<string, unknown>,
  ): { step?: "documents"; flow?: "logistics-company" } => ({
    ...(search["step"] === "documents" ? { step: "documents" as const } : {}),
    ...(search["flow"] === "logistics-company" ? { flow: "logistics-company" as const } : {}),
  }),
  head: () => ({
    meta: [
      { title: siteTitle("Compliance Application | Beldium Compliance") },
      {
        name: "description",
        content:
          "Complete your Beldium compliance application: organisation details, services, credentials, personnel and declarations.",
      },
      { property: "og:title", content: siteTitle("Compliance Application | Beldium Compliance") },
      {
        property: "og:description",
        content: "Register as an approved Beldium compliance partner or professional.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
});

function ApplicationPage() {
  const { role, sector } = useOnboarding();
  const { step, flow } = Route.useSearch();
  if (flow === "logistics-company" || role === "logistics-company")
    return (
      <LogisticsCompanyGate
        fromLink={flow === "logistics-company"}
        startAtDocuments={step === "documents"}
      />
    );
  if (sector === "finance") return <FinanceApplicationHandoff role={role} />;
  if (sector === "insurance" && (role === "participant" || role === "participant-member"))
    return <InsuranceApplicationHandoff joining={role === "participant-member"} />;
  if (sector === "manufacturing" && (role === "participant" || role === "participant-member"))
    return <ManufacturingApplicationHandoff joining={role === "participant-member"} />;
  if (
    sector === "marketplace" &&
    isMarketplaceHost() &&
    (role === "participant" || role === "participant-member")
  )
    return <MarketplaceApplicationHandoff joining={role === "participant-member"} />;
  if (role === "independent") {
    if (sector === "quality") return <IndependentQualityApplicationFlow />;
    const reviews = reviewerSector(sector);
    // No other sector takes individuals, so let them choose again.
    if (!reviews) return <Navigate to="/onboarding/role" replace />;
    return <IndependentReviewerApplicationFlow sector={reviews} />;
  }
  // Regulators ask for read-only access (BE-O5). An officer has no application:
  // they join their agency with its code, and its administrator approves them.
  if (role === "regulator-org") return <RegulatorAccessRequest />;
  if (role === "regulator-officer") return <Navigate to="/onboarding/join" replace />;
  if (role === "participant") return <ParticipantApplicationFlow />;
  if (sector === "quality") {
    if (role === "compliance-officer" || role === "laboratory-analyst")
      return <QualityProfessionalApplicationFlow />;
    return <QualityOrgApplicationFlow />;
  }
  return <OrgApplicationFlow startAtDocuments={step === "documents"} />;
}

/**
 * The haulage company form is only for haulage companies. An account that
 * already holds a compliance application on another kind of organisation (a
 * compliance firm, however it got here) goes to its onboarding dashboard, or
 * to its own application when it came from there to update it.
 */
function LogisticsCompanyGate({
  fromLink,
  startAtDocuments,
}: {
  fromLink: boolean;
  startAtDocuments: boolean;
}) {
  const { organisation, application, loading } = useApplicationContext();
  if (loading) {
    return (
      <AuthShell eyebrow="Logistics Application" title="Loading your application" width="lg">
        <p className="flex items-center gap-2 text-sm text-muted-foreground">
          <Loader2 className="size-4 animate-spin" /> Reading what you have saved so far.
        </p>
      </AuthShell>
    );
  }
  if (application && organisation?.organisation_type !== "logistics_company") {
    // A device that remembers a haulage signup must not hide the firm's own
    // application (the dashboard's "Update application" lands here).
    return fromLink ? (
      <Navigate to="/onboarding/dashboard" replace />
    ) : (
      <OrgApplicationFlow startAtDocuments={startAtDocuments} />
    );
  }
  return <LogisticsCompanyApplicationFlow />;
}

/**
 * The finance sector has no application API yet (see the finance back end
 * needs list for Leke), so a verified account is opened on its finance seat
 * and fills in its application inside the finance workspace, where the draft
 * is held in the browser until that API exists.
 */
function FinanceApplicationHandoff({ role }: { role: string | null }) {
  const { signIn } = useSession();
  const navigate = useNavigate();
  const seat = role === "participant" ? "operator" : "partner";
  React.useEffect(() => {
    signIn("finance", seat);
    navigate({
      to: seat === "operator" ? "/finance/operator/onboarding" : "/finance/partner/onboarding",
      replace: true,
    });
  }, [seat, signIn, navigate]);
  return (
    <AuthShell eyebrow="Finance Application" title="Opening your application" width="lg">
      <p className="flex items-center gap-2 text-sm text-muted-foreground">
        <Loader2 className="size-4 animate-spin" /> Taking you to your finance workspace.
      </p>
    </AuthShell>
  );
}

/**
 * The institutional buyer application (IBAR) has no API yet (see the
 * marketplace back end list for Leke, from item 123), so a verified buyer
 * institution account on marketplace.beldium.com is opened on its institution
 * seat and fills in its application inside the Marketplace Hub, where the
 * draft is held in the browser until that API exists.
 */
function MarketplaceApplicationHandoff({ joining }: { joining: boolean }) {
  const { signIn } = useSession();
  const navigate = useNavigate();
  React.useEffect(() => {
    signIn("marketplace", "institution");
    navigate({ to: "/marketplace/hub/application", replace: true });
  }, [joining, signIn, navigate]);
  return (
    <AuthShell eyebrow="Buyer Application" title="Opening your application" width="lg">
      <p className="flex items-center gap-2 text-sm text-muted-foreground">
        <Loader2 className="size-4 animate-spin" /> Taking you to the Marketplace.
      </p>
    </AuthShell>
  );
}

/**
 * The insurance sector has no application API yet (see the insurance back end
 * list for Leke, items 66 to 69), so a verified institution account is opened
 * on its insurance seat and fills in its application inside the Insurance Hub,
 * where the draft is held in the browser until that API exists.
 */
function InsuranceApplicationHandoff({ joining }: { joining: boolean }) {
  const { signIn } = useSession();
  const navigate = useNavigate();
  React.useEffect(() => {
    signIn("insurance", "operator");
    navigate({
      to: joining ? "/insurance/operator" : "/insurance/operator/application",
      replace: true,
    });
  }, [joining, signIn, navigate]);
  return (
    <AuthShell eyebrow="Insurance Application" title="Opening your application" width="lg">
      <p className="flex items-center gap-2 text-sm text-muted-foreground">
        <Loader2 className="size-4 animate-spin" /> Taking you to the Insurance Hub.
      </p>
    </AuthShell>
  );
}

/**
 * The Manufacturing Hub has no application API yet (see the manufacturing back
 * end list for Leke, items 109 onwards), so a verified institution account is
 * opened on its manufacturing seat and fills in its 18 stage application inside
 * the hub, where the draft is held in the browser until that API exists.
 */
function ManufacturingApplicationHandoff({ joining }: { joining: boolean }) {
  const { signIn } = useSession();
  const navigate = useNavigate();
  React.useEffect(() => {
    signIn("manufacturing", "operator");
    navigate({
      to: joining ? "/manufacturing/operator" : "/manufacturing/operator/application",
      replace: true,
    });
  }, [joining, signIn, navigate]);
  return (
    <AuthShell eyebrow="Manufacturing Application" title="Opening your application" width="lg">
      <p className="flex items-center gap-2 text-sm text-muted-foreground">
        <Loader2 className="size-4 animate-spin" /> Taking you to the Manufacturing Hub.
      </p>
    </AuthShell>
  );
}
