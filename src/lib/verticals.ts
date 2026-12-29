// Registry of the seven Beldium compliance dashboards, plus the Governance
// and Risk workspace that oversees all of them.
//
// Each vertical used to be its own Vite app on its own port. They now share one
// server and one router, mounted under /<slug>. This file is the single source
// of truth for what exists, who can sign in to it, and where each role lands.
//
// `home` is relative to the vertical prefix; the full URL is `/${slug}${home}`.

export type VerticalSlug =
  | "export"
  | "logistics"
  | "marketplace"
  | "mining"
  | "processing"
  | "quality"
  | "warehousing"
  | "finance"
  | "insurance"
  | "manufacturing"
  | "governance";

export type VerticalRole = {
  id: string;
  label: string;
  blurb: string;
  home: string;
  /**
   * Not offered on the shared sign-in page. The role still exists so other
   * entry points that hand off into it (the Miner Portal) keep working.
   */
  hiddenOnSignIn?: boolean;
};

export type Vertical = {
  slug: VerticalSlug;
  name: string;
  tagline: string;
  roles: VerticalRole[];
};

export const VERTICALS: Vertical[] = [
  {
    slug: "mining",
    name: "Mining Compliance",
    tagline: "Site licensing, production, sampling and environmental oversight.",
    roles: [
      {
        id: "partner",
        label: "Compliance Partner",
        blurb:
          "Full review workspace: applications, mine reviews, scoring, inspections, non-conformities and reporting.",
        home: "/dashboard",
      },
      {
        id: "miner",
        label: "Miner / Producer",
        blurb:
          "Operator view of your organisation, sites, licences, production and outstanding compliance actions.",
        home: "/dashboard",
        // Miners sign in through the Miner Portal, not the shared sign-in page.
        hiddenOnSignIn: true,
      },
      {
        id: "regulator",
        label: "Regulatory Oversight",
        blurb:
          "Read-mostly oversight of the register, licence status, inspections, alerts and audit history.",
        home: "/dashboard",
      },
    ],
  },
  {
    slug: "processing",
    name: "Processing Compliance",
    tagline: "Processor onboarding, traceability, incidents and monitoring.",
    roles: [
      {
        id: "operator",
        label: "Compliance Operator",
        blurb:
          "Review processor applications, verify evidence and own the compliance decision record.",
        home: "/dashboard",
      },
      {
        id: "processor",
        label: "Processor / Applicant",
        blurb:
          "Complete your application section by section, upload evidence, answer information requests and close findings.",
        home: "/processor",
        // Processing companies sign in on their own site (processing.beldium.com).
        hiddenOnSignIn: true,
      },
      {
        id: "regulator",
        label: "Regulatory Oversight",
        blurb: "Oversight of processor status, incidents, inspections and audit history.",
        home: "/dashboard",
      },
    ],
  },
  {
    slug: "export",
    name: "Export Compliance",
    tagline: "Consignment verification, evidence review and export records.",
    roles: [
      {
        id: "operator",
        label: "Compliance Operator",
        blurb:
          "Full review workflow: work queue, exporter verification, document actions, non-conformities and compliance decisions.",
        home: "/queue",
      },
      {
        id: "exporter",
        label: "Exporter",
        blurb:
          "Register your exporting organisation, prepare shipments and track evidence readiness on the Export Hub.",
        home: "/exporter",
        // Exporters sign in on their own site (export.beldium.com).
        hiddenOnSignIn: true,
      },
      {
        id: "regulator",
        label: "Regulatory Oversight",
        blurb: "Oversight desk view of shipments, flags and compliance records.",
        home: "/oversight",
      },
    ],
  },
  {
    slug: "quality",
    name: "Quality & Control",
    tagline: "Sample custody, laboratory testing and material certificates.",
    roles: [
      {
        id: "operator",
        label: "Compliance Operator",
        blurb: "Verifies Quality & Control Partners and owns the decision record.",
        home: "/dashboard",
      },
      {
        id: "partner",
        label: "Quality Partner",
        blurb: "Accredited laboratory executing tests and issuing certificates.",
        home: "/dashboard",
      },
      {
        id: "miner",
        label: "Miner / Producer",
        blurb: "Registers lots and samples, tracks custody to the lab.",
        home: "/dashboard",
      },
      {
        id: "buyer",
        label: "Buyer",
        blurb: "Verifies certificates and material provenance before purchase.",
        home: "/dashboard",
      },
      {
        id: "regulator",
        label: "Regulatory Oversight",
        blurb: "Read-only oversight of certificates, samples and non-conformities.",
        home: "/dashboard",
      },
    ],
  },
  {
    slug: "warehousing",
    name: "Warehousing Compliance",
    tagline: "Facility accreditation, inventory custody and release control.",
    roles: [
      {
        id: "partner",
        label: "Compliance Partner",
        blurb:
          "Reviews facility applications, runs inspections and issues accreditation decisions.",
        home: "/partner",
      },
      {
        id: "operator",
        label: "Warehouse Operator",
        blurb: "Runs the facility: receiving, locations, inventory, releases and incidents.",
        home: "/operator",
        // Warehouse operators sign in on their own site (warehousing.beldium.com).
        hiddenOnSignIn: true,
      },
      {
        id: "regulator",
        label: "Regulatory Oversight",
        blurb: "Read-only oversight of facilities, certificates, inspections and incidents.",
        home: "/regulator",
      },
    ],
  },
  {
    slug: "logistics",
    name: "Logistics Compliance",
    tagline: "Carrier accreditation, fleet and driver compliance, movement audit.",
    roles: [
      {
        id: "operator",
        label: "Compliance Operator",
        blurb: "Full review workspace: applications, documents, risk, requests and reporting.",
        home: "/operator",
      },
      {
        id: "partner",
        label: "Logistics Partner",
        blurb: "Manage your company, fleet, drivers and compliance submissions.",
        home: "/partner",
        // Operators, carriers and fleet owners use the Logistics Portal.
        hiddenOnSignIn: true,
      },
      {
        id: "regulator",
        label: "Regulatory Oversight",
        blurb: "Oversight of registered operators, expiring documents and alerts.",
        home: "/regulator",
      },
      {
        id: "admin",
        label: "Administrator",
        blurb: "Platform administration and configuration.",
        home: "/admin",
      },
    ],
  },
  {
    slug: "finance",
    name: "Finance Compliance",
    tagline: "Financing institution verification, conditions and mineral transaction finance.",
    roles: [
      {
        // Not called "Compliance Partner": that label opens the shared
        // compliance application on sign-in (needsComplianceSetup), and the
        // finance sector has its own application until the API exists.
        id: "partner",
        label: "Finance Compliance Partner",
        blurb:
          "Reviews financing institution applications, works approval conditions and records verification decisions.",
        home: "/partner",
      },
      {
        id: "operator",
        label: "Financing Institution",
        blurb:
          "Banks, DFIs, credit funds and commodity financiers: onboarding, opportunities, offers, collateral and conditions.",
        home: "/operator",
        // Financing institutions sign in on their own site (finance.beldium.com).
        hiddenOnSignIn: true,
      },
      {
        id: "regulator",
        label: "Regulatory Oversight",
        blurb: "Read-only oversight of the institution register, conditions and audit history.",
        home: "/regulator",
      },
    ],
  },
  {
    slug: "insurance",
    name: "Insurance Compliance",
    tagline: "Insurance institution eligibility, underwriting, coverage and claims.",
    roles: [
      {
        // Not called "Compliance Partner": that label opens the shared
        // compliance application on sign-in (needsComplianceSetup). Insurance
        // reviewers are appointed by invitation, not through that application.
        id: "partner",
        label: "Insurance Compliance Reviewer",
        blurb:
          "Reviews insurance institution applications, records evidence and specialist findings, and issues eligibility decisions.",
        home: "/partner",
      },
      {
        id: "operator",
        label: "Insurance Institution",
        blurb:
          "Insurers, reinsurers, brokers, agents and insurance professionals: application, underwriting, policies and claims.",
        home: "/operator",
        // Insurance institutions sign in on their own site (insurance.beldium.com).
        hiddenOnSignIn: true,
      },
      {
        id: "regulator",
        label: "Regulatory Oversight",
        blurb: "Read-only oversight of the eligibility register, monitoring and audit history.",
        home: "/regulator",
      },
    ],
  },
  {
    // Manufacturing compliance professionals and regulators work on the
    // compliance site; manufacturing institutions work on the Manufacturing
    // Hub (manufacturing.beldium.com) on the hidden "operator" seat.
    slug: "manufacturing",
    name: "Manufacturing Compliance",
    tagline: "Industrial facility, capacity and professional assurance for mineral manufacturing.",
    roles: [
      {
        // Not called "Compliance Partner": that label opens the shared
        // compliance application on sign-in (needsComplianceSetup).
        // Manufacturing professionals apply through their own 16 stage
        // professional application inside this workspace.
        id: "partner",
        label: "Manufacturing Compliance Professional",
        blurb:
          "Reviews manufacturing applications, inspects facilities, assesses capacity and issues independent eligibility decisions.",
        home: "/partner",
      },
      {
        id: "operator",
        label: "Manufacturing Institution",
        blurb:
          "Manufacturers and institutional mineral buyers: application, procurement, production, quality release and dispatch.",
        home: "/operator",
        // Manufacturing institutions sign in on their own site (manufacturing.beldium.com).
        hiddenOnSignIn: true,
      },
      {
        id: "regulator",
        label: "Regulatory Oversight",
        blurb:
          "Read-only oversight of manufacturing eligibility records, restrictions and monitoring.",
        home: "/regulator",
      },
    ],
  },
  {
    slug: "marketplace",
    name: "Marketplace Compliance",
    tagline: "Verified offtake: RFQs, offers, orders and settlement.",
    roles: [
      {
        id: "operator",
        label: "Compliance Operator",
        blurb: "Verifies participants and owns the compliance decision record.",
        home: "/desk",
      },
      {
        id: "buyer",
        label: "Buyer",
        blurb: "Source verified material, raise RFQs and place orders.",
        home: "/dashboard",
      },
      {
        id: "offtaker",
        label: "Offtaker",
        blurb: "Contract long-term supply against verified compliance records.",
        home: "/dashboard",
      },
      {
        id: "oem",
        label: "OEM",
        blurb: "Trace material provenance into the manufacturing supply chain.",
        home: "/dashboard",
      },
      {
        id: "assessor",
        label: "Financial Institution Assessor",
        blurb:
          "Eligible banks assess the purchasing capacity of buyer institutions that Beldium refers to them.",
        home: "/desk",
      },
      {
        id: "institution",
        label: "Buyer Institution",
        blurb:
          "Industrial buyers source verified minerals and sector services through coordinated RFQs.",
        home: "/hub",
        // Buyer institutions sign in on their own site (marketplace.beldium.com).
        hiddenOnSignIn: true,
      },
    ],
  },
  {
    slug: "governance",
    name: "Governance & Risk",
    tagline: "Policy, enterprise risk, regulatory analysis and cross sector oversight.",
    roles: [
      {
        id: "internal",
        label: "Beldium Governance Team",
        blurb:
          "Executives, analysts and risk and policy officers: draft and approve policy, run the risk register and report.",
        home: "/dashboard",
      },
      {
        id: "external",
        label: "Institutional Reviewer",
        blurb:
          "Regulators, financiers and advisors invited to review records or follow oversight read only.",
        home: "/dashboard",
      },
    ],
  },
];

export const VERTICAL_BY_SLUG: Record<VerticalSlug, Vertical> = Object.fromEntries(
  VERTICALS.map((v) => [v.slug, v]),
) as Record<VerticalSlug, Vertical>;

/**
 * The shared compliance dashboards. The Miner Portal (`/miner-portal`) is a
 * standalone entry point with its own branding and sign-in flow, but it now
 * hands off into this same `mining` vertical scoped to the `miner` role,
 * there is no separate vertical to exclude here any more.
 */
export const COMPLIANCE_VERTICALS: Vertical[] = VERTICALS.filter((v) => v.slug !== "governance");

/**
 * The sectors people join on the compliance site. Quality & Control is a
 * sector of its own with its own site (qualitycontrol.beldium.com), so labs
 * and Q&C operators sign up and sign in there, not here. It stays in
 * COMPLIANCE_VERTICALS because regulators and staff vetting still cover it.
 */
export const COMPLIANCE_SITE_VERTICALS: Vertical[] = COMPLIANCE_VERTICALS.filter(
  (v) => v.slug !== "quality",
);

/**
 * Governance is not a compliance sector: nobody onboards an organisation into
 * it. Access is by invitation or an approved request, and what a person may do
 * there comes from their governance role on the server.
 */
export const GOVERNANCE_VERTICAL: Vertical = VERTICAL_BY_SLUG.governance;

/** The roles offered on the shared sign-in page for a vertical. */
export function signInRoles(vertical: Vertical): VerticalRole[] {
  return vertical.roles.filter((r) => !r.hiddenOnSignIn);
}

export function roleIn(slug: VerticalSlug, roleId: string): VerticalRole | undefined {
  return VERTICAL_BY_SLUG[slug].roles.find((r) => r.id === roleId);
}

export function homeFor(slug: VerticalSlug, roleId: string): string {
  const role = roleIn(slug, roleId);
  return `/${slug}${role?.home ?? VERTICAL_BY_SLUG[slug].roles[0]!.home}`;
}
