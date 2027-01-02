// The rules of the eight step company application: what each step holds, which
// document lines apply, what is still missing and what is sent to the API. The
// API checks the same things again and its answer is the one that counts.

import {
  BONDED_FACILITY,
  COLLATERAL_STORAGE,
  STEP_FIELDS,
  STEP_NUMBERS,
  WEIGHING_SYSTEM,
  type StepField,
  type StepNumber,
  type StepSector,
} from "./operator-fields";

// What the API sends

export type ReadinessCategory = {
  key: string;
  label: string;
  group: string;
  /** "organisation" is asked once; "facility" once for every facility. */
  scope: string;
  /** Empty when the line always applies, otherwise the methods that bring it in. */
  methods: string[];
  number?: number;
};

export type ReadinessCatalogue = {
  sector: StepSector;
  /** True while the applications are still closed to companies. */
  provisional: boolean;
  /** Set once the lists are the confirmed ones. Some rules start with them. */
  version?: string;
  categories: ReadinessCategory[];
};

/** A document held by the application, current versions only. */
export type StepDocument = {
  title: string;
  facility_id?: string;
  equipment_id?: string;
  file_name: string;
  is_current?: boolean;
};

export type StepData = Record<string, unknown>;

// What the form holds. Numbers stay as typed until they are sent.

export type FacilityRow = {
  id: string;
  name: string;
  address: string;
  state: string;
  lga: string;
  capacity: string;
  capacityUnit: string;
  facilityType: string;
  storageCondition: string;
  minerals: string[];
  methods: string[];
  sampleCustody: string;
};

export type EquipmentRow = {
  id: string;
  name: string;
  equipmentType: string;
  facilityId: string;
  quantity: string;
  manufacturer: string;
  model: string;
  serialNumber: string;
};

/** One answer on step 6: does this line apply, or how ready is it. */
export type CheckRow = { category: string; status: string; explanation: string };

/** One document line on step 7. */
export type EvidenceRow = {
  category: string;
  facilityId: string;
  equipmentId: string;
  status: string;
  explanation: string;
  reference: string;
  evidenceType: string;
};

export type StepForm = {
  values: Record<string, unknown>;
  facilities: FacilityRow[];
  equipment: EquipmentRow[];
  checks: CheckRow[];
  evidence: EvidenceRow[];
};

export type Forms = Record<StepNumber, StepForm>;

export const READINESS_STATUSES = [
  { value: "available", label: "Available" },
  { value: "in_preparation", label: "In preparation" },
  { value: "not_available", label: "Not available" },
  { value: "not_applicable", label: "Not applicable" },
];
export const APPLICABILITY_STATUSES = [
  { value: "applicable", label: "Applies" },
  { value: "not_applicable", label: "Does not apply" },
];
export const EVIDENCE_TYPES = [
  { value: "eia_approval", label: "The approval" },
  { value: "not_required_decision", label: "The regulator's decision that none is required" },
];

export const NO_BONDED = "Not applicable. No bonded facility is declared in step 4.";
export const NO_COLLATERAL =
  "Not applicable. No collateral controlled storage is declared in step 3.";
const NO_REFERENCE = "None";

const ENVIRONMENTAL_ASSESSMENT = "environmental_assessment";
const ENVIRONMENTAL_APPROVAL = "environmental_approval";
const WEIGHING_CALIBRATION = "weighing_calibration";

// Reading values of any shape

const text = (value: unknown): string =>
  typeof value === "string" ? value : typeof value === "number" ? String(value) : "";
const texts = (value: unknown): string[] =>
  Array.isArray(value) ? value.filter((v): v is string => typeof v === "string") : [];
const rows = (value: unknown): StepData[] =>
  Array.isArray(value)
    ? value.filter((v): v is StepData => typeof v === "object" && v !== null && !Array.isArray(v))
    : [];

export const emptyForm = (): StepForm => ({
  values: {},
  facilities: [],
  equipment: [],
  checks: [],
  evidence: [],
});

export const emptyFacility = (sector: StepSector): FacilityRow => ({
  id: "",
  name: "",
  address: "",
  state: "",
  lga: "",
  capacity: "",
  capacityUnit: "tonnes",
  facilityType: "",
  storageCondition: sector === "processing" ? "ambient" : "",
  minerals: [],
  methods: [],
  sampleCustody: "",
});

export const emptyEquipment = (facilityId = ""): EquipmentRow => ({
  id: "",
  name: "",
  equipmentType: "",
  facilityId,
  quantity: "1",
  manufacturer: "",
  model: "",
  serialNumber: "",
});

export const hasFacilities = (sector: StepSector): sector is "processing" | "warehousing" =>
  sector !== "export";
const equipmentKey = (sector: StepSector) =>
  sector === "processing" ? "equipment" : "handlingEquipment";
const checksKey = (sector: StepSector) =>
  sector === "export" ? "regulatoryReadiness" : "applicability";
/** Step 6 is a list of lines for exporters and processors, and plain questions for warehouses. */
export const hasChecks = (sector: StepSector): boolean => sector !== "warehousing";

/** What the API saved for a step, as the form holds it. */
export function toForm(sector: StepSector, step: StepNumber, data: StepData): StepForm {
  const form = emptyForm();
  form.values = { ...data };
  if (step === 4 && hasFacilities(sector)) {
    form.facilities = rows(data["facilities"]).map((row) => ({
      id: text(row["id"]),
      name: text(row["name"]),
      address: text(row["address"]),
      state: text(row["state"]),
      lga: text(row["lga"]),
      capacity: text(row["capacity"]),
      capacityUnit: text(row["capacityUnit"]) || "tonnes",
      facilityType: text(row["facilityType"]),
      storageCondition: text(row["storageCondition"]) || (sector === "processing" ? "ambient" : ""),
      minerals: texts(row["minerals"]),
      methods: texts(row["methods"]),
      sampleCustody: text(row["sampleCustody"]),
    }));
  }
  if (step === 5 && hasFacilities(sector)) {
    form.equipment = rows(data[equipmentKey(sector)]).map((row) => ({
      id: text(row["id"]),
      name: text(row["name"]),
      equipmentType: text(row["equipmentType"]),
      facilityId: text(row["facilityId"]),
      quantity: text(row["quantity"]) || "1",
      manufacturer: text(row["manufacturer"]),
      model: text(row["model"]),
      serialNumber: text(row["serialNumber"]),
    }));
  }
  if (step === 6 && hasChecks(sector)) {
    form.checks = rows(data[checksKey(sector)]).map((row) => ({
      category: text(row["category"]),
      status: text(row["status"]),
      explanation: text(row["explanation"]),
    }));
  }
  if (step === 6 && sector === "warehousing") {
    // The stand-in for a question that did not apply is not the company's own answer.
    for (const [key, standIn] of [
      ["bondedAuthorisationBasis", NO_BONDED],
      ["collateralControlArrangements", NO_COLLATERAL],
    ] as const)
      if (form.values[key] === standIn) form.values[key] = "";
  }
  if (step === 7) {
    form.evidence = rows(data["readiness"]).map((row) => ({
      category: text(row["category"]),
      facilityId: text(row["facilityId"]),
      equipmentId: text(row["equipmentId"]),
      status: text(row["status"]),
      explanation: text(row["explanation"]) || text(row["basis"]),
      reference: text(row["reference"]),
      evidenceType: text(row["evidenceType"]),
    }));
  }
  return form;
}

// Which lines apply

export type Context = { sector: StepSector; catalogue: ReadinessCatalogue; forms: Forms };

/** Every method the company declared on step 3, the main one included. */
export function declaredMethods(forms: Forms): string[] {
  const services = forms[3].values;
  const primary = text(services["primaryMethod"]);
  return [...new Set([...texts(services["methods"]), ...(primary ? [primary] : [])])];
}

/**
 * The lists the API confirms carry a version, and a few rules come in with it:
 * "Other" brings in every method line, one certificate for each weighing
 * system, the kind of environmental document and who keeps samples. An API
 * without a version refuses those fields, so they are neither shown nor sent.
 */
export const isConfirmed = (catalogue: ReadinessCatalogue): boolean => Boolean(catalogue.version);

export function requiredCategories({ sector, catalogue, forms }: Context): ReadinessCategory[] {
  if (sector !== "processing") return catalogue.categories;
  const methods = new Set(declaredMethods(forms));
  for (const facility of isConfirmed(catalogue) ? forms[4].facilities : [])
    if (facility.methods.includes("other")) methods.add("other");
  const all = isConfirmed(catalogue) && methods.has("other");
  return catalogue.categories.filter(
    (c) => !c.methods.length || all || c.methods.some((m) => methods.has(m)),
  );
}

/** The lines step 6 asks about: every one for exporters, the conditional ones for processors. */
export function checkCategories(context: Context): ReadinessCategory[] {
  const required = requiredCategories(context);
  if (context.sector === "export") return required;
  return required.filter((c) => c.methods.length > 0 || c.key === ENVIRONMENTAL_ASSESSMENT);
}

export type EvidenceLine = {
  id: string;
  category: ReadinessCategory;
  facilityId: string;
  equipmentId: string;
  /** "Ikeja store", or "Ikeja store, platform scale". Empty for the whole company. */
  place: string;
};

const lineId = (category: string, facilityId: string, equipmentId: string) =>
  [category, facilityId, equipmentId].join("|");

/** Every document line on step 7, once per company, facility or weighing system. */
export function evidenceLines(context: Context): EvidenceLine[] {
  const { sector, catalogue, forms } = context;
  const facilities = forms[4].facilities.filter((f) => f.id);
  return requiredCategories(context).flatMap((category) => {
    if (category.scope !== "facility" || !hasFacilities(sector))
      return [
        {
          id: lineId(category.key, "", ""),
          category,
          facilityId: "",
          equipmentId: "",
          place: "",
        },
      ];
    return facilities.flatMap((facility) => {
      if (isConfirmed(catalogue) && category.key === WEIGHING_CALIBRATION)
        return weighingSystems(forms, facility.id).map((system) => ({
          id: lineId(category.key, facility.id, system.id),
          category,
          facilityId: facility.id,
          equipmentId: system.id,
          place: `${facility.name}, ${system.name}`,
        }));
      return [
        {
          id: lineId(category.key, facility.id, ""),
          category,
          facilityId: facility.id,
          equipmentId: "",
          place: facility.name,
        },
      ];
    });
  });
}

const weighingSystems = (forms: Forms, facilityId: string) =>
  forms[5].equipment.filter(
    (e) => e.id && e.facilityId === facilityId && e.equipmentType === WEIGHING_SYSTEM,
  );

/** The saved answer for a line, or a blank one that starts from step 6. */
export function evidenceFor(context: Context, line: EvidenceLine): EvidenceRow {
  const { sector, forms } = context;
  const saved = forms[7].evidence.find(
    (e) => lineId(e.category, e.facilityId, e.equipmentId) === line.id,
  );
  const row: EvidenceRow = saved ?? {
    category: line.category.key,
    facilityId: line.facilityId,
    equipmentId: line.equipmentId,
    status: "",
    explanation: "",
    reference: "",
    evidenceType: "",
  };
  if (!hasChecks(sector)) return row;
  const check = forms[6].checks.find((c) => c.category === line.category.key);
  // A line ruled out on step 6 stays ruled out here, for the reason given there.
  if (check?.status === "not_applicable")
    return { ...row, status: "not_applicable", explanation: check.explanation };
  if (row.status === "not_applicable") return { ...row, status: "", explanation: "" };
  if (!saved && sector === "export" && check?.status) return { ...row, status: check.status };
  return row;
}

/** Only a warehouse says "not applicable" on step 7. The others say so on step 6. */
export function evidenceStatuses(sector: StepSector) {
  return sector === "warehousing"
    ? READINESS_STATUSES
    : READINESS_STATUSES.filter((s) => s.value !== "not_applicable");
}

export const asksEvidenceType = (catalogue: ReadinessCatalogue, category: string): boolean =>
  isConfirmed(catalogue) && category === ENVIRONMENTAL_APPROVAL;

export function documentFor(
  documents: StepDocument[],
  line: { category: ReadinessCategory; facilityId: string; equipmentId: string },
): StepDocument | undefined {
  return documents.find(
    (d) =>
      d.is_current !== false &&
      d.title === line.category.key &&
      (d.facility_id ?? "") === line.facilityId &&
      (d.equipment_id ?? "") === line.equipmentId,
  );
}

export const needsBondedBasis = (forms: Forms): boolean =>
  forms[4].facilities.some(
    (f) => f.facilityType === BONDED_FACILITY || f.facilityType === "bonded",
  );
export const needsCollateral = (forms: Forms): boolean =>
  texts(forms[3].values["storageTypes"]).includes(COLLATERAL_STORAGE);

/** The plain questions of a step that apply to this company. */
export function fieldsFor(
  { sector, forms }: Pick<Context, "sector" | "forms">,
  step: StepNumber,
): StepField[] {
  return (STEP_FIELDS[sector][step] ?? []).filter(
    (f) =>
      (f.key !== "bondedAuthorisationBasis" || needsBondedBasis(forms)) &&
      (f.key !== "collateralControlArrangements" || needsCollateral(forms)),
  );
}

// What is sent

function wholeNumber(value: unknown): number | null {
  const typed = text(value).trim().replace(/,/g, "");
  return /^\d+$/.test(typed) ? Number(typed) : null;
}
function positive(value: unknown): number | null {
  const typed = text(value).trim().replace(/,/g, "");
  return /^\d+(\.\d+)?$/.test(typed) && Number(typed) > 0 ? Number(typed) : null;
}
const splitList = (value: unknown): string[] =>
  Array.isArray(value)
    ? texts(value)
    : text(value)
        .split(",")
        .map((part) => part.trim())
        .filter(Boolean);

/** Leaves out blank answers, which the API reads as not answered yet. */
function filled(entries: Record<string, unknown>): StepData {
  return Object.fromEntries(
    Object.entries(entries).filter(([, v]) =>
      typeof v === "string"
        ? v.trim()
        : Array.isArray(v)
          ? v.length
          : v !== null && v !== undefined,
    ),
  );
}

function plainValues(context: Context, step: StepNumber): StepData {
  const { values } = context.forms[step];
  const out: StepData = {};
  for (const field of fieldsFor(context, step)) {
    const value = values[field.key];
    if (field.kind === "year") out[field.key] = wholeNumber(value);
    else if (field.kind === "number") out[field.key] = positive(value);
    else if (field.kind === "check") out[field.key] = value === true;
    else if (field.kind === "chips") out[field.key] = texts(value);
    else if (field.kind === "list") out[field.key] = splitList(value);
    else out[field.key] = text(value).trim();
  }
  return filled(out);
}

/** A step as the API stores it. Blank answers are left out. */
export function toPayload(context: Context, step: StepNumber): StepData {
  const { sector, catalogue, forms } = context;
  const form = forms[step];
  const out = plainValues(context, step);
  if (step === 3 && sector === "processing") {
    const primary = text(form.values["primaryMethod"]);
    if (primary) out["primaryMethod"] = primary;
    const methods = declaredMethods(forms);
    if (methods.length) out["methods"] = methods;
  }
  if (step === 4 && hasFacilities(sector)) {
    const declared = new Set(declaredMethods(forms));
    out["facilities"] = form.facilities.map((f) =>
      filled({
        id: f.id,
        name: f.name.trim(),
        address: f.address.trim(),
        state: f.state,
        lga: f.lga.trim(),
        capacity: positive(f.capacity),
        capacityUnit: f.capacityUnit,
        facilityType: f.facilityType,
        storageCondition: f.storageCondition,
        minerals: f.minerals,
        methods: sector === "processing" ? f.methods.filter((m) => declared.has(m)) : [],
        sampleCustody:
          sector === "warehousing" && isConfirmed(catalogue) ? f.sampleCustody : undefined,
      }),
    );
  }
  if (step === 5 && hasFacilities(sector))
    out[equipmentKey(sector)] = form.equipment.map((e) =>
      filled({
        id: e.id,
        name: e.name.trim(),
        equipmentType: e.equipmentType,
        facilityId: e.facilityId,
        quantity: wholeNumber(e.quantity),
        manufacturer: e.manufacturer.trim(),
        model: e.model.trim(),
        serialNumber: e.serialNumber.trim(),
      }),
    );
  if (step === 6 && hasChecks(sector))
    out[checksKey(sector)] = checkCategories(context).map((category) => {
      const row = form.checks.find((c) => c.category === category.key);
      return filled({
        category: category.key,
        status: row?.status,
        explanation: row?.status === "not_applicable" ? row.explanation.trim() : undefined,
      });
    });
  if (step === 6 && sector === "warehousing") {
    if (!needsBondedBasis(forms)) out["bondedAuthorisationBasis"] = NO_BONDED;
    if (!needsCollateral(forms)) out["collateralControlArrangements"] = NO_COLLATERAL;
  }
  if (step === 7)
    out["readiness"] = evidenceLines(context).map((line) => {
      const row = evidenceFor(context, line);
      const ready = row.status === "available";
      const ruledOut = row.status === "not_applicable";
      const reference =
        row.reference.trim() ||
        // A warehouse has to give a reference on every line, ready or not.
        (sector === "warehousing" && row.status && !ready ? NO_REFERENCE : "");
      return {
        ...filled({
          category: line.category.key,
          facilityId: line.facilityId,
          equipmentId: line.equipmentId,
          status: row.status,
          explanation: ruledOut ? row.explanation.trim() : undefined,
          basis: ruledOut && sector === "warehousing" ? row.explanation.trim() : undefined,
          reference,
          evidenceType: asksEvidenceType(catalogue, line.category.key) ? row.evidenceType : "",
        }),
        ready,
      };
    });
  if (step === 8) {
    for (const key of ["accurate", "authority", "notApproval"])
      out[key] = form.values[key] === true;
    if (sector === "export")
      out["secondDeclarationConfirmed"] = form.values["secondDeclarationConfirmed"] === true;
  }
  return out;
}

// What is missing

const REQUIRED = "Required.";

/**
 * Everything that still has to be answered on a step, keyed the way the API
 * names it ("facilities.0.name"), so its own refusals land on the same inputs.
 */
export function validateStep(
  context: Context,
  step: StepNumber,
  documents: StepDocument[],
): Record<string, string> {
  const { sector, catalogue, forms } = context;
  const form = forms[step];
  const errors: Record<string, string> = {};
  for (const field of fieldsFor(context, step)) {
    const value = form.values[field.key];
    if (field.kind === "chips" && !texts(value).length) errors[field.key] = "Choose at least one.";
    else if (field.kind === "list" && !splitList(value).length) errors[field.key] = REQUIRED;
    else if (field.kind === "check" && value !== true) errors[field.key] = "Tick this to go on.";
    else if (field.kind === "year") {
      const year = wholeNumber(value);
      if (year === null || year < 1800 || year > new Date().getFullYear())
        errors[field.key] = "Enter a year, like 2018.";
    } else if (field.kind === "number" && positive(value) === null)
      errors[field.key] = "Enter a number above zero.";
    else if (field.kind === "email" && !/^\S+@\S+\.\S+$/.test(text(value).trim()))
      errors[field.key] = "Enter a full email address.";
    else if (!["chips", "list", "check", "number"].includes(field.kind) && !text(value).trim())
      errors[field.key] = REQUIRED;
  }
  if (step === 3 && sector === "processing") {
    if (!text(form.values["primaryMethod"])) errors["primaryMethod"] = "Choose your main method.";
  }
  if (step === 4 && hasFacilities(sector)) {
    if (!form.facilities.length) errors["facilities"] = "Add at least one facility.";
    form.facilities.forEach((facility, i) => {
      for (const key of ["name", "address", "state", "lga", "facilityType", "storageCondition"])
        if (!text(facility[key as keyof FacilityRow]).trim())
          errors[`facilities.${i}.${key}`] = REQUIRED;
      if (positive(facility.capacity) === null)
        errors[`facilities.${i}.capacity`] = "Enter a number above zero.";
      if (!facility.minerals.length)
        errors[`facilities.${i}.minerals`] = "Choose at least one mineral.";
      if (
        sector === "processing" &&
        !facility.methods.some((m) => declaredMethods(forms).includes(m))
      )
        errors[`facilities.${i}.methods`] = "Choose at least one method.";
      if (sector === "warehousing" && isConfirmed(catalogue) && !facility.sampleCustody)
        errors[`facilities.${i}.sampleCustody`] = REQUIRED;
    });
    // The API matches facilities without an ID by name, so two can't share one.
    const names = form.facilities.map((f) => f.name.trim().toLowerCase());
    names.forEach((name, i) => {
      if (name && names.indexOf(name) !== i)
        errors[`facilities.${i}.name`] = "Give each facility its own name.";
    });
  }
  if (step === 5 && hasFacilities(sector)) {
    const list = equipmentKey(sector);
    const facilities = new Set(forms[4].facilities.map((f) => f.id).filter(Boolean));
    if (!form.equipment.length) errors[list] = "Add at least one piece of equipment.";
    form.equipment.forEach((item, i) => {
      if (!item.name.trim()) errors[`${list}.${i}.name`] = REQUIRED;
      if (!item.equipmentType) errors[`${list}.${i}.equipmentType`] = REQUIRED;
      if (!facilities.has(item.facilityId))
        errors[`${list}.${i}.facilityId`] = "Choose one of your facilities.";
      if (!wholeNumber(item.quantity)) errors[`${list}.${i}.quantity`] = "Enter a whole number.";
    });
    if (sector === "processing" && isConfirmed(catalogue) && form.equipment.length) {
      const without = forms[4].facilities.filter((f) => !weighingSystems(forms, f.id).length);
      const unsaved = form.equipment.some((e) => !e.id && e.equipmentType === WEIGHING_SYSTEM);
      if (without.length && !unsaved)
        errors[list] = `Add a weighing system for ${without.map((f) => f.name).join(", ")}.`;
    }
  }
  if (step === 6 && hasChecks(sector)) {
    const list = checksKey(sector);
    checkCategories(context).forEach((category, i) => {
      const row = form.checks.find((c) => c.category === category.key);
      if (!row?.status) errors[`${list}.${i}.status`] = "Choose an answer.";
      else if (row.status === "not_applicable" && !row.explanation.trim())
        errors[`${list}.${i}.explanation`] = "Explain why this does not apply.";
    });
  }
  if (step === 7) {
    evidenceLines(context).forEach((line, i) => {
      const row = evidenceFor(context, line);
      const at = `readiness.${i}`;
      if (!row.status) errors[`${at}.status`] = "Choose an answer.";
      if (row.status === "available" && !documentFor(documents, line))
        errors[`${at}.file`] = "Upload the document, or choose another answer.";
      if (row.status === "available" && sector === "warehousing" && !row.reference.trim())
        errors[`${at}.reference`] = "Enter the document's reference.";
      if (row.status === "not_applicable" && !row.explanation.trim())
        errors[`${at}.explanation`] = "Explain why this does not apply.";
      if (asksEvidenceType(catalogue, line.category.key) && row.status === "available") {
        if (!row.evidenceType) errors[`${at}.evidenceType`] = "Say which document this is.";
      }
    });
  }
  if (step === 8) {
    const keys = ["accurate", "authority", "notApproval"];
    if (sector === "export") keys.push("secondDeclarationConfirmed");
    for (const key of keys) if (form.values[key] !== true) errors[key] = "Tick this to submit.";
  }
  return errors;
}

/**
 * Why a half finished step can't be saved yet, or null when it can. The API
 * keeps part of most steps, but it takes facilities and equipment only as
 * whole rows, and some of step 6 only all together.
 */
export function draftBlocker(context: Context, step: StepNumber): string | null {
  const errors = validateStep(context, step, []);
  const broken = Object.keys(errors);
  // Only the parts the API needs: a missing mineral does not stop a draft.
  const stops = (prefix: string, ignore: string[]) =>
    broken.some((k) => k.startsWith(prefix) && !ignore.some((end) => k.endsWith(end)));
  if (step === 4 && stops("facilities.", [".minerals", ".methods"]))
    return "Finish or remove the facility that still has gaps.";
  if (step === 5 && hasFacilities(context.sector) && stops(`${equipmentKey(context.sector)}.`, []))
    return "Finish or remove the equipment that still has gaps.";
  if (step === 6 && hasChecks(context.sector) && broken.length)
    return "This step saves once every line has an answer.";
  if (step === 6) {
    if (errors["bondedAuthorisationBasis"]) return "Answer the customs question before saving.";
    if (errors["collateralControlArrangements"])
      return "Describe your collateral control arrangements before saving.";
  }
  return null;
}

/** The first step with something missing, or step 8 when only the declarations are left. */
export function firstOpenStep(
  context: Context,
  documents: StepDocument[],
  canEdit: (step: StepNumber) => boolean = () => true,
): StepNumber {
  return (
    STEP_NUMBERS.slice(0, 7).find(
      (n) => canEdit(n) && Object.keys(validateStep(context, n, documents)).length,
    ) ?? 8
  );
}

/** The API's "steps.7.readiness.3.file" as the step and the input it is about. */
export function locateMissing(path: string): { step: StepNumber; key: string } | null {
  const match = /^steps\.([1-8])(?:\.(.+))?$/.exec(path);
  return match ? { step: Number(match[1]) as StepNumber, key: match[2] ?? "" } : null;
}

const COMPANY_KEYS: Record<string, string> = {
  name: "registeredName",
  registration_number: "cacNumber",
  tax_identifier: "tin",
  email: "businessEmail",
  phone_number: "businessPhone",
  address: "address",
  state: "state",
};

/** The API names company details by its own record ("company.email"). Put them on the inputs. */
export function stepErrors(errors: Record<string, string>): Record<string, string> {
  return Object.fromEntries(
    Object.entries(errors).map(([path, message]) => {
      const key = path.replace(/^(company|data)\./, "");
      return [path.startsWith("company.") ? (COMPANY_KEYS[key] ?? key) : key, message];
    }),
  );
}

/** True when two payloads hold the same answers, whatever order the keys came in. */
export function sameData(a: unknown, b: unknown): boolean {
  return JSON.stringify(sorted(a)) === JSON.stringify(sorted(b));
}
function sorted(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(sorted);
  if (value && typeof value === "object")
    return Object.fromEntries(
      Object.entries(value)
        .sort(([a], [b]) => (a < b ? -1 : 1))
        .map(([k, v]) => [k, sorted(v)]),
    );
  return value;
}
