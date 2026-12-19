import { useSyncExternalStore } from "react";

import type { LogisticsDomainKey } from "./api/logistics";
import { dataPlatformOf, type DataPlatformAnswers } from "./data-platform";

/**
 * The operator application draft, kept in the browser until it is submitted
 * to the API (lib/api/onboarding.ts). Records the API has already created are
 * remembered in `server`, so a failed submission resumes instead of creating
 * duplicates.
 */

export const participantTypes = [
  "Logistics Company / Fleet Operator",
  "Independent Transport Operator",
  "Sample / Courier Logistics Provider",
  "Mineral Haulage Operator",
  "Freight / Cargo Operator",
] as const;

export type SignupRole = "org_admin" | "org_staff" | "independent";

export const roles = [
  "Organisation Administrator",
  "Logistics Manager",
  "Operations Manager",
  "Fleet Manager",
  "Transport Coordinator",
  "Dispatcher",
  "Driver Manager",
  "Safety / HSE Officer",
  "Compliance Officer",
  "Finance Officer",
  "Other",
];

export const services = [
  "Sample Transportation",
  "Mineral Haulage",
  "Mine to Laboratory",
  "Mine to Warehouse",
  "Mine to Processor",
  "Warehouse to Processor",
  "Processor to Export",
  "Port Transportation",
  "Long Haul Transportation",
  "Interstate Transportation",
  "Last Mile Delivery",
  "Other",
];

/**
 * The document checklist the API measures every Logistics application against.
 *
 * This mirrors LOGISTICS_DOCUMENTS in the backend (compliance/logistics_documents.py)
 * and the `type` keys must match it exactly: the API counts a document toward
 * submission only when it is filed under one of the required keys. Keep the two
 * lists in step. GET /logistics/applications/{id}/checklist/ returns the live
 * list for an application that already exists.
 */
export type ChecklistItem = {
  /** The key the API files the document under. */
  type: string;
  title: string;
  required: boolean;
  /** Shown beside an optional item so the operator can tell whether it is theirs. */
  appliesWhen: string;
  domain: LogisticsDomainKey;
};

export const documentChecklist: ChecklistItem[] = [
  {
    type: "logistics_cac_incorporation",
    title: "CAC incorporation evidence",
    required: true,
    appliesWhen: "",
    domain: "corporate",
  },
  {
    type: "logistics_tax_documentation",
    title: "Tax documentation",
    required: true,
    appliesWhen: "",
    domain: "corporate",
  },
  {
    type: "logistics_representative_declaration",
    title: "Authorized representative declaration",
    required: true,
    appliesWhen: "",
    domain: "corporate",
  },
  {
    type: "logistics_transport_authorization",
    title: "Applicable transport authorization",
    required: false,
    appliesWhen: "",
    domain: "regulatory",
  },
  {
    type: "logistics_mineral_haulage_authorization",
    title: "Applicable mineral haulage authorization",
    required: false,
    appliesWhen: "If you haul minerals or bulk cargo",
    domain: "mineral",
  },
  {
    type: "logistics_vehicle_schedule",
    title: "Vehicle registration and roadworthiness schedule",
    required: true,
    appliesWhen: "",
    domain: "fleet",
  },
  {
    type: "logistics_lease_declaration",
    title: "Lease / contracted fleet declaration",
    required: false,
    appliesWhen: "If any vehicle is leased or contracted",
    domain: "fleet",
  },
  {
    type: "logistics_driver_schedule",
    title: "Driver licence and competence schedule",
    required: true,
    appliesWhen: "",
    domain: "driver",
  },
  {
    type: "logistics_maintenance_procedures",
    title: "Maintenance and safety procedures",
    required: true,
    appliesWhen: "",
    domain: "hs",
  },
  {
    type: "logistics_cargo_custody_procedure",
    title: "Cargo custody and delivery procedure",
    required: false,
    appliesWhen: "If you haul minerals or bulk cargo",
    domain: "mineral",
  },
  {
    type: "logistics_container_seal_procedure",
    title: "Container seal procedure",
    required: false,
    appliesWhen: "If you run container trucks",
    domain: "operational",
  },
  {
    type: "logistics_vehicle_insurance",
    title: "Commercial vehicle insurance declaration",
    required: true,
    appliesWhen: "",
    domain: "insurance",
  },
  {
    type: "logistics_hse_declaration",
    title: "Journey management and HSE declaration",
    required: true,
    appliesWhen: "",
    domain: "hs",
  },
  {
    type: "logistics_hazardous_cargo_procedure",
    title: "Hazardous cargo handling procedure",
    required: false,
    appliesWhen: "If you carry hazardous cargo",
    domain: "hs",
  },
  {
    type: "logistics_corridor_risk_declaration",
    title: "Interstate corridor risk declaration",
    required: false,
    appliesWhen: "If you operate in more than one state",
    domain: "operational",
  },
];

const ALL_DOMAINS: LogisticsDomainKey[] = [
  "corporate",
  "regulatory",
  "fleet",
  "driver",
  "insurance",
  "hs",
  "operational",
  "mineral",
  "data",
];

/** The backend makes the mineral domain applicable when any service mentions minerals. */
export function requiredDomains(servicesChosen: string[]): LogisticsDomainKey[] {
  const mineral = servicesChosen.some((s) => s.toLowerCase().includes("mineral"));
  return ALL_DOMAINS.filter((d) => d !== "mineral" || mineral);
}

/** Required checklist items with no file attached yet. */
export function outstandingDocuments(docs: { documentType: string }[]) {
  return documentChecklist.filter(
    (item) => item.required && !docs.some((d) => d.documentType === item.type),
  );
}

/** The vehicle tracking question asked on the compliance step. */
export const TRACKING_QUESTION = "Do vehicles have active tracking?";

export const complianceQuestions = [
  TRACKING_QUESTION,
  "Do you maintain vehicle inspection records?",
  "Do you verify drivers before assignment?",
  "Do you maintain driver licence expiry records?",
  "Do you operate journey management procedures?",
  "Do you maintain incident records?",
  "Do you maintain vehicle maintenance records?",
  "Do you support chain of custody?",
  "Do you maintain pickup and delivery evidence?",
  "Do you maintain quantity / cargo handover records?",
  "Do you have emergency response procedures?",
];

/**
 * Data & Platform answers for the organisation path. Tracking is asked once,
 * on the compliance step: "Partially" still means some vehicles are tracked,
 * so it counts as yes and drivers must be told.
 */
export function orgDataPlatform(d: DraftState): DataPlatformAnswers {
  const tracking = d.compliance[TRACKING_QUESTION];
  return {
    ...dataPlatformOf(d.dataPlatform),
    activeTracking: !tracking ? "" : tracking === "No" ? "no" : "yes",
  };
}

export const declarations = [
  "Information provided is accurate",
  "Documents are authentic",
  "Vehicles and drivers submitted belong to or are authorised for the organisation",
  "Beldium may verify submitted information",
  "The organisation agrees to Beldium compliance and audit requirements",
];

export type VehicleRecord = {
  id: string;
  registration: string;
  vin: string;
  type: string;
  make: string;
  model: string;
  year: string;
  capacity: string;
  ownership: string;
  operatingStatus: string;
  trackerInstalled: string;
  trackerId: string;
  insurer: string;
  insuranceExpiry: string;
  roadworthinessExpiry: string;
};

export type DriverRecord = {
  id: string;
  name: string;
  phone: string;
  nationalId: string;
  licenceNumber: string;
  licenceClass: string;
  expiryDate: string;
  medicalExpiry: string;
  yearsExperience: string;
  assignedVehicle: string;
  training: string;
  safetyStatus: string;
};

export type DocumentRecord = {
  id: string;
  group: string;
  domain: LogisticsDomainKey;
  /** The checklist title, for display. */
  type: string;
  /** The checklist key the API files it under. */
  documentType: string;
  number: string;
  issuingAuthority: string;
  issueDate: string;
  expiryDate: string;
  related: string;
  fileName: string;
};

export type Organisation = {
  requestedRole: string;
  name: string;
  registrationNumber: string;
  tin: string;
  orgType: string;
  registeredAddress: string;
  operatingAddress: string;
  state: string;
  lga: string;
  email: string;
  phone: string;
  website: string;
  primaryContact: string;
  yearEstablished: string;
  employees: string;
};

export type Capability = {
  participantType: string;
  services: string[];
  operatingStates: string;
  routesCovered: string;
  minerals: string;
  vehicleCategories: string;
  fleetSize: string;
  maxCapacity: string;
  tracking: string;
  security: string;
  sampleCustody: string;
};

/** Ids of records the API already holds for this draft, keyed by local id. */
export type ServerIds = {
  organisation?: string | undefined;
  company?: string | undefined;
  application?: string | undefined;
  sections: string[];
  vehicles: Record<string, string>;
  drivers: Record<string, string>;
  documents: Record<string, string>;
};

export type DraftState = {
  /** The account this draft belongs to; a different sign-in starts afresh. */
  owner?: string | undefined;
  organisation?: Organisation | undefined;
  capability?: Capability | undefined;
  vehicles: VehicleRecord[];
  drivers: DriverRecord[];
  documents: DocumentRecord[];
  compliance: Record<string, string>;
  declarations: string[];
  /** Absent on drafts saved before the Data & Platform questions; read it through orgDataPlatform(). */
  dataPlatform?: DataPlatformAnswers | undefined;
  wizard?: { current: number; completed: number[] } | undefined;
  server: ServerIds;
};

export const emptyOrganisation: Organisation = {
  requestedRole: "Organisation Administrator",
  name: "",
  registrationNumber: "",
  tin: "",
  orgType: "Limited Liability Company",
  registeredAddress: "",
  operatingAddress: "",
  state: "",
  lga: "",
  email: "",
  phone: "",
  website: "",
  primaryContact: "",
  yearEstablished: "",
  employees: "",
};

export const emptyCapability: Capability = {
  participantType: participantTypes[0],
  services: [],
  operatingStates: "",
  routesCovered: "",
  minerals: "",
  vehicleCategories: "",
  fleetSize: "",
  maxCapacity: "",
  tracking: "",
  security: "",
  sampleCustody: "",
};

const KEY = "beldium-logistics-application-draft";
const empty = (): DraftState => ({
  vehicles: [],
  drivers: [],
  documents: [],
  compliance: {},
  declarations: [],
  server: { sections: [], vehicles: {}, drivers: {}, documents: {} },
});

let state: DraftState = empty();
let loaded = false;
const listeners = new Set<() => void>();

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (raw) state = { ...empty(), ...JSON.parse(raw) };
    // A draft started against an older checklist keeps only what is still on it
    // (or already with the API).
    state.documents = state.documents.filter(
      (d) =>
        state.server.documents[d.id] || documentChecklist.some((i) => i.type === d.documentType),
    );
  } catch {
    /* A corrupt or blocked draft just starts empty. */
  }
}

function commit(next: DraftState) {
  state = next;
  try {
    if (typeof window !== "undefined") window.localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    /* Private mode: the draft lives for this tab only. */
  }
  listeners.forEach((l) => l());
}

export function getState() {
  load();
  return state;
}

export function setState(update: Partial<DraftState> | ((s: DraftState) => Partial<DraftState>)) {
  load();
  const patch = typeof update === "function" ? update(state) : update;
  commit({ ...state, ...patch });
}

/** Replaces rather than merges, so optional keys don't survive. */
export function resetState(owner?: string) {
  load();
  commit({ ...empty(), owner });
}

export function recordServerId(patch: Partial<ServerIds>) {
  setState((s) => ({ server: { ...s.server, ...patch } }));
}

function subscribe(l: () => void) {
  listeners.add(l);
  return () => listeners.delete(l);
}

const serverSnapshot = empty();
export function useDraft() {
  return useSyncExternalStore(subscribe, getState, () => serverSnapshot);
}

export const uid = (p: string) => `${p}-${Math.random().toString(36).slice(2, 9).toUpperCase()}`;
