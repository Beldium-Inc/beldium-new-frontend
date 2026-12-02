import { KeyValue, ScoreBar } from "@/verticals/logistics/bits";
import type { Company } from "@/verticals/logistics/mock-data";

/**
 * One reading of the Mineral transport domain (LC-03), so the score, verdict,
 * warning and "restricted" flags agree on every screen. A score of 0 on its
 * own no longer means "restricted": a non-mineral operator scores nothing
 * because the domain does not apply to it.
 */
export interface MineralState {
  applicable: boolean;
  /** What the company answered to "Do you transport solid minerals?". */
  declaration: "yes" | "no" | "none";
  label: string;
  tone: "success" | "warning" | "danger" | "info" | "neutral";
  /** Shown to reviewers; null when nothing is wrong. */
  warning: string | null;
  /** Mineral assignments stay closed. */
  restricted: boolean;
  /** Null when the domain does not apply. */
  score: number | null;
}

type Check = Company["checks"][number];

const mineralCheck = (company: Company): Check | undefined =>
  company.checks.find((c) => c.key === "mineral");

export const declarationOf = (data: Record<string, unknown> | undefined) =>
  data?.["transports_minerals"] === true
    ? "yes"
    : data?.["transports_minerals"] === false
      ? "no"
      : "none";

export const servicesMentionMinerals = (company: Company) =>
  company.services.some((s) => /mineral/i.test(s));

export function mineralState(company: Company): MineralState {
  const check = mineralCheck(company);
  if (!check) {
    // Seeded demo companies carry a score only.
    const score = company.scores.mineral;
    return {
      applicable: true,
      declaration: "none",
      label: score >= 60 ? "Mineral scope cleared" : "Mineral scope restricted",
      tone: score >= 60 ? "success" : "warning",
      warning: score >= 60 ? null : `Mineral transport scores ${score}/100.`,
      restricted: score < 60,
      score,
    };
  }
  const declaration = declarationOf(check.data);
  if (check.applicable === false) {
    return {
      applicable: false,
      declaration,
      label:
        declaration === "no" ? "Declared no mineral haulage" : "Mineral transport not applicable",
      tone: "neutral",
      warning: null,
      restricted: false,
      score: null,
    };
  }
  const base = { applicable: true, declaration, score: check.score } as const;
  if (!check.hasData) {
    return {
      ...base,
      label: "Mineral declaration missing",
      tone: "warning",
      warning:
        "Mineral transport applies, but the company has not completed its mineral haulage declaration.",
      restricted: true,
    };
  }
  switch (check.status) {
    case "passed":
      return {
        ...base,
        label: "Mineral scope cleared",
        tone: "success",
        warning: null,
        restricted: false,
      };
    case "pending":
      return {
        ...base,
        label: "Awaiting mineral review",
        tone: "info",
        warning:
          "Mineral transport has not been reviewed yet. Mineral assignments stay closed until it passes.",
        restricted: true,
      };
    default: {
      const verdict = check.status === "failed" ? "failed" : "needs attention";
      return {
        ...base,
        label: "Mineral scope restricted",
        tone: check.status === "failed" ? "danger" : "warning",
        warning: `Mineral transport ${verdict} (${check.score}/100)${check.reviewNotes ? `: ${check.reviewNotes}` : "."}`,
        restricted: true,
      };
    }
  }
}

/** The mineral score bar, or a plain "not applicable" line instead of a red 0. */
export function MineralScore({
  company,
  label = "Mineral transport",
}: {
  company: Company;
  label?: string;
}) {
  const state = mineralState(company);
  if (state.score === null) {
    return (
      <div className="flex items-center justify-between text-xs">
        <span className="font-medium text-[var(--brand)]">{label}</span>
        <span className="text-muted-foreground">Not applicable</span>
      </div>
    );
  }
  return <ScoreBar label={label} value={state.score} />;
}

const MINERAL_LABEL: Record<string, string> = {
  tin_ore: "Tin ore or concentrate",
  columbite: "Columbite or tantalite",
  lithium: "Lithium ore",
  lead_zinc: "Lead or zinc ore",
  gold: "Gold ore",
  barite: "Barite",
  coal: "Coal",
  limestone: "Limestone",
  granite: "Granite or aggregate",
  gypsum: "Gypsum",
  other: "Other",
};
const HAULAGE_LABEL: Record<string, string> = {
  mine_to_warehouse: "Mine site to warehouse",
  mine_to_processing: "Mine site to processing plant",
  facility_to_port: "Facility to port",
  inter_facility: "Between facilities",
  other: "Other",
};
const ACCESS_LABEL: Record<string, string> = {
  owned: "Owned",
  leased: "Leased",
  contracted: "Contracted",
  assigned_vehicle: "Assigned by a fleet owner",
  driver_only: "Driver only",
};
const CUSTODY_LABEL: Record<string, string> = {
  loading: "Loading records",
  weighing: "Weight records",
  securing: "Sealed and secured loads",
  delivery_evidence: "Signed delivery evidence",
  incident_reporting: "Incident reporting",
};

const strings = (v: unknown) =>
  Array.isArray(v) ? v.filter((x): x is string => typeof x === "string") : [];
const named = (v: unknown, labels: Record<string, string>) =>
  strings(v)
    .map((k) => labels[k] ?? k)
    .join(", ") || "Not given";

/** What the company declared in the Mineral transport section, for the reviewer. */
export function MineralDeclarationView({ data }: { data: Record<string, unknown> | undefined }) {
  const declaration = declarationOf(data);
  if (declaration === "none") {
    const items = strings(data?.["items"]);
    return (
      <p className="mb-3 text-xs text-muted-foreground">
        {data && Object.keys(data).length
          ? `Organisation declaration${typeof data["category"] === "string" ? `: ${data["category"]}` : ""}${items.length ? ` (${items.join(", ")})` : ""}. No yes or no answer on file.`
          : "No mineral haulage declaration on file."}
      </p>
    );
  }
  if (declaration === "no") {
    return (
      <p className="mb-3 text-xs text-muted-foreground">
        The operator declared that it does not transport solid minerals.
      </p>
    );
  }
  const auth = (data?.["authorisation"] ?? {}) as Record<string, string>;
  const custody = (data?.["custody"] ?? {}) as Record<string, boolean>;
  const minerals = named(data?.["minerals"], MINERAL_LABEL).replace(
    "Other",
    typeof data?.["minerals_other"] === "string" ? `Other: ${data["minerals_other"]}` : "Other",
  );
  const missingCustody = Object.keys(CUSTODY_LABEL).filter((k) => custody[k] !== true);
  return (
    <div className="mb-3 rounded-lg border border-border bg-card p-3">
      <p className="mb-2 font-display text-xs font-semibold text-[var(--brand)]">
        Mineral haulage declaration
      </p>
      <KeyValue
        items={[
          { label: "Transports solid minerals", value: "Yes" },
          { label: "Minerals", value: minerals },
          { label: "Haulage services", value: named(data?.["haulage_services"], HAULAGE_LABEL) },
          { label: "Vehicle access", value: named(data?.["vehicle_access"], ACCESS_LABEL) },
          {
            label: "Capacity",
            value:
              data?.["capacity_depends_on_assigned_vehicle"] === true
                ? "Depends on the vehicle assigned"
                : `${String(data?.["payload_tonnes_per_trip"] ?? "?")} t per trip · ${String(data?.["monthly_capacity_tonnes"] ?? "?")} t per month`,
          },
          {
            label: "Operating states",
            value: strings(data?.["operating_states"]).join(", ") || "Not given",
          },
          { label: "Corridors", value: strings(data?.["corridors"]).join(", ") || "Not given" },
          {
            label: "Authorisation",
            value:
              auth["status"] === "held"
                ? `${auth["reference"] ?? ""} · ${auth["issuer"] ?? ""} · expires ${auth["expires_on"] ?? ""}`
                : auth["status"] === "not_applicable"
                  ? `None applies: ${auth["not_applicable_reason"] ?? ""}`
                  : "Not given",
          },
          {
            label: "Custody",
            value: missingCustody.length
              ? `Not confirmed: ${missingCustody.map((k) => CUSTODY_LABEL[k]).join(", ")}`
              : "All five declarations confirmed",
          },
        ]}
      />
    </div>
  );
}
