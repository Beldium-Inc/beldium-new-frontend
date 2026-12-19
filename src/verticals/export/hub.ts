// The Export Hub: the exporters' own workspace on export.beldium.com.
//
// The eight-step organisation onboarding and the shipment readiness records
// below have no back end yet (see export-backend-needs.md for Leke), so they
// are practice data held in this browser, one store per signed-in account.
// Every screen that shows them says so. Nothing here is sent to Beldium,
// customs or any regulator.

import * as React from "react";

// ---------------------------------------------------------------------------
// Organisation onboarding (eight steps)
// ---------------------------------------------------------------------------

export const ONBOARDING_STEPS = [
  "Organisation identity",
  "Authorised representative",
  "Exporter registration",
  "Minerals & export activities",
  "Sourcing & traceability",
  "Regulatory & operations",
  "Evidence readiness",
  "Review & submit",
] as const;

/** A field on one of the first five steps: label, key and whether it can be left blank. */
export type OnboardingField = { label: string; key: string; optional?: boolean };

export const STEP_FIELDS: Record<number, OnboardingField[]> = {
  0: [
    { label: "Registered company name", key: "company" },
    { label: "CAC registration number", key: "cac" },
    { label: "Tax Identification Number", key: "tin" },
    { label: "Business email", key: "email" },
    { label: "Business telephone", key: "phone" },
    { label: "Registered office address", key: "address" },
    { label: "State", key: "state" },
    { label: "Local Government Area", key: "lga" },
    { label: "Website (optional)", key: "website", optional: true },
    { label: "Year established", key: "year" },
    { label: "Primary business activity", key: "business" },
    { label: "Exporter description", key: "description" },
  ],
  1: [
    { label: "Full name", key: "name" },
    { label: "Job title", key: "title" },
    { label: "Work email", key: "email" },
    { label: "Phone number", key: "phone" },
    { label: "Relationship to organisation", key: "relationship" },
    { label: "Authorised signatory designation", key: "signatory" },
  ],
  2: [
    { label: "Exporter registration status", key: "status" },
    { label: "NEPC registration reference", key: "nepc" },
    { label: "NEPC issue date (if available)", key: "issued", optional: true },
    { label: "Expiry or renewal date (if applicable)", key: "expires", optional: true },
    { label: "Relevant mineral trading/export authorisation", key: "authorization" },
    { label: "Issuing authority", key: "authority" },
    { label: "Authorisation reference", key: "reference" },
    { label: "Operating scope", key: "scope" },
  ],
  3: [
    { label: "Mineral products (comma-separated)", key: "minerals" },
    { label: "Product form: ore, concentrate or processed", key: "form" },
    { label: "Product description", key: "product" },
    { label: "Sourcing states", key: "states" },
    { label: "Sourcing model", key: "model" },
    { label: "Destination countries", key: "destinations" },
    { label: "Buyer/offtaker category", key: "buyers" },
    { label: "Export activity description", key: "description" },
  ],
  4: [
    { label: "Primary mineral source type", key: "source" },
    { label: "Mine operator/supplier identification", key: "supplier" },
    { label: "Mineral origin declaration", key: "origin" },
    { label: "Supplier verification process", key: "verification" },
    { label: "Acquisition records", key: "acquisition" },
    { label: "Aggregation arrangements", key: "aggregation" },
    { label: "Material identification", key: "identification" },
    { label: "Chain-of-custody arrangements", key: "custody" },
    { label: "Weighing and quantity controls", key: "weighing" },
    { label: "Assay evidence arrangements", key: "assay" },
    { label: "Traceability recordkeeping", key: "traceability" },
  ],
};

/** Readiness categories used on step 6 (regulatory and operations) and step 7 (evidence). */
export const READINESS_GROUPS: Record<string, string[]> = {
  "Corporate and registration": [
    "CAC incorporation evidence",
    "Tax documentation",
    "NEPC registration evidence",
    "Mineral trading/export authorisation",
    "Authorised representative declaration",
  ],
  "Mineral sourcing": [
    "Supplier identification",
    "Mineral origin records",
    "Source authorisation evidence",
    "Chain-of-custody procedures",
  ],
  "Quality and control": [
    "Sampling procedures",
    "Laboratory testing arrangements",
    "Assay report availability",
    "Quality certificate management",
    "Product identification procedures",
  ],
  "Logistics and custody": [
    "Transport arrangements",
    "Warehouse/consolidation arrangements",
    "Cargo handling controls",
    "Material movement records",
    "Shipment security arrangements",
  ],
  Governance: [
    "Record retention",
    "Compliance contact",
    "Document control",
    "Incident reporting",
    "Buyer and transaction records",
  ],
};

export const READINESS_OPTIONS = [
  "Available",
  "In preparation",
  "Not available",
  "Not applicable (explanation pending)",
] as const;

export const READINESS_ITEMS: { group: string; name: string }[] = Object.entries(
  READINESS_GROUPS,
).flatMap(([group, names]) => names.map((name) => ({ group, name })));

export type EvidenceDeclaration = { ready: boolean; filename: string };

export type HubApplication = {
  /** Answers per step, keyed by the step index as a string. */
  sections: Record<string, Record<string, string>>;
  evidence: Record<string, EvidenceDeclaration>;
  declarations: Record<string, boolean>;
  step: number;
  status: "Draft" | "Submitted";
  reference: string;
  submittedAt: string;
};

export function emptyApplication(): HubApplication {
  return {
    sections: {},
    evidence: {},
    declarations: {},
    step: 0,
    status: "Draft",
    reference: "",
    submittedAt: "",
  };
}

/** The fields still blank on a step that has fields, by label. */
export function missingFields(application: HubApplication, step: number): string[] {
  const answers = application.sections[String(step)] ?? {};
  return (STEP_FIELDS[step] ?? [])
    .filter((f) => !f.optional && !(answers[f.key] ?? "").trim())
    .map((f) => f.label);
}

// ---------------------------------------------------------------------------
// Shipments and their evidence readiness
// ---------------------------------------------------------------------------

export type HubShipment = {
  id: string;
  reference: string;
  mineral: string;
  product: string;
  quantity: string;
  destination: string;
  buyer: string;
  port: string;
  origin: string;
  grade: string;
  invoice: string;
  nxp: string;
  assay: string;
  status: "Draft" | "Submitted";
  createdAt: string;
};

export type ShipmentFieldKey = Exclude<
  keyof HubShipment,
  "id" | "reference" | "status" | "createdAt"
>;

/** The fields on the new shipment form, with their labels. */
export const SHIPMENT_FORM_FIELDS: { label: string; key: ShipmentFieldKey }[] = [
  { label: "Mineral product", key: "mineral" },
  { label: "Product form", key: "product" },
  { label: "Quantity and unit", key: "quantity" },
  { label: "Destination country", key: "destination" },
  { label: "Buyer / consignee", key: "buyer" },
  { label: "Port of exit", key: "port" },
  { label: "Mineral source / origin", key: "origin" },
  { label: "Declared grade (optional)", key: "grade" },
  { label: "Commercial invoice reference (placeholder)", key: "invoice" },
  { label: "NXP reference (if applicable)", key: "nxp" },
  { label: "Assay evidence filename (placeholder)", key: "assay" },
];

/** What a shipment needs before review, by category. Readiness counts the supplied ones. */
export const SHIPMENT_REQUIREMENTS: { label: string; key: ShipmentFieldKey; category: string }[] = [
  { label: "Mineral product declaration", key: "mineral", category: "Product" },
  { label: "Product form", key: "product", category: "Product" },
  { label: "Declared quantity and unit", key: "quantity", category: "Product" },
  { label: "Destination country", key: "destination", category: "Commercial" },
  { label: "Buyer / consignee", key: "buyer", category: "Commercial" },
  { label: "Port of exit", key: "port", category: "Logistics" },
  { label: "Source and mineral origin", key: "origin", category: "Traceability" },
  { label: "Declared grade", key: "grade", category: "Quality" },
  { label: "Commercial invoice reference", key: "invoice", category: "Commercial" },
  { label: "NXP documentation (where applicable)", key: "nxp", category: "Financial" },
  { label: "Independent assay evidence", key: "assay", category: "Quality" },
];

/** The four fields a shipment cannot be saved or submitted without. */
export const SHIPMENT_REQUIRED: ShipmentFieldKey[] = [
  "mineral",
  "quantity",
  "destination",
  "buyer",
];

export function shipmentReadiness(shipment: HubShipment): { complete: number; percent: number } {
  const complete = SHIPMENT_REQUIREMENTS.filter(({ key }) => shipment[key].trim()).length;
  return { complete, percent: Math.round((complete / SHIPMENT_REQUIREMENTS.length) * 100) };
}

function newReference(prefix: string): string {
  return `${prefix}-${Date.now().toString(36).toUpperCase()}`;
}

function newId(): string {
  return typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

// ---------------------------------------------------------------------------
// Browser storage, one record per signed-in account
// ---------------------------------------------------------------------------

type HubData = { application: HubApplication | null; shipments: HubShipment[] };

const STORAGE_PREFIX = "beldium-export-hub-practice-v1:";
const EMPTY: HubData = { application: null, shipments: [] };

function read(key: string): HubData {
  if (typeof window === "undefined") return EMPTY;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return EMPTY;
    const parsed = JSON.parse(raw) as Partial<HubData>;
    return {
      application: parsed.application ?? null,
      shipments: Array.isArray(parsed.shipments) ? parsed.shipments : [],
    };
  } catch {
    return EMPTY;
  }
}

/** Writes the record; false when the browser refuses (private mode, storage full). */
function write(key: string, data: HubData): boolean {
  try {
    window.localStorage.setItem(key, JSON.stringify(data));
    return true;
  } catch {
    return false;
  }
}

/**
 * The signed-in exporter's practice record: the organisation onboarding draft
 * and the shipment drafts. Each change is written to this browser at once and
 * the call says whether the write worked.
 */
export function useExportHub(accountId: string | null) {
  const key = accountId ? `${STORAGE_PREFIX}${accountId}` : null;
  const [data, setData] = React.useState<HubData>(() => (key ? read(key) : EMPTY));

  React.useEffect(() => {
    setData(key ? read(key) : EMPTY);
  }, [key]);

  const commit = React.useCallback(
    (next: HubData): boolean => {
      if (!key) return false;
      const ok = write(key, next);
      if (ok) setData(next);
      return ok;
    },
    [key],
  );

  const saveApplication = React.useCallback(
    (application: HubApplication) => commit({ ...read(key ?? ""), application }),
    [commit, key],
  );

  const submitApplication = React.useCallback(
    (application: HubApplication): HubApplication | null => {
      const submitted: HubApplication = {
        ...application,
        status: "Submitted",
        reference: application.reference || newReference("BEC-EXP"),
        submittedAt: new Date().toISOString(),
      };
      return commit({ ...read(key ?? ""), application: submitted }) ? submitted : null;
    },
    [commit, key],
  );

  const createShipment = React.useCallback(
    (fields: Record<ShipmentFieldKey, string>): HubShipment | null => {
      const record: HubShipment = {
        ...fields,
        id: newId(),
        reference: newReference("BEC-SHP"),
        status: "Draft",
        createdAt: new Date().toISOString(),
      };
      const current = read(key ?? "");
      return commit({ ...current, shipments: [...current.shipments, record] }) ? record : null;
    },
    [commit, key],
  );

  const saveShipment = React.useCallback(
    (shipment: HubShipment): boolean => {
      const current = read(key ?? "");
      return commit({
        ...current,
        shipments: current.shipments.map((s) => (s.id === shipment.id ? shipment : s)),
      });
    },
    [commit, key],
  );

  return {
    ready: key !== null,
    application: data.application,
    shipments: data.shipments,
    saveApplication,
    submitApplication,
    createShipment,
    saveShipment,
  };
}
