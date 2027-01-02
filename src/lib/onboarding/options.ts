// What someone can choose on the "How will you use Beldium?" screen.
//
// Backend plan, section 1: every sector, on both the applicant side and the
// compliance-partner side, offers three standard options (register a new
// company, join an existing company, regulatory access) plus sector-specific
// items. The list belongs to the server (BE-O1: GET /onboarding/options/
// ?sector=), so a new item is a data change. Until that endpoint exists the
// screen uses FALLBACK below, which is also the shape the endpoint returns.

import { useQuery } from "@tanstack/react-query";
import { apiFetch } from "../api/client";
import { useHasTokens } from "../api/queries";
import type { VerticalSlug } from "../verticals";
import type { OnboardingRole, OrgPath } from "./types";
import {
  isExportHost,
  isFinanceHost,
  isInsuranceHost,
  isManufacturingHost,
  isMarketplaceHost,
  isProcessingHost,
  isQcHost,
  isWarehouseHost,
} from "../hosts";

export type OptionKind = "register" | "join" | "regulatory" | "specific";
export type DashboardKey = "applicant" | "partner";

export interface OnboardingOption {
  key: string;
  kind: OptionKind;
  label: string;
  description: string;
  /** The onboarding role this option sets, which picks the application flow. */
  role: OnboardingRole;
  /** Register a new company, or join one that is already on Beldium. */
  org_path?: OrgPath;
  /** Some sides register on their own portal (Miner Portal, Logistics Portal). */
  external_url?: string;
  external_label?: string;
  note?: string;
  /**
   * Whether the API can take this kind of application yet. Only read for the
   * independent sampler and inspector option: anything but true keeps it shut.
   */
  accepting_applications?: boolean;
}

export interface OnboardingDashboard {
  key: DashboardKey;
  label: string;
  description: string;
  options: OnboardingOption[];
}

export interface OnboardingOptions {
  sector: VerticalSlug;
  dashboards: OnboardingDashboard[];
}

const env = import.meta.env as Record<string, string | undefined>;
// Production builds without the variable fall back to the live Miner Hub, never
// to a localhost address that only works on a developer's machine.
export const MINER_PORTAL_URL =
  env["VITE_MINER_PORTAL_URL"] ??
  (import.meta.env.DEV ? "http://localhost:5174" : "https://miners.beldium.com");
export const LOGISTICS_PORTAL_URL = env["VITE_LOGISTICS_PORTAL_URL"] ?? "http://localhost:5175";

const REGULATORY: OnboardingOption = {
  key: "regulatory",
  kind: "regulatory",
  label: "Regulatory access",
  description:
    "For a government regulator or oversight agency. Ask for read-only access to one or more sectors. A Beldium operator checks your official email or agency letter and approves it.",
  role: "regulator-org",
  note: "Read only · approved by Beldium",
};

const REGULATOR_OFFICER: OnboardingOption = {
  key: "regulator-officer",
  kind: "specific",
  label: "Join your agency's regulator account",
  description:
    "Your agency already has approved access. Enter the join code your agency administrator shared.",
  role: "regulator-officer",
  org_path: "existing",
  note: "Join code from your agency",
};

/** One person who samples or inspects for themselves, with no company behind them. */
const INDEPENDENT_QUALITY: OnboardingOption = {
  key: "independent",
  kind: "register",
  label: "Register as an independent sampler or inspector",
  description:
    "You work for yourself, not for a company. You don't need a CAC number, an organisation type or any laboratory details.",
  role: "independent",
  note: "Individual",
};

/**
 * The individual option as the Quality & Control site words it, placed straight
 * after the company one so a person does not start the company form by mistake.
 * The server still decides whether the option is offered and whether
 * applications are open.
 */
export function withIndependentOption(options: OnboardingOption[]): OnboardingOption[] {
  const offered = options.find((o) => o.role === "independent");
  if (!offered) return options;
  const open = offered.accepting_applications === true;
  const individual: OnboardingOption = {
    ...INDEPENDENT_QUALITY,
    note: open ? "Individual" : "Individual · applications not open yet",
    accepting_applications: open,
  };
  const others = options.filter((o) => o !== offered);
  const after = others.findIndex((o) => o.key === "register") + 1;
  return [...others.slice(0, after), individual, ...others.slice(after)];
}

/** The compliance-partner side is the same in every sector except Quality & Control. */
function partnerSide(sectorName: string, extra: OnboardingOption[] = []): OnboardingDashboard {
  return {
    key: "partner",
    label: "Compliance partner",
    description: `Firms and professionals that review ${sectorName.toLowerCase()} applicants for Beldium.`,
    options: [
      {
        key: "register",
        kind: "register",
        label: "Register a new compliance firm",
        description:
          "Your firm is not on Beldium yet. You become its administrator and complete its application.",
        role: "compliance-org",
        org_path: "new",
        note: "You become the admin",
      },
      {
        key: "join",
        kind: "join",
        label: "Join an existing compliance firm",
        description:
          "Your firm is already on Beldium. Use the join code from your administrator, or the link in your invitation email.",
        role: "compliance-officer",
        org_path: "existing",
        note: "Staff until your admin changes your role",
      },
      REGULATORY,
      {
        key: "independent",
        kind: "specific",
        label: "Independent compliance professional",
        description: "An individual who takes review assignments without belonging to a firm.",
        role: "independent",
        note: "Individual",
      },
      REGULATOR_OFFICER,
      ...extra,
    ],
  };
}

export const FALLBACK: Record<VerticalSlug, OnboardingDashboard[]> = {
  // The compliance app's onboarding is for compliance partners and regulators.
  // Each sector's own companies (miners, hauliers, processors, exporters,
  // buyers) do not sign up here, so only the partner side is offered.
  mining: [partnerSide("Mining")],
  processing: [partnerSide("Processing")],
  warehousing: [partnerSide("Warehousing")],
  export: [partnerSide("Export")],
  marketplace: [partnerSide("Marketplace")],
  logistics: [partnerSide("Logistics")],
  // Finance compliance firms register through the finance sector's own
  // application (the compliance API has no finance sector yet), so only a new
  // firm is offered. Joining a firm and regulator access follow once the
  // backend has the finance sector (docs/finance-backend-needs.md).
  finance: [
    {
      key: "partner",
      label: "Compliance partner",
      description:
        "Firms that verify financing institutions for Beldium: licensing, capacity, financial crime and collateral checks.",
      options: [
        {
          key: "register",
          kind: "register",
          label: "Register a new finance compliance firm",
          description:
            "Your firm is not on Beldium yet. You become its administrator and complete the finance compliance application.",
          role: "compliance-org",
          org_path: "new",
          note: "You become the admin",
        },
      ],
    },
  ],
  // Insurance compliance reviewers are appointed by invitation (the insurance
  // back end needs list, item 82), so the compliance site only offers
  // regulator access for insurance. Institutions sign up on insurance.beldium.com.
  insurance: [
    {
      key: "partner",
      label: "Insurance oversight",
      description:
        "Government regulators and oversight agencies with read-only access to insurance eligibility.",
      options: [REGULATORY, REGULATOR_OFFICER],
    },
  ],
  // Manufacturing compliance professionals are appointed through their own
  // professional access pathway inside the workspace (invitation, entitlement
  // request, preliminary review), so sign up here only offers regulator
  // access. Manufacturing institutions sign up on manufacturing.beldium.com.
  manufacturing: [
    {
      key: "partner",
      label: "Manufacturing oversight",
      description:
        "Government regulators and oversight agencies with read-only access to manufacturing eligibility.",
      options: [REGULATORY, REGULATOR_OFFICER],
    },
  ],
  // Governance is joined by invitation or an access request on its own
  // pages, never through sector onboarding.
  governance: [],
  quality: [
    {
      key: "partner",
      label: "Quality & Control partner",
      description:
        "Laboratories, assay, inspection and conformity assessment organisations and their staff.",
      options: [
        {
          key: "register",
          kind: "register",
          label: "Register a laboratory or Q&C organisation",
          description:
            "Your organisation is not on Beldium yet. You become its administrator and complete the 11-step application.",
          role: "compliance-org",
          org_path: "new",
          note: "Organisation · you become the admin",
        },
        {
          key: "join",
          kind: "join",
          label: "Join an existing Q&C organisation as an officer or inspector",
          description:
            "Individual inspectors and sampling officers working for a registered Q&C organisation.",
          role: "compliance-officer",
          org_path: "existing",
          note: "Individual · 8 application steps",
        },
        REGULATORY,
        {
          key: "analyst",
          kind: "specific",
          label: "Laboratory analyst",
          description: "Bench analysts running accredited methods inside a registered laboratory.",
          role: "laboratory-analyst",
          org_path: "existing",
          note: "Individual",
        },
        INDEPENDENT_QUALITY,
        REGULATOR_OFFICER,
      ],
    },
  ],
};

/**
 * The options for a sector: the server's list when BE-O1 is live, otherwise
 * the fallback. A failed request is not an error for the person signing up.
 */
export function useOnboardingOptions(sector: VerticalSlug | null): {
  dashboards: OnboardingDashboard[];
  fromServer: boolean;
  /** True until the server has answered or failed. */
  loading: boolean;
} {
  const hasTokens = useHasTokens();
  void hasTokens;
  const query = useQuery({
    queryKey: ["onboarding", "options", sector],
    queryFn: () =>
      apiFetch<OnboardingOptions>("/onboarding/options/", { query: { sector: sector ?? "" } }),
    enabled: Boolean(sector),
    retry: false,
    staleTime: 5 * 60_000,
  });
  const server = query.data?.dashboards;
  if (server && server.length)
    return { dashboards: forThisSite(server, sector), fromServer: true, loading: false };
  return {
    dashboards: forThisSite(sector ? FALLBACK[sector] : [], sector),
    fromServer: false,
    loading: query.isLoading,
  };
}

const REGULATOR_ROLES: OnboardingRole[] = ["regulator-org", "regulator-officer"];

/**
 * What warehousing.beldium.com offers: the warehouse operators themselves. They
 * register their company and facilities (the participant application, BE-O3)
 * or join a company already on Beldium. Compliance firms and regulators who
 * review warehouses sign up on the compliance site.
 */
export const WAREHOUSE_OPERATOR_SIDE: OnboardingDashboard = {
  key: "applicant",
  label: "Warehouse operator",
  description: "Operators of mineral warehouses, depots and bonded stores.",
  options: [
    {
      key: "register",
      kind: "register",
      label: "Register a warehouse operator",
      description:
        "Your company is not on Beldium yet. Register it and its warehouses, then complete the accreditation application. You become its administrator.",
      role: "participant",
      org_path: "new",
      note: "Company · you become the admin",
    },
    {
      key: "join",
      kind: "join",
      label: "Join your company's warehouse team",
      description:
        "Your company is already on Beldium. Use the join code from your administrator, or the link in your invitation email.",
      role: "participant-member",
      org_path: "existing",
      note: "Staff until your admin changes your role",
    },
  ],
};

/**
 * What processing.beldium.com offers: the processing companies themselves
 * (crushing, screening, washing, beneficiation and toll processors). They
 * register their company (the participant application, BE-O3) or join a
 * company already on Beldium. The compliance operators and regulators who
 * verify processors sign up on the compliance site.
 */
export const PROCESSING_OPERATOR_SIDE: OnboardingDashboard = {
  key: "applicant",
  label: "Processing operator",
  description:
    "Mineral crushing, screening, washing, beneficiation, concentration and toll processing companies.",
  options: [
    {
      key: "register",
      kind: "register",
      label: "Register a processing company",
      description:
        "Your company is not on Beldium yet. Register it, then complete its processing compliance application. You become its administrator.",
      role: "participant",
      org_path: "new",
      note: "Company · you become the admin",
    },
    {
      key: "join",
      kind: "join",
      label: "Join your company's processing team",
      description:
        "Your company is already on Beldium. Use the join code from your administrator, or the link in your invitation email.",
      role: "participant-member",
      org_path: "existing",
      note: "Staff until your admin changes your role",
    },
  ],
};

/**
 * What export.beldium.com offers: the exporting organisations themselves. They
 * register their company (the participant application, BE-O3, which already
 * has an export form) or join a company already on Beldium. The compliance
 * operators and regulators who verify exporters sign up on the compliance site.
 */
export const EXPORTER_SIDE: OnboardingDashboard = {
  key: "applicant",
  label: "Exporter",
  description: "Exporting organisations shipping Nigerian minerals to buyers abroad.",
  options: [
    {
      key: "register",
      kind: "register",
      label: "Register an exporting organisation",
      description:
        "Your organisation is not on Beldium yet. Register it, then complete the exporter application. You become its administrator.",
      role: "participant",
      org_path: "new",
      note: "Organisation · you become the admin",
    },
    {
      key: "join",
      kind: "join",
      label: "Join your organisation's export team",
      description:
        "Your organisation is already on Beldium. Use the join code from your administrator, or the link in your invitation email.",
      role: "participant-member",
      org_path: "existing",
      note: "Staff until your admin changes your role",
    },
  ],
};

/**
 * What finance.beldium.com offers: the financing institutions themselves
 * (banks, DFIs, credit funds, commodity financiers). They register their
 * institution and complete the 12-section institutional application. The
 * compliance firms who verify them sign up on the compliance site.
 */
export const FINANCE_INSTITUTION_SIDE: OnboardingDashboard = {
  key: "applicant",
  label: "Financing institution",
  description:
    "Banks, development finance institutions, credit funds, commodity and trade financiers.",
  options: [
    {
      key: "register",
      kind: "register",
      label: "Register a financing institution",
      description:
        "Your institution is not on Beldium yet. Register it, then complete the institutional onboarding application. You become its administrator.",
      role: "participant",
      org_path: "new",
      note: "Institution · you become the admin",
    },
  ],
};

/**
 * What insurance.beldium.com offers: the insurance institutions themselves
 * (insurers, reinsurers, brokers, agents, MGAs, pools, adjusters, surveyors,
 * actuaries, claims administrators). They register their institution and
 * complete the institutional application, or join one already on Beldium.
 * Independent insurance professionals register as a one-person institution
 * and pick the professional pathway inside the application.
 */
export const INSURANCE_INSTITUTION_SIDE: OnboardingDashboard = {
  key: "applicant",
  label: "Insurance institution",
  description:
    "Insurers, reinsurers, brokers, agents, adjusters, surveyors, actuaries and independent insurance professionals.",
  options: [
    {
      key: "register",
      kind: "register",
      label: "Register an insurance institution",
      description:
        "Your institution is not on Beldium yet. Register it, then complete the institutional application. You become its administrator.",
      role: "participant",
      org_path: "new",
      note: "Institution · you become the admin",
    },
    {
      key: "join",
      kind: "join",
      label: "Join your institution",
      description:
        "Your institution is already on Beldium. Use the join code from your administrator, or the link in your invitation email.",
      role: "participant-member",
      org_path: "existing",
      note: "Your administrator approves your role",
    },
  ],
};

/**
 * What manufacturing.beldium.com offers: the manufacturing institutions
 * themselves (lithium chemical, battery, metallurgical and industrial materials
 * manufacturers, and institutional mineral buyers). They register their institution and complete the 18 stage
 * institutional application, or join one already on Beldium. Independent
 * manufacturing professionals pick the professional application inside the hub.
 */
export const MANUFACTURING_INSTITUTION_SIDE: OnboardingDashboard = {
  key: "applicant",
  label: "Manufacturing institution",
  description:
    "Lithium chemical, battery, metallurgical and industrial materials manufacturers, institutional mineral buyers and manufacturing professionals.",
  options: [
    {
      key: "register",
      kind: "register",
      label: "Register a manufacturing institution",
      description:
        "Your institution is not on Beldium yet. Register it, then complete the institutional application. You become its administrator.",
      role: "participant",
      org_path: "new",
      note: "Institution · you become the admin",
    },
    {
      key: "join",
      kind: "join",
      label: "Join your institution",
      description:
        "Your institution is already on Beldium. Use the join code from your administrator, or the link in your invitation email.",
      role: "participant-member",
      org_path: "existing",
      note: "Your administrator approves your role",
    },
  ],
};

/**
 * What marketplace.beldium.com offers: buyer institutions (industrial buyers,
 * manufacturers, offtakers, trading houses). They register their institution
 * and complete the institutional buyer application inside the Marketplace Hub,
 * or join an institution already on Beldium.
 */
export const MARKETPLACE_INSTITUTION_SIDE: OnboardingDashboard = {
  key: "applicant",
  label: "Buyer institution",
  description:
    "Industrial buyers, manufacturers, offtakers and trading houses sourcing verified minerals and sector services.",
  options: [
    {
      key: "register",
      kind: "register",
      label: "Register a buyer institution",
      description:
        "Your institution is not on Beldium yet. Register it, then complete the institutional buyer application. You become its administrator.",
      role: "participant",
      org_path: "new",
      note: "Institution · you become the admin",
    },
    {
      key: "join",
      kind: "join",
      label: "Join your institution",
      description:
        "Your institution is already on Beldium. Use the join code from your administrator, or the link in your invitation email.",
      role: "participant-member",
      org_path: "existing",
      note: "Your administrator approves your role",
    },
  ],
};

/**
 * Regulators sit above Quality & Control. Labs and Q&C staff sign up on
 * qualitycontrol.beldium.com, which offers no regulator options; regulators
 * sign up on the compliance site, where the Quality & Control oversight entry
 * offers only the two regulator options (agency access, join your agency).
 */
function forThisSite(
  dashboards: OnboardingDashboard[],
  sector: VerticalSlug | null,
): OnboardingDashboard[] {
  if (isWarehouseHost()) return sector === "warehousing" ? [WAREHOUSE_OPERATOR_SIDE] : [];
  if (isProcessingHost()) return sector === "processing" ? [PROCESSING_OPERATOR_SIDE] : [];
  if (isExportHost()) return sector === "export" ? [EXPORTER_SIDE] : [];
  if (isFinanceHost()) return sector === "finance" ? [FINANCE_INSTITUTION_SIDE] : [];
  if (isInsuranceHost()) return sector === "insurance" ? [INSURANCE_INSTITUTION_SIDE] : [];
  if (isManufacturingHost())
    return sector === "manufacturing" ? [MANUFACTURING_INSTITUTION_SIDE] : [];
  if (isMarketplaceHost()) return sector === "marketplace" ? [MARKETPLACE_INSTITUTION_SIDE] : [];
  if (isQcHost()) {
    return dashboards.map((d) => ({
      ...d,
      options: withIndependentOption(d.options.filter((o) => !REGULATOR_ROLES.includes(o.role))),
    }));
  }
  if (sector !== "quality") return dashboards;
  const options = dashboards
    .flatMap((d) => d.options)
    .filter((o) => REGULATOR_ROLES.includes(o.role));
  return [
    {
      key: "partner",
      label: "Quality & Control oversight",
      description: "Government regulators and oversight agencies with read-only access to Q&C.",
      options: options.length ? options : [REGULATORY, REGULATOR_OFFICER],
    },
  ];
}
