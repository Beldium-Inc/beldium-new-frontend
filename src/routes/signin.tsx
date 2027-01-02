import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import * as React from "react";
import {
  ArrowLeft,
  ArrowRight,
  Boxes,
  FlaskConical,
  Factory,
  KeyRound,
  Landmark,
  Mountain,
  Scale,
  ShieldCheck,
  Ship,
  Store,
  Truck,
  Umbrella,
  Warehouse,
} from "lucide-react";
import { toast } from "sonner";

import { useQuery, useQueryClient } from "@tanstack/react-query";
import { ApiError, fetchGovernanceMe, getPlatformStats, type User } from "@/lib/api";
import { useAuth } from "@/lib/auth";
import { useSession } from "@/lib/session";
import {
  LOGISTICS_FIRM_PENDING_HOME,
  LOGISTICS_FIRM_SEAT,
  fetchAccountSetup,
  isLogisticsComplianceFirm,
  isSetupApproved,
  needsComplianceSetup,
} from "@/lib/onboarding/setup";
import { reviewerSector } from "@/lib/onboarding/independent-reviewer";
import { rememberOnboardingSector } from "@/lib/onboarding/store";
import { fetchOnboardingMe } from "@/lib/api/onboarding";
import { pendingInvitation } from "@/lib/onboarding/invite";
import { governanceSeat, pendingGovernanceInvitation } from "@/shared/sectors/governance/access";
import {
  complianceUrl,
  exportUrl,
  financeUrl,
  insuranceUrl,
  manufacturingUrl,
  marketplaceUrl,
  isExportHost,
  isFinanceHost,
  isInsuranceHost,
  isManufacturingHost,
  isMarketplaceHost,
  isProcessingHost,
  isQcHost,
  isWarehouseHost,
  processingUrl,
  qcUrl,
  warehouseUrl,
} from "@/lib/hosts";
import {
  COMPLIANCE_SITE_VERTICALS,
  COMPLIANCE_VERTICALS as ALL_VERTICALS,
  GOVERNANCE_VERTICAL,
  VERTICAL_BY_SLUG,
  homeFor,
  signInRoles,
  type Vertical,
  type VerticalSlug,
} from "@/lib/verticals";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PasswordInput } from "@/components/ui/password-input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { cn } from "@/lib/utils";
import { BeldiumLogo } from "@/components/beldium-logo";
import {
  fetchQualityCapabilities,
  listQualityProfessionalApplications,
  ownIndependentApplication,
  type QualityIndependentApplication,
} from "@/lib/api/quality";
import {
  listReviewerApplications,
  ownReviewerApplication,
  type ReviewerApplication,
} from "@/lib/api/reviewers";
import { fetchCapabilities as fetchProcessingCapabilities } from "@/lib/api/processing";
import { siteTitle } from "@/lib/site-title";
import { handOffEmail } from "@/lib/email-handoff";

export const Route = createFileRoute("/signin")({
  ssr: false,
  head: () => ({
    meta: [
      { title: siteTitle("Sign in | Beldium Compliance") },
      {
        name: "description",
        content:
          "Sign in to Beldium Compliance. Choose your sector, mining, processing, quality, warehousing, logistics, export or marketplace, and the role you hold within it.",
      },
      { property: "og:title", content: siteTitle("Sign in | Beldium Compliance") },
      {
        property: "og:description",
        content: "One sign-in across the Beldium compliance sectors.",
      },
    ],
  }),
  component: SignInPage,
});

const DISCLAIMER =
  "Beldium issues an independent compliance verification record. It is not a government permit, licence, or customs clearance and does not replace any statutory approval.";

// This route is client-only (ssr: false), so the host check is safe at load.
// qualitycontrol.beldium.com only signs people in to Quality & Control, and
// the compliance site no longer offers it: labs sign in on their own site.
const ON_QC_HOST = typeof window !== "undefined" && isQcHost();
// warehousing.beldium.com only signs warehouse operators in. The compliance
// partners and regulators who review warehouses sign in on the compliance site.
const ON_WAREHOUSE_HOST = typeof window !== "undefined" && isWarehouseHost();
// processing.beldium.com only signs processing companies in. The compliance
// operators and regulators who verify them sign in on the compliance site.
const ON_PROCESSING_HOST = typeof window !== "undefined" && isProcessingHost();
// export.beldium.com (the Export Hub) only signs exporters in. The compliance
// operators and regulators who verify exporters sign in on the compliance site.
const ON_EXPORT_HOST = typeof window !== "undefined" && isExportHost();
// finance.beldium.com only signs financing institutions in. The compliance
// partners and regulators who verify them sign in on the compliance site.
const ON_FINANCE_HOST = typeof window !== "undefined" && isFinanceHost();
// insurance.beldium.com only signs insurance institutions in. The insurance
// compliance reviewers and regulators sign in on the compliance site.
const ON_INSURANCE_HOST = typeof window !== "undefined" && isInsuranceHost();
// marketplace.beldium.com only signs buyer institutions in. Marketplace
// compliance personnel and financial institution assessors sign in on the
// compliance site.
const ON_MARKETPLACE_HOST = typeof window !== "undefined" && isMarketplaceHost();
// manufacturing.beldium.com only signs manufacturing institutions in. The
// manufacturing compliance professionals and regulators sign in on the compliance site.
const ON_MANUFACTURING_HOST = typeof window !== "undefined" && isManufacturingHost();
// Institution hubs: one sector, institutions only.
const ON_INSTITUTION_HUB =
  ON_FINANCE_HOST || ON_INSURANCE_HOST || ON_MANUFACTURING_HOST || ON_MARKETPLACE_HOST;
// A site with one sector opens straight on it, with no sector chooser.
const SINGLE_SECTOR_SITE =
  ON_QC_HOST ||
  ON_WAREHOUSE_HOST ||
  ON_PROCESSING_HOST ||
  ON_EXPORT_HOST ||
  ON_FINANCE_HOST ||
  ON_INSURANCE_HOST ||
  ON_MANUFACTURING_HOST ||
  ON_MARKETPLACE_HOST;
const COMPLIANCE_VERTICALS: Vertical[] = ON_QC_HOST
  ? ALL_VERTICALS.filter((v) => v.slug === "quality")
  : ON_WAREHOUSE_HOST
    ? ALL_VERTICALS.filter((v) => v.slug === "warehousing")
    : ON_PROCESSING_HOST
      ? ALL_VERTICALS.filter((v) => v.slug === "processing")
      : ON_EXPORT_HOST
        ? ALL_VERTICALS.filter((v) => v.slug === "export")
        : ON_FINANCE_HOST
          ? ALL_VERTICALS.filter((v) => v.slug === "finance")
          : ON_INSURANCE_HOST
            ? ALL_VERTICALS.filter((v) => v.slug === "insurance")
            : ON_MANUFACTURING_HOST
              ? ALL_VERTICALS.filter((v) => v.slug === "manufacturing")
              : ON_MARKETPLACE_HOST
                ? ALL_VERTICALS.filter((v) => v.slug === "marketplace")
                : COMPLIANCE_SITE_VERTICALS;
const QC_VERTICAL = ALL_VERTICALS.find((v) => v.slug === "quality") ?? null;
const SITE_VERTICAL = SINGLE_SECTOR_SITE ? (COMPLIANCE_VERTICALS[0] ?? null) : null;

/** The roles this site signs people in to for a sector. */
function siteRoles(vertical: Vertical) {
  // The Marketplace Hub's institution seat is `institution`, not `operator`.
  if (ON_MARKETPLACE_HOST) return vertical.roles.filter((r) => r.id === "institution");
  if (ON_WAREHOUSE_HOST || ON_INSTITUTION_HUB)
    return vertical.roles.filter((r) => r.id === "operator");
  if (ON_PROCESSING_HOST) return vertical.roles.filter((r) => r.id === "processor");
  if (ON_EXPORT_HOST) return vertical.roles.filter((r) => r.id === "exporter");
  return signInRoles(vertical);
}

const partnerRoleCount = COMPLIANCE_VERTICALS.reduce((n, v) => n + siteRoles(v).length, 0);

const VERTICAL_ICON: Record<VerticalSlug, React.ElementType> = {
  mining: Mountain,
  processing: Factory,
  export: Ship,
  quality: FlaskConical,
  warehousing: Warehouse,
  finance: Landmark,
  insurance: Umbrella,
  manufacturing: Factory,
  logistics: Truck,
  marketplace: Store,
  governance: Scale,
};

const ROLE_ICON: Record<string, React.ElementType> = {
  operator: ShieldCheck,
  partner: ShieldCheck,
  regulator: Landmark,
  admin: Landmark,
  exporter: Ship,
  miner: Mountain,
  buyer: Store,
  offtaker: Boxes,
  oem: Factory,
};

function SignInPage() {
  // Two things happen on submit: the API authenticates the person, and the
  // local session records which dashboard and role they chose to work in.
  const { session, hydrated, signIn: startSession } = useSession();
  const { signIn: authenticate, completeMfa, signOut: endAuth } = useAuth();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const stats = useQuery({
    queryKey: ["platform-stats"],
    queryFn: ({ signal }) => getPlatformStats(signal),
    staleTime: 5 * 60_000,
  });

  // On the Q&C host there is only one sector, so it opens straight away.
  const [picked, setPicked] = React.useState<Vertical | null>(SITE_VERTICAL);
  const [roleId, setRoleId] = React.useState<string | null>(
    SITE_VERTICAL ? (siteRoles(SITE_VERTICAL)[0]?.id ?? null) : null,
  );
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [remember, setRemember] = React.useState(true);
  const [submitting, setSubmitting] = React.useState(false);
  // Q&C roles come from the server (task E9), so the page does not offer a pick.
  const serverRoles = picked?.slug === "quality";
  // Set when the password was right and the account asks for an authenticator code.
  const [mfaToken, setMfaToken] = React.useState<string | null>(null);
  const [mfaCode, setMfaCode] = React.useState("");
  const [useBackupCode, setUseBackupCode] = React.useState(false);

  // Already signed in: go straight back to that workspace.
  React.useEffect(() => {
    if (hydrated && session) {
      navigate({ to: homeFor(session.vertical, session.role) });
    }
  }, [hydrated, session, navigate]);

  const openSector = (vertical: Vertical) => {
    setPicked(vertical);
    setRoleId(siteRoles(vertical)[0]!.id);
  };

  const selectRole = (_vertical: Vertical, id: string) => {
    setRoleId(id);
  };

  const submit = async () => {
    if (!picked || !roleId || submitting) return;
    const address = email.trim();
    if (!address.includes("@") || password.length === 0) {
      toast.error("Enter your email address and password.");
      return;
    }

    setSubmitting(true);
    try {
      const result = await authenticate({ email: address, password });
      if (result.kind === "mfa_required") {
        // Password right; the tokens wait for the authenticator code.
        setMfaToken(result.mfaToken);
        setMfaCode("");
        setUseBackupCode(false);
        setPassword("");
        return;
      }
      await finishSignIn(result.user);
    } catch (error) {
      // An unverified account is not a failed password: send them to finish
      // the signup code rather than making them guess at their credentials.
      if (error instanceof ApiError && error.code === "email_not_verified") {
        toast.error("Verify your email address to finish setting up this account.");
        handOffEmail(address);
        navigate({ to: "/onboarding/verify" });
        return;
      }
      toast.error(error instanceof ApiError ? error.message : "Sign-in failed. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const submitMfa = async () => {
    if (!mfaToken || submitting) return;
    const value = mfaCode.trim();
    if (!useBackupCode && value.replace(/\D/g, "").length !== 6) {
      toast.error("Enter the 6-digit code from your authenticator app.");
      return;
    }
    if (useBackupCode && value.replace(/[^a-z0-9]/gi, "").length !== 8) {
      toast.error("Enter one of your backup codes, like abcd-2345.");
      return;
    }
    setSubmitting(true);
    try {
      const user = await completeMfa({ mfaToken, code: value });
      setMfaToken(null);
      await finishSignIn(user);
    } catch (error) {
      if (
        error instanceof ApiError &&
        (error.code === "mfa_challenge_expired" || error.code === "mfa_challenge_invalid")
      ) {
        // The five-minute window ran out: back to the password.
        setMfaToken(null);
      }
      toast.error(error instanceof ApiError ? error.message : "That code could not be checked.");
    } finally {
      setSubmitting(false);
    }
  };

  /** Everything after the API has accepted the person: route them to the right desk. */
  const finishSignIn = async (user: User) => {
    if (!picked || !roleId) return;
    // Arrived from an invitation email: finish accepting it first.
    const invitation = pendingInvitation();
    if (invitation) {
      navigate({ to: "/onboarding/invite", search: { token: invitation } });
      return;
    }
    const governanceInvitation = pendingGovernanceInvitation();
    if (governanceInvitation) {
      navigate({ to: "/governance/invitation", search: { token: governanceInvitation } });
      return;
    }

    // Governance is not a compliance sector: a seat there comes from an
    // invitation or an approved request, and the server says which role it is.
    if (picked.slug === "governance") {
      const governance = await fetchGovernanceMe().catch(() => null);
      if (!governance) {
        await endAuth();
        toast.error("The governance workspace could not be reached. Please try again.");
        return;
      }
      if (governance.role) {
        startSession("governance", governanceSeat(governance.role));
        navigate({ to: homeFor("governance", governanceSeat(governance.role)) });
        return;
      }
      if (governance.status === "pending") {
        await endAuth();
        toast.info(
          "Your governance access request is waiting for a Super Administrator to approve it.",
        );
        return;
      }
      if (governance.status === "suspended") {
        await endAuth();
        toast.error(
          "Your governance access is suspended. Ask a Super Administrator to restore it.",
        );
        return;
      }
      toast.info(
        "This account has no governance seat yet. Request access, or use the link in your invitation email.",
      );
      navigate({ to: "/governance/request-access" });
      return;
    }

    // A compliance account belongs to the one sector it registered in. The
    // API refuses the other sectors' desks anyway; this stops the person at
    // the door and tells them where their account does open.
    const setup = user.is_staff ? null : await fetchAccountSetup(queryClient);
    const registered = setup?.application?.sector;
    if (registered && registered !== picked.slug) {
      await endAuth();
      toast.error(
        `This account is registered for ${VERTICAL_BY_SLUG[registered as VerticalSlug]?.name ?? registered}. Sign in under that sector instead.`,
      );
      return;
    }

    // The server's word on who this person is in the sector (BE-O6), not
    // the role picked on this page. A failed call falls back to the pick.
    const me = user.is_staff ? null : await fetchOnboardingMe(picked.slug).catch(() => null);
    let role = roleId;
    if (me) {
      if (me.membership_status === "suspended") {
        await endAuth();
        toast.error(
          `Your access to ${me.organisation?.name ?? "your company"} is suspended. Ask ${me.admin_name || "your company admin"} to restore it.`,
        );
        return;
      }
      if (me.membership_status === "pending" && me.pending_join_request) {
        navigate({ to: "/onboarding/pending" });
        return;
      }
      if (me.membership_status === "pending" && me.regulator_request) {
        await endAuth();
        toast.info("Your agency's access request is waiting for a Beldium operator to approve it.");
        return;
      }
      if (me.membership_status === "none" && me.regulator_request?.status === "rejected") {
        await endAuth();
        toast.error(
          `Your agency's access request was declined${me.regulator_request.rejection_reason ? `: ${me.regulator_request.rejection_reason}` : "."}`,
        );
        return;
      }
      if (
        me.dashboard === "regulator" &&
        me.granted_sectors.length &&
        !me.granted_sectors.includes(picked.slug)
      ) {
        await endAuth();
        toast.error(
          `Your agency has read-only access to ${me.granted_sectors.map((g) => VERTICAL_BY_SLUG[g]?.name ?? g).join(", ")} only.`,
        );
        return;
      }
      const serverRole =
        me.dashboard === "regulator" || me.dashboard === "partner" ? me.dashboard : null;
      if (serverRole && picked.roles.some((r) => r.id === serverRole)) role = serverRole;
    }

    // A Logistics compliance firm is decided by its application, not by the
    // seat the server or this page suggests: until Beldium approves it, it
    // waits on its onboarding dashboard (pending review); once approved it
    // works the review desk. It is never sent to the haulage company
    // registration, which the "partner" seat would otherwise open.
    if (setup && picked.slug === "logistics" && role !== "regulator") {
      if (isLogisticsComplianceFirm(setup)) {
        if (!isSetupApproved(setup)) {
          rememberOnboardingSector("logistics");
          toast.info(
            setup.stage === "draft"
              ? `Your registration is ${setup.percent}% complete. Finish and submit it from your dashboard.`
              : "Your application is with the Beldium verification team. Your workspace opens once it is approved.",
          );
          navigate({ to: LOGISTICS_FIRM_PENDING_HOME });
          return;
        }
        role = LOGISTICS_FIRM_SEAT;
      }
    }

    // Somebody who applied alone has no organisation application to finish.
    // Until Beldium approves theirs, signing in shows where it stands.
    let individual: QualityIndependentApplication | ReviewerApplication | null = null;
    const reviews = needsComplianceSetup(picked.slug, role) ? reviewerSector(picked.slug) : null;
    if ((picked.slug === "quality" || reviews) && setup && setup.stage !== "complete") {
      individual = await (
        reviews
          ? listReviewerApplications(reviews).then((page) =>
              ownReviewerApplication(page.results, user.email, reviews),
            )
          : listQualityProfessionalApplications().then((page) =>
              ownIndependentApplication(page.results, user.email),
            )
      ).catch(() => null);
      if (individual && individual.status !== "approved") {
        rememberOnboardingSector(picked.slug, "independent");
        navigate({ to: "/onboarding/application" });
        return;
      }
    }

    // A compliance desk is only open to an account whose organisation
    // application has been submitted. Anyone who stopped part-way through
    // signup is taken back to where they left off instead.
    if (setup && !individual && role !== "regulator" && needsComplianceSetup(picked.slug, role)) {
      if (setup.stage !== "complete") {
        rememberOnboardingSector(picked.slug);
        toast.info(
          setup.stage === "join_pending"
            ? "Your request to join an organisation is still waiting for its administrator."
            : setup.stage === "draft"
              ? `Your registration is ${setup.percent}% complete. Finish and submit it to open your workspace.`
              : "Finish setting up your organisation to open your workspace.",
        );
        navigate({ to: setup.resumeTo });
        return;
      }
    }

    if (picked.slug === "quality") {
      // The server's Q&C role, never the one picked on this page (task E9).
      const capabilities = await fetchQualityCapabilities().catch(() => null);
      if (!capabilities?.role) {
        await endAuth();
        toast.error(
          "This account has no Quality & Control role yet. Ask the Q&C desk to assign one.",
        );
        return;
      }
      role = capabilities.role;

      // Labs and Q&C staff work on the Q&C site; the regulators above them
      // work on the compliance site. Turn each away from the other's site.
      if (!ON_QC_HOST && role !== "regulator") {
        await endAuth();
        toast.error("This is a laboratory or Q&C account. Sign in on the Quality & Control site.", {
          action: { label: "Open", onClick: () => window.location.assign(qcUrl("/signin")) },
        });
        return;
      }
      if (ON_QC_HOST && role === "regulator") {
        await endAuth();
        toast.error("Regulators sign in to Quality & Control oversight on the compliance site.", {
          action: {
            label: "Open",
            onClick: () => window.location.assign(complianceUrl("/signin")),
          },
        });
        return;
      }
    }

    if (picked.slug === "processing" && !user.is_staff) {
      // The processing API knows whether this account is a processing company
      // or sits on the compliance desk. Processing companies work on their own
      // site; compliance operators and regulators work here. Turn each away
      // from the other's site. A failed call falls back to the pick.
      const audience = (await fetchProcessingCapabilities().catch(() => null))?.audience ?? null;
      if (audience === "processor") {
        if (!ON_PROCESSING_HOST) {
          await endAuth();
          toast.error("This is a processing company account. Sign in on the processing site.", {
            action: {
              label: "Open",
              onClick: () => window.location.assign(processingUrl("/signin")),
            },
          });
          return;
        }
        role = "processor";
      } else if (audience && ON_PROCESSING_HOST) {
        await endAuth();
        toast.error("Compliance operators and regulators sign in on the compliance site.", {
          action: {
            label: "Open",
            onClick: () => window.location.assign(complianceUrl("/signin")),
          },
        });
        return;
      }
    }

    startSession(picked.slug, role);
    navigate({ to: homeFor(picked.slug, role) });
  };

  return (
    <div className="min-h-screen bg-primary text-primary-foreground">
      <div className="mx-auto grid min-h-screen w-full max-w-[1400px] gap-10 px-6 py-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:py-16">
        <div className="space-y-8">
          <Link to="/" className="flex items-center gap-2.5">
            <BeldiumLogo className="size-10" />
            <div className="leading-tight">
              <p className="font-display text-base font-semibold">Beldium</p>
              <p className="text-xs text-accent/80">
                {ON_QC_HOST
                  ? "Quality & Control"
                  : ON_WAREHOUSE_HOST
                    ? "Warehouse Operators"
                    : ON_PROCESSING_HOST
                      ? "Processing"
                      : ON_EXPORT_HOST
                        ? "Export Hub"
                        : ON_FINANCE_HOST
                          ? "Finance Hub"
                          : ON_INSURANCE_HOST
                            ? "Insurance Hub"
                            : ON_MANUFACTURING_HOST
                              ? "Manufacturing Hub"
                              : ON_MARKETPLACE_HOST
                                ? "Marketplace"
                                : "Compliance Platform"}
              </p>
            </div>
          </Link>

          <div className="space-y-4">
            <h1 className="font-display text-4xl leading-tight font-semibold sm:text-5xl">
              {ON_QC_HOST
                ? "Sample custody, laboratory testing and material certificates"
                : ON_WAREHOUSE_HOST
                  ? "Run your warehouse: receiving, custody, inventory and releases"
                  : ON_PROCESSING_HOST
                    ? "Verified mineral processing. Traceable industrial value."
                    : ON_EXPORT_HOST
                      ? "Verified mineral exports, on one record."
                      : ON_FINANCE_HOST
                        ? "Connecting verified mineral transactions to institutional capital"
                        : ON_INSURANCE_HOST
                          ? "Insurance for verified mineral risk, from pit to port"
                          : ON_MANUFACTURING_HOST
                            ? "Verified minerals into qualified industrial production"
                            : ON_MARKETPLACE_HOST
                              ? "Coordinated mineral procurement across Africa's supply chain"
                              : "Compliance assurance across the minerals value chain"}
            </h1>
            <p className="max-w-lg text-sm leading-relaxed text-primary-foreground/75">
              {ON_QC_HOST
                ? "Accredited laboratories and Q&C professionals take custody of samples, record test results and issue certificates that buyers and regulators can verify."
                : ON_WAREHOUSE_HOST
                  ? "Mineral warehouses, depots and bonded stores record every lot they receive, where it sits and when it leaves, and keep their accreditation in order with Beldium's compliance partners."
                  : ON_PROCESSING_HOST
                    ? "Processing companies register their organisation, facilities and equipment, submit compliance evidence and run intake, production batches and dispatch, with independent verification by Beldium's processing compliance reviewers."
                    : ON_EXPORT_HOST
                      ? "Register your exporting organisation, establish compliance readiness, declare mineral consignments and manage export verification from a single Beldium workspace."
                      : ON_FINANCE_HOST
                        ? "Banks, DFIs, credit funds and commodity financiers assess verified mineral collateral, run due diligence and structure facilities, with independent verification by Beldium's finance compliance partners."
                        : ON_INSURANCE_HOST
                          ? "Insurers, reinsurers, brokers and insurance professionals underwrite verified mineral cargo, stock and plant risk, issue cover and settle claims, once Beldium's independent insurance compliance desk confirms their eligibility."
                          : ON_MANUFACTURING_HOST
                            ? "Lithium chemical, battery, metallurgical and industrial materials manufacturers and institutional mineral buyers procure verified mineral feedstock, run production, release qualified output and dispatch it with a material passport, once Beldium's independent manufacturing compliance desk confirms their eligibility."
                            : ON_MARKETPLACE_HOST
                              ? "Industrial buyers and manufacturers source verified minerals and sector services through one RFQ, once Beldium confirms their institutional eligibility and an eligible bank sets their purchasing capacity."
                              : "Beldium verifies operators, interrogates evidence section by section, and issues an independent compliance verification record at every stage, from pit to port."}
            </p>
          </div>

          <dl className="grid max-w-lg grid-cols-3 gap-4 border-t border-primary-foreground/15 pt-6">
            {[
              SINGLE_SECTOR_SITE
                ? [ON_QC_HOST ? "Q&C" : "1", "Sector"]
                : [String(COMPLIANCE_VERTICALS.length), "Compliance sectors"],
              [
                String(partnerRoleCount),
                ON_WAREHOUSE_HOST || ON_PROCESSING_HOST
                  ? "Operator role"
                  : ON_EXPORT_HOST
                    ? "Exporter role"
                    : ON_INSTITUTION_HUB
                      ? "Institution role"
                      : "Partner roles",
              ],
              [
                stats.data ? stats.data.verified_organisations.toLocaleString() : "-",
                "Verified organisations",
              ],
            ].map(([v, l]) => (
              <div key={l}>
                <dt className="font-display text-2xl font-semibold text-accent">{v}</dt>
                <dd className="text-xs text-primary-foreground/65">{l}</dd>
              </div>
            ))}
          </dl>

          <p className="max-w-lg rounded-lg border border-primary-foreground/15 bg-primary-foreground/5 px-4 py-3 text-xs leading-relaxed text-primary-foreground/70">
            {DISCLAIMER}
          </p>
        </div>

        <div className="rounded-2xl bg-card p-6 text-card-foreground shadow-raised sm:p-8">
          {picked && mfaToken ? (
            <>
              <button
                onClick={() => {
                  setMfaToken(null);
                  setMfaCode("");
                }}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                <ArrowLeft className="size-3.5" /> Back to sign in
              </button>
              <div className="mt-4 flex items-center gap-3">
                <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-primary text-primary-foreground">
                  <KeyRound className="size-5" />
                </span>
                <div>
                  <h2 className="font-display text-xl font-semibold">Two-step sign-in</h2>
                  <p className="text-sm text-muted-foreground">{picked.name}</p>
                </div>
              </div>
              <p className="mt-4 text-sm text-muted-foreground">
                {useBackupCode
                  ? "Enter one of the backup codes you saved when you set up your authenticator app. Each works once."
                  : "Open your authenticator app and enter the 6-digit code it shows for Beldium."}
              </p>
              <form
                className="mt-6 space-y-4"
                onSubmit={(e) => {
                  e.preventDefault();
                  void submitMfa();
                }}
              >
                <div className="space-y-1.5">
                  <Label htmlFor="mfa-code">
                    {useBackupCode ? "Backup code" : "Authentication code"}
                  </Label>
                  <Input
                    id="mfa-code"
                    autoFocus
                    value={mfaCode}
                    autoComplete="one-time-code"
                    inputMode={useBackupCode ? "text" : "numeric"}
                    maxLength={useBackupCode ? 9 : 6}
                    className="font-mono tracking-[0.35em]"
                    placeholder={useBackupCode ? "abcd-2345" : "000000"}
                    onChange={(e) =>
                      setMfaCode(useBackupCode ? e.target.value : e.target.value.replace(/\D/g, ""))
                    }
                  />
                </div>
                <Button type="submit" className="w-full" size="lg" disabled={submitting}>
                  {submitting ? "Checking…" : "Verify and sign in"}
                </Button>
                <button
                  type="button"
                  className="w-full text-center text-xs font-medium text-brand underline"
                  onClick={() => {
                    setUseBackupCode((v) => !v);
                    setMfaCode("");
                  }}
                >
                  {useBackupCode
                    ? "Use my authenticator app instead"
                    : "Lost your phone? Use a backup code"}
                </button>
              </form>
            </>
          ) : picked === null ? (
            <>
              <h2 className="font-display text-xl font-semibold">Sign in to your sector</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Choose the compliance sector your account belongs to.
              </p>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {COMPLIANCE_VERTICALS.map((vertical) => {
                  const Icon = VERTICAL_ICON[vertical.slug];
                  return (
                    <button
                      key={vertical.slug}
                      onClick={() => openSector(vertical)}
                      className="group rounded-xl border border-border bg-card p-4 text-left transition-all hover:border-primary hover:shadow-card"
                    >
                      <div className="flex items-start gap-3">
                        <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-primary text-primary-foreground">
                          <Icon className="size-4.5" />
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="font-display text-sm font-semibold">{vertical.name}</p>
                          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                            {vertical.tagline}
                          </p>
                          <p className="mt-2 text-[11px] text-muted-foreground/80">
                            {siteRoles(vertical).length} roles
                          </p>
                        </div>
                        <ArrowRight className="mt-0.5 size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary" />
                      </div>
                    </button>
                  );
                })}
              </div>

              {!ON_QC_HOST && (
                <button
                  onClick={() => openSector(GOVERNANCE_VERTICAL)}
                  className="group mt-3 w-full rounded-xl border border-dashed border-border bg-card p-4 text-left transition-all hover:border-primary hover:shadow-card"
                >
                  <div className="flex items-start gap-3">
                    <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-accent text-accent-foreground">
                      <Scale className="size-4.5" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="font-display text-sm font-semibold">
                        {GOVERNANCE_VERTICAL.name}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                        {GOVERNANCE_VERTICAL.tagline} By invitation.
                      </p>
                    </div>
                    <ArrowRight className="mt-0.5 size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary" />
                  </div>
                </button>
              )}

              {!SINGLE_SECTOR_SITE && QC_VERTICAL && (
                // Labs and Q&C staff use their own site. Only the regulators
                // above Quality & Control sign in to it here.
                <button
                  onClick={() => {
                    setPicked(QC_VERTICAL);
                    setRoleId("regulator");
                  }}
                  className="group mt-3 w-full rounded-xl border border-dashed border-border bg-card p-4 text-left transition-all hover:border-primary hover:shadow-card"
                >
                  <div className="flex items-start gap-3">
                    <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-accent text-accent-foreground">
                      <FlaskConical className="size-4.5" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="font-display text-sm font-semibold">
                        Quality &amp; Control oversight
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                        For regulators and standards bodies above the laboratories. Read only.
                      </p>
                    </div>
                    <ArrowRight className="mt-0.5 size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary" />
                  </div>
                </button>
              )}

              {!SINGLE_SECTOR_SITE && (
                <p className="mt-4 text-center text-xs text-muted-foreground">
                  Laboratory or Q&amp;C professional?{" "}
                  <a href={qcUrl("/signin")} className="font-medium text-brand underline">
                    Sign in on the Quality &amp; Control site
                  </a>
                </p>
              )}
              {!SINGLE_SECTOR_SITE && (
                <p className="mt-2 text-center text-xs text-muted-foreground">
                  Run a warehouse, depot or bonded store?{" "}
                  <a href={warehouseUrl("/signin")} className="font-medium text-brand underline">
                    Sign in on the warehouse operator site
                  </a>
                </p>
              )}
              {!SINGLE_SECTOR_SITE && (
                <p className="mt-2 text-center text-xs text-muted-foreground">
                  A processing company or plant?{" "}
                  <a href={processingUrl("/signin")} className="font-medium text-brand underline">
                    Sign in on the processing site
                  </a>
                </p>
              )}
              {!SINGLE_SECTOR_SITE && (
                <p className="mt-2 text-center text-xs text-muted-foreground">
                  An exporting organisation?{" "}
                  <a href={exportUrl("/signin")} className="font-medium text-brand underline">
                    Sign in on the Export Hub
                  </a>
                </p>
              )}
              {!SINGLE_SECTOR_SITE && (
                <p className="mt-2 text-center text-xs text-muted-foreground">
                  A bank or financing institution?{" "}
                  <a href={financeUrl("/signin")} className="font-medium text-brand underline">
                    Sign in on the Finance Hub
                  </a>
                </p>
              )}
              {!SINGLE_SECTOR_SITE && (
                <p className="mt-2 text-center text-xs text-muted-foreground">
                  An insurer, broker or insurance professional?{" "}
                  <a href={insuranceUrl("/signin")} className="font-medium text-brand underline">
                    Sign in on the Insurance Hub
                  </a>
                </p>
              )}
              {!SINGLE_SECTOR_SITE && (
                <p className="mt-2 text-center text-xs text-muted-foreground">
                  A manufacturer or institutional mineral buyer?{" "}
                  <a
                    href={manufacturingUrl("/signin")}
                    className="font-medium text-brand underline"
                  >
                    Sign in on the Manufacturing Hub
                  </a>
                </p>
              )}
              {!SINGLE_SECTOR_SITE && (
                <p className="mt-2 text-center text-xs text-muted-foreground">
                  An industrial buyer sourcing minerals?{" "}
                  <a href={marketplaceUrl("/signin")} className="font-medium text-brand underline">
                    Sign in on the Marketplace
                  </a>
                </p>
              )}

              <p className="mt-7 text-center text-xs text-muted-foreground">
                New to Beldium?{" "}
                <Link to="/onboarding/sector" className="font-medium text-brand underline">
                  Create an account
                </Link>
              </p>
            </>
          ) : (
            <>
              {/* The Q&C and warehouse sites have one sector, so there is nothing to go back to. */}
              {!SINGLE_SECTOR_SITE && (
                <button
                  onClick={() => {
                    setPicked(null);
                    setRoleId(null);
                  }}
                  className="mb-4 inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
                >
                  <ArrowLeft className="size-3.5" /> All sectors
                </button>
              )}
              <h2 className=" font-display text-xl font-semibold">
                {picked.slug === "quality" && !ON_QC_HOST
                  ? "Quality & Control oversight"
                  : ON_WAREHOUSE_HOST
                    ? "Warehouse operator sign in"
                    : ON_PROCESSING_HOST
                      ? "Processing operator sign in"
                      : ON_EXPORT_HOST
                        ? "Sign in to Beldium Export Hub"
                        : ON_FINANCE_HOST
                          ? "Financing institution sign in"
                          : ON_INSURANCE_HOST
                            ? "Insurance institution sign in"
                            : ON_MANUFACTURING_HOST
                              ? "Manufacturing institution sign in"
                              : ON_MARKETPLACE_HOST
                                ? "Buyer institution sign in"
                                : picked.name}
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                {serverRoles
                  ? "Sign in. Your role is the one the Q&C desk assigned to your account."
                  : ON_WAREHOUSE_HOST
                    ? "Sign in with the account you registered for your warehouse."
                    : ON_PROCESSING_HOST
                      ? "Sign in with the account you registered for your processing company."
                      : ON_EXPORT_HOST
                        ? "One sign-in for your exporting organisation. Your workspace adapts to your role and compliance verification status."
                        : ON_INSTITUTION_HUB
                          ? "Sign in with the account you registered for your institution."
                          : "Choose the role you hold, then sign in. You can sign out and switch at any time."}
              </p>

              <div className={cn("mt-6 space-y-3", serverRoles && "hidden")}>
                {siteRoles(picked).map((role) => {
                  const Icon = ROLE_ICON[role.id] ?? ShieldCheck;
                  const active = roleId === role.id;
                  return (
                    <button
                      key={role.id}
                      onClick={() => selectRole(picked, role.id)}
                      aria-pressed={active}
                      className={cn(
                        "group w-full rounded-xl border bg-card p-4 text-left transition-all hover:shadow-card",
                        active
                          ? "border-primary bg-accent/30"
                          : "border-border hover:border-primary/40",
                      )}
                    >
                      <div className="flex items-start gap-4">
                        <span
                          className={cn(
                            "grid size-10 shrink-0 place-items-center rounded-lg",
                            active
                              ? "bg-primary text-primary-foreground"
                              : "bg-accent text-accent-foreground",
                          )}
                        >
                          <Icon className="size-5" />
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="font-display text-sm font-semibold">{role.label}</p>
                          <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                            {role.blurb}
                          </p>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="mt-7 grid gap-4 border-t border-border pt-6 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="email">Email address</Label>
                  <Input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    autoComplete="email"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="password">Password</Label>
                  <PasswordInput
                    id="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    autoComplete="current-password"
                  />
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <label className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Checkbox checked={remember} onCheckedChange={(v) => setRemember(Boolean(v))} />
                  Keep me signed in
                </label>
                <Link
                  to="/forgot-password"
                  onClick={() => handOffEmail(email)}
                  className="text-xs font-medium text-brand underline"
                >
                  Forgot password?
                </Link>
              </div>

              <Button
                className="mt-6 w-full"
                size="lg"
                onClick={() => void submit()}
                disabled={submitting}
              >
                {submitting
                  ? "Signing in…"
                  : `Sign in to ${ON_WAREHOUSE_HOST ? "your warehouse" : ON_PROCESSING_HOST ? "your processing workspace" : ON_EXPORT_HOST ? "the Export Hub" : ON_INSTITUTION_HUB ? "your institution" : picked.name}`}
              </Button>

              {picked.slug === "governance" ? (
                <p className="mt-5 text-center text-xs text-muted-foreground">
                  No governance seat yet?{" "}
                  <Link
                    to="/governance/request-access"
                    className="font-medium text-brand underline"
                  >
                    Request access
                  </Link>
                </p>
              ) : (
                <p className="mt-5 text-center text-xs text-muted-foreground">
                  New to Beldium?{" "}
                  <Link to="/onboarding/sector" className="font-medium text-brand underline">
                    Create an account
                  </Link>
                </p>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
