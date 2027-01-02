// The questions of the eight step company application for exporters, processing
// companies and warehouse operators. The keys are the API contract
// (GET and PATCH /onboarding/participants/{id}/steps/{n}/).
//
// The document lists are not here on purpose: they are read from the API
// (readiness-categories), so a change to a list needs no frontend release.

import { allNigerianStates } from "./data";

export const STEP_SECTORS = ["export", "processing", "warehousing"] as const;
export type StepSector = (typeof STEP_SECTORS)[number];
export type StepNumber = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;
export const STEP_NUMBERS: StepNumber[] = [1, 2, 3, 4, 5, 6, 7, 8];

export function isStepSector(sector: string | null | undefined): sector is StepSector {
  return (STEP_SECTORS as readonly string[]).includes(sector ?? "");
}

export type Option = { value: string; label: string };

type Base = { key: string; label: string; hint?: string; placeholder?: string };
export type StepField = Base &
  (
    | { kind: "text" | "email" | "phone" | "area" | "number" | "year" }
    /** Several short answers typed with commas between them. */
    | { kind: "list" }
    | { kind: "select" | "chips"; options: Option[] }
    | { kind: "check" }
  );

/** Options stored exactly as they read. */
const same = (...labels: string[]): Option[] => labels.map((label) => ({ value: label, label }));
const keyed = (entries: Record<string, string>): Option[] =>
  Object.entries(entries).map(([value, label]) => ({ value, label }));

export const STATE_OPTIONS = same(...allNigerianStates);

/** Processing facilities use stable keys, because a rule depends on the mineral. */
export const PROCESSING_MINERALS = keyed({
  lithium_spodumene: "Lithium (spodumene)",
  tin_cassiterite: "Tin (cassiterite)",
  columbite_tantalite: "Columbite or tantalite",
  gold_ore: "Gold ore",
  barite: "Barite",
  lead_zinc: "Lead or zinc",
  iron_ore: "Iron ore",
  granite_aggregate: "Granite aggregate",
  kaolin: "Kaolin",
  gemstones: "Gemstones",
});
const MINERALS = same(...PROCESSING_MINERALS.map((m) => m.label), "Other");

/** Every processing method the API accepts today. The lists can name more. */
const KNOWN_METHODS: Record<string, string> = {
  crushing: "Crushing",
  screening: "Screening",
  milling_grinding: "Milling or grinding",
  washing: "Washing",
  sorting: "Sorting",
  beneficiation: "Beneficiation",
  gravity_separation: "Gravity separation",
  dense_media_separation: "Dense media (heavy media) separation",
  magnetic_separation: "Magnetic separation",
  flotation: "Flotation",
  concentration: "Concentration",
  drying: "Drying",
  dewatering: "Dewatering",
  calcining_roasting: "Calcining or roasting",
  blending: "Blending",
  other: "Other",
};
const BASE_METHODS = [
  "crushing",
  "screening",
  "washing",
  "sorting",
  "beneficiation",
  "gravity_separation",
  "magnetic_separation",
  "flotation",
  "concentration",
  "drying",
  "dewatering",
  "blending",
  "other",
];

export const readable = (key: string): string => {
  const text = key.replace(/_/g, " ").trim();
  return text.charAt(0).toUpperCase() + text.slice(1);
};

const GROUPS: Record<string, string> = {
  corporate_registration: "Corporate and registration",
  quality_control: "Quality and control",
  logistics_custody: "Logistics and custody",
  insurance_custody: "Insurance and custody",
  equipment_capability: "Equipment",
  occupational_health_safety: "Health and safety",
  quality_process_controls: "Quality and process controls",
};
/** The heading of a group of document lines, readable even for a group added later. */
export const groupLabel = (key: string): string => GROUPS[key] ?? readable(key);
export const methodLabel = (key: string): string => KNOWN_METHODS[key] ?? readable(key);

/**
 * The methods a company can choose: the ones the API has always accepted plus
 * any that the document list names, so a new method appears once the API has it.
 */
export function methodOptions(namedInLists: string[]): Option[] {
  const offered = new Set([...BASE_METHODS, ...namedInLists]);
  const order = Object.keys(KNOWN_METHODS);
  const place = (key: string) => {
    if (key === "other") return Number.POSITIVE_INFINITY;
    const index = order.indexOf(key);
    return index === -1 ? order.length : index;
  };
  return [...offered]
    .sort((a, b) => (place(a) === place(b) ? 0 : place(a) - place(b)))
    .map((value) => ({ value, label: methodLabel(value) }));
}

export const COLLATERAL_STORAGE = "collateral_controlled";
export const BONDED_FACILITY = "bonded_warehouse";
export const WEIGHING_SYSTEM = "weighing_system";

export const FACILITY_TYPES: Record<"processing" | "warehousing", Option[]> = {
  processing: same(
    "Crushing and screening plant",
    "Washing plant",
    "Concentration plant",
    "Beneficiation plant",
    "Screening yard",
    "Integrated processing plant",
    "Other processing plant",
  ),
  warehousing: keyed({
    covered_warehouse: "Covered warehouse",
    open_mineral_yard: "Open mineral yard",
    [BONDED_FACILITY]: "Bonded warehouse",
    container_terminal: "Container terminal",
    processing_linked_storage: "Storage linked to a processing plant",
  }),
};
export const CAPACITY_UNITS: Record<"processing" | "warehousing", Option[]> = {
  processing: keyed({ tonnes: "Tonnes", kg: "Kilograms" }),
  warehousing: keyed({ tonnes: "Tonnes", sqm: "Square metres", pallets: "Pallets" }),
};
export const STORAGE_CONDITIONS = keyed({
  ambient: "Normal conditions",
  cold_chain: "Temperature controlled",
  hazmat: "Hazardous material",
});
export const SAMPLE_CUSTODY = keyed({
  sealed_samples: "Beldium sealed samples",
  retained_splits: "Retained splits",
  both: "Both",
  none: "Neither",
});
export const EQUIPMENT_TYPES: Record<"processing" | "warehousing", Option[]> = {
  processing: keyed({
    crusher: "Crusher",
    screen: "Screen",
    washer: "Washer",
    conveyor: "Conveyor",
    feeder: "Feeder",
    mill: "Mill",
    separator: "Separator",
    concentrator: "Concentrator",
    dryer: "Dryer",
    pump: "Pump",
    [WEIGHING_SYSTEM]: "Weighing system",
    material_handling: "Material handling equipment",
    other: "Other",
  }),
  warehousing: keyed({
    forklift: "Forklift",
    wheel_loader: "Wheel loader",
    crane: "Crane or hoist",
    conveyor: "Conveyor",
    pallet_handling: "Pallet handling equipment",
    [WEIGHING_SYSTEM]: "Weighing system",
    other: "Other",
  }),
};

export const STEP_TITLES: Record<StepSector, Record<StepNumber, string>> = {
  export: {
    1: "Organisation identity",
    2: "Authorised representative",
    3: "Exporter registration",
    4: "Minerals and export activities",
    5: "Sourcing and traceability",
    6: "Regulatory readiness",
    7: "Evidence",
    8: "Review and submit",
  },
  processing: {
    1: "Organisation identity",
    2: "Authorised representative",
    3: "Processing services",
    4: "Facilities",
    5: "Equipment and technical",
    6: "Compliance requirements",
    7: "Evidence",
    8: "Review and submit",
  },
  warehousing: {
    1: "Organisation identity",
    2: "Authorised representative",
    3: "Storage services",
    4: "Warehouse facilities",
    5: "Infrastructure",
    6: "Compliance declarations",
    7: "Evidence",
    8: "Review and submit",
  },
};

export const SECTOR_NOUN: Record<StepSector, string> = {
  export: "Exporter",
  processing: "Processing company",
  warehousing: "Warehouse operator",
};

const IDENTITY: StepField[] = [
  { key: "registeredName", label: "Registered company name", kind: "text" },
  { key: "cacNumber", label: "CAC registration number", kind: "text", placeholder: "RC1234567" },
  { key: "tin", label: "Tax identification number (TIN)", kind: "text" },
  { key: "yearEstablished", label: "Year established", kind: "year", placeholder: "2018" },
  { key: "businessEmail", label: "Business email", kind: "email" },
  { key: "businessPhone", label: "Business telephone", kind: "phone" },
  { key: "address", label: "Registered office address", kind: "text" },
  { key: "state", label: "State", kind: "select", options: STATE_OPTIONS },
  { key: "lga", label: "Local government area", kind: "text" },
];
const DESCRIPTION: StepField = {
  key: "description",
  label: "What the organisation does",
  kind: "area",
};

const REPRESENTATIVE: StepField[] = [
  { key: "fullName", label: "Full name", kind: "text" },
  { key: "jobTitle", label: "Job title", kind: "text" },
  { key: "workEmail", label: "Work email", kind: "email" },
  { key: "phone", label: "Phone number", kind: "phone" },
  {
    key: "relationship",
    label: "Relationship to the organisation",
    kind: "select",
    options: same("Director", "Company secretary", "Senior manager", "Authorised agent"),
  },
];
const AUTHORISED: StepField = {
  key: "authorised",
  label: "I am authorised to act for this organisation on Beldium.",
  kind: "check",
};

const PROCESSING_ORGANISATIONS = same(
  "Private limited company",
  "Public limited company",
  "Cooperative",
  "Partnership",
  "Enterprise or business name",
);
const WAREHOUSE_ORGANISATIONS = same(
  "Independent mineral warehouse operator",
  "Commercial warehouse company",
  "Mineral aggregation and storage provider",
  "Integrated logistics and warehousing provider",
  "Processing company with storage facilities",
  "Bonded warehouse operator",
  "Other mineral storage service provider",
);

const CUSTOMERS = same(
  "Miners",
  "Traders and aggregators",
  "Processing companies",
  "Exporters",
  "Manufacturers",
  "Government",
  "Other",
);

/**
 * The plain questions of each step. Facilities (step 4), equipment rows (step
 * 5) and the document lines (steps 6 and 7) have their own shapes and are
 * handled in operator-steps.ts.
 */
export const STEP_FIELDS: Record<StepSector, Partial<Record<StepNumber, StepField[]>>> = {
  export: {
    1: [
      ...IDENTITY,
      { key: "primaryActivity", label: "Primary business activity", kind: "text" },
      DESCRIPTION,
    ],
    2: [
      ...REPRESENTATIVE,
      {
        key: "signatoryDesignation",
        label: "Authorised signatory designation",
        kind: "text",
        placeholder: "Managing director",
      },
      AUTHORISED,
    ],
    3: [
      {
        key: "registrationStatus",
        label: "Exporter registration status",
        kind: "select",
        options: same("Registered", "Renewal in progress", "First registration in progress"),
      },
      {
        key: "nepcReference",
        label: "NEPC registration reference",
        kind: "text",
        hint: "If it has not been issued, write: Not yet issued.",
      },
      {
        key: "mineralAuthorisation",
        label: "Mineral trading or export authorisation held",
        kind: "text",
      },
      { key: "issuingAuthority", label: "Issuing authority", kind: "text" },
      { key: "authorisationReference", label: "Authorisation reference", kind: "text" },
      { key: "operatingScope", label: "What the authorisation covers", kind: "area" },
    ],
    4: [
      { key: "mineralProducts", label: "Mineral products", kind: "chips", options: MINERALS },
      {
        key: "sourcingStates",
        label: "States you source from",
        kind: "chips",
        options: STATE_OPTIONS,
      },
      {
        key: "productForm",
        label: "Product form",
        kind: "select",
        options: same("Ore", "Concentrate", "Processed", "More than one form"),
      },
      {
        key: "sourcingModel",
        label: "Sourcing model",
        kind: "select",
        options: same(
          "Own mine",
          "Licensed miners",
          "Licensed traders or aggregators",
          "More than one of these",
        ),
      },
      {
        key: "destinationCountries",
        label: "Destination countries",
        kind: "list",
        placeholder: "China, United Arab Emirates",
        hint: "Put a comma between countries.",
      },
      { key: "buyerCategory", label: "Buyer or offtaker category", kind: "text" },
      { key: "productDescription", label: "Product description", kind: "area" },
      { key: "activityDescription", label: "Export activity description", kind: "area" },
    ],
    5: [
      {
        key: "sourceType",
        label: "Main mineral source",
        kind: "select",
        options: same("Own mine", "Third party mine", "Aggregator or trader", "Processing plant"),
      },
      {
        key: "supplierIdentification",
        label: "How you identify mines and suppliers",
        kind: "area",
      },
      { key: "originDeclaration", label: "How you record mineral origin", kind: "area" },
      { key: "supplierVerification", label: "How you check suppliers", kind: "area" },
      { key: "acquisitionRecords", label: "Purchase and acquisition records", kind: "area" },
      { key: "aggregationArrangements", label: "Aggregation arrangements", kind: "area" },
      { key: "materialIdentification", label: "How material is identified", kind: "area" },
      { key: "chainOfCustody", label: "Chain of custody arrangements", kind: "area" },
      { key: "weighingControls", label: "Weighing and quantity controls", kind: "area" },
      { key: "assayEvidence", label: "Assay evidence arrangements", kind: "area" },
      { key: "recordkeeping", label: "Traceability record keeping", kind: "area" },
    ],
  },
  processing: {
    1: [
      ...IDENTITY,
      {
        key: "organisationType",
        label: "Organisation type",
        kind: "select",
        options: PROCESSING_ORGANISATIONS,
      },
      DESCRIPTION,
    ],
    2: [...REPRESENTATIVE, AUTHORISED],
    3: [
      // primaryMethod and methods take their options from the API's lists.
      {
        key: "minerals",
        label: "Minerals you process",
        kind: "chips",
        options: PROCESSING_MINERALS,
      },
      {
        key: "operatingStates",
        label: "States you operate in",
        kind: "chips",
        options: STATE_OPTIONS,
      },
      {
        key: "customerCategories",
        label: "Customers you serve",
        kind: "chips",
        options: CUSTOMERS,
      },
      {
        key: "monthlyCapacityKg",
        label: "Monthly processing capacity (kilograms)",
        kind: "number",
        placeholder: "500000",
        hint: "1 tonne is 1,000 kilograms.",
      },
      {
        key: "serviceModel",
        label: "Service model",
        kind: "select",
        options: same("Own material", "Toll processing for others", "Both"),
      },
      { key: "feedstock", label: "Feedstock", kind: "text", placeholder: "Run of mine ore" },
      { key: "inputForm", label: "Form of material received", kind: "text" },
      { key: "outputForm", label: "Form of finished product", kind: "text" },
    ],
    5: [
      { key: "processFlow", label: "Process flow", kind: "area" },
      { key: "feedstockHandling", label: "Feedstock handling", kind: "area" },
      { key: "productRecovery", label: "Product recovery", kind: "area" },
      { key: "tailingsManagement", label: "Tailings or waste management", kind: "area" },
      { key: "segregation", label: "How material is kept apart", kind: "area" },
      { key: "samplingPoints", label: "Quality sampling points", kind: "area" },
      { key: "weighing", label: "Weighing and measurement", kind: "area" },
      { key: "monitoring", label: "Process monitoring", kind: "area" },
    ],
  },
  warehousing: {
    1: [
      ...IDENTITY,
      {
        key: "organisationType",
        label: "Organisation type",
        kind: "select",
        options: WAREHOUSE_ORGANISATIONS,
      },
      DESCRIPTION,
    ],
    2: [...REPRESENTATIVE, AUTHORISED],
    3: [
      {
        key: "primaryService",
        label: "Main storage service",
        kind: "select",
        options: same(
          "Bulk mineral storage",
          "Bagged mineral storage",
          "Mineral aggregation",
          "Container storage",
          "Transit storage",
          "Storage linked to processing",
          "Export consolidation",
          "Collateral controlled storage",
        ),
      },
      {
        key: "ownershipModel",
        label: "Ownership or lease model",
        kind: "select",
        options: same("Owned", "Leased", "Both"),
      },
      {
        key: "storageTypes",
        label: "Storage types",
        kind: "chips",
        options: keyed({
          covered: "Covered",
          open_yard: "Open yard",
          bulk: "Bulk",
          bagged: "Bagged or palletised",
          container: "Container",
          [COLLATERAL_STORAGE]: "Collateral controlled",
        }),
      },
      { key: "minerals", label: "Minerals you store", kind: "chips", options: MINERALS },
      {
        key: "customerCategories",
        label: "Customers you serve",
        kind: "chips",
        options: CUSTOMERS,
      },
      {
        key: "operatingGeography",
        label: "States you serve",
        kind: "chips",
        options: STATE_OPTIONS,
      },
      {
        key: "operatingSchedule",
        label: "Operating schedule",
        kind: "text",
        placeholder: "Monday to Saturday, 7 AM to 6 PM",
      },
    ],
    5: [
      { key: "storageZones", label: "Storage zones", kind: "area" },
      { key: "segregation", label: "How material is kept apart", kind: "area" },
      { key: "loading", label: "Loading and unloading", kind: "area" },
      {
        key: "weighbridge",
        label: "Weighbridge",
        kind: "select",
        options: same("On site", "Approved external service", "Not available"),
      },
      { key: "security", label: "Security arrangements", kind: "area" },
      { key: "accessControl", label: "Access control", kind: "area" },
      { key: "fireSafety", label: "Fire safety arrangements", kind: "area" },
      { key: "environmentalControls", label: "Environmental controls", kind: "area" },
      { key: "maintenance", label: "Maintenance arrangements", kind: "area" },
      { key: "inventoryProcedures", label: "Inventory management procedures", kind: "area" },
    ],
    6: [
      { key: "corporateRegistration", label: "Corporate registration", kind: "area" },
      {
        key: "facilityOccupation",
        label: "Facility ownership or lawful occupation",
        kind: "area",
      },
      {
        key: "authorisations",
        label: "Facility and mineral handling authorisations",
        kind: "area",
      },
      { key: "hseFireSafety", label: "Health, safety and fire procedures", kind: "area" },
      { key: "environmentalControls", label: "Environmental controls", kind: "area" },
      { key: "securityProcedures", label: "Security procedures", kind: "area" },
      { key: "insurance", label: "Insurance", kind: "area" },
      { key: "custodyStockControl", label: "Custody and stock control", kind: "area" },
      {
        key: "bondedAuthorisationBasis",
        label: "Customs authorisation for bonded facilities",
        kind: "area",
      },
      {
        key: "collateralControlArrangements",
        label: "Collateral control arrangements",
        kind: "area",
      },
    ],
  },
};
