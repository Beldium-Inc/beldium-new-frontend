import type { QualityIndependentInput } from "../api/quality";
import { signatoryMismatch } from "./signatory";

// The application of one person who samples or inspects for themselves, on
// qualitycontrol.beldium.com. Kept apart from the screen so the rules can be
// tested. The answers are never written to the browser's storage: they hold an
// ID number and a home address.

export const INDEPENDENT_STEPS = [
  {
    title: "Work You Do",
    description: "What you are applying to do for Beldium and the minerals you work with.",
  },
  {
    title: "Personal Details",
    description:
      "Your identity as it appears on your government ID. Your home address stays private.",
  },
  {
    title: "Qualifications & Training",
    description: "Any study, training or certificates that support your field work.",
  },
  {
    title: "Experience",
    description: "The sampling or inspection work you have done so far.",
  },
  {
    title: "Field Work",
    description: "Where you can work and what you can bring to site.",
  },
  {
    title: "Documents",
    description: "Upload supporting evidence.",
  },
  {
    title: "Independence & Declaration",
    description: "Anything that could affect your judgement, then your confirmation.",
  },
  {
    title: "Review",
    description: "Check every section before submitting. You can jump back to edit any step.",
  },
] as const;

export const INDEPENDENT_ROLES = [
  {
    value: "sampler",
    title: "Sampling",
    description: "Take samples on site, seal them and hand them over with a custody record.",
  },
  {
    value: "inspector",
    title: "Inspection",
    description: "Visit a site or stockpile and report whether it matches what was declared.",
  },
] as const;

export const ID_TYPES = [
  { value: "nin", label: "National Identification Number (NIN)" },
  { value: "international_passport", label: "International Passport" },
  { value: "drivers_licence", label: "Driver's Licence" },
  { value: "voters_card", label: "Voter's Card" },
] as const;

/** Which of these are compulsory waits on Quality & Control, and the API decides. */
export const INDEPENDENT_DOCUMENTS: { type: string; title: string; required: boolean }[] = [
  { type: "government_id", title: "Government ID", required: true },
  { type: "professional_qualifications", title: "Professional Qualifications", required: false },
  { type: "sampling_credentials", title: "Sampling Credentials", required: false },
  { type: "inspection_credentials", title: "Inspection Credentials", required: false },
  { type: "professional_certifications", title: "Professional Certifications", required: false },
  {
    type: "equipment_calibration_certificates",
    title: "Equipment Calibration Certificates",
    required: false,
  },
  { type: "insurance", title: "Insurance", required: false },
  { type: "other_supporting_documents", title: "Other Supporting Documents", required: false },
];

export const INDEPENDENCE_QUESTIONS = [
  {
    key: "owns_interest",
    label: "Do you own, or have a financial interest in, a mining or mineral trading company?",
  },
  { key: "trades_minerals", label: "Do you trade in minerals yourself?" },
  {
    key: "works_for_party",
    label: "Do you work for a company you could be asked to sample or inspect?",
  },
  {
    key: "other_relationship",
    label: "Do you have any other relationship that could affect your judgement?",
  },
] as const;

export type IndependenceKey = (typeof INDEPENDENCE_QUESTIONS)[number]["key"];

export interface IndependentForm {
  requested_roles: QualityIndependentInput["requested_roles"];
  minerals: string[];
  personal: Omit<QualityIndependentInput["personal"], "id_type"> & {
    id_type: QualityIndependentInput["personal"]["id_type"] | "";
  };
  qualifications: QualityIndependentInput["qualifications"];
  certifications: QualityIndependentInput["certifications"];
  experience: { years_experience: string; previous_employer: string; summary: string };
  states_covered: string[];
  mobilisation_time: string;
  records_gps_position: boolean | null;
  takes_timestamped_photos: boolean | null;
  has_equipment: boolean | null;
  equipment: QualityIndependentInput["field_work"]["equipment"];
  independence: Record<IndependenceKey, boolean | null>;
  disclosure: string;
  declaration: QualityIndependentInput["declaration"];
}

export const blankQualification = { qualification: "", institution: "", year: "" };
export const blankCertification = { name: "", certificate_number: "", expiry: "" };
export const blankEquipment = { name: "", serial_number: "", calibration_date: "" };

export function emptyIndependentForm(fullName: string, phone: string): IndependentForm {
  return {
    requested_roles: [],
    minerals: [],
    personal: {
      full_legal_name: fullName,
      date_of_birth: "",
      phone,
      residential_address: "",
      state: "",
      country: "Nigeria",
      id_type: "",
      id_number: "",
      tax_identifier: "",
    },
    qualifications: [blankQualification],
    certifications: [blankCertification],
    experience: { years_experience: "", previous_employer: "", summary: "" },
    states_covered: [],
    mobilisation_time: "",
    records_gps_position: null,
    takes_timestamped_photos: null,
    has_equipment: null,
    equipment: [blankEquipment],
    independence: {
      owns_interest: null,
      trades_minerals: null,
      works_for_party: null,
      other_relationship: null,
    },
    disclosure: "",
    declaration: {
      information_true: false,
      consent_to_verification: false,
      understands_verification: false,
      signature: "",
    },
  };
}

/** Rows somebody typed into, trimmed; the always-present blank row is dropped. */
function filled<T extends Record<string, string>>(rows: T[]): T[] {
  return rows
    .map((row) => Object.fromEntries(Object.entries(row).map(([k, v]) => [k, v.trim()])) as T)
    .filter((row) => Object.values(row).some(Boolean));
}

export const needsDisclosure = (form: IndependentForm): boolean =>
  INDEPENDENCE_QUESTIONS.some((q) => form.independence[q.key] === true);

const REQUIRED = "This field is required.";
const ANSWER = "Answer yes or no.";

/** What one step is missing, by field name; empty when it can move on. */
export function validateIndependentStep(
  step: number,
  form: IndependentForm,
  attached: ReadonlySet<string>,
  today = new Date().toISOString().slice(0, 10),
): Record<string, string> {
  const errors: Record<string, string> = {};
  const need = (name: string, value: string) => {
    if (!value.trim()) errors[name] = REQUIRED;
  };
  switch (step) {
    case 0:
      if (!form.requested_roles.length)
        errors["requested_roles"] = "Choose sampling, inspection or both.";
      if (!form.minerals.length) errors["minerals"] = "Select at least one mineral or material.";
      break;
    case 1:
      need("full_legal_name", form.personal.full_legal_name);
      need("date_of_birth", form.personal.date_of_birth);
      if (form.personal.date_of_birth && form.personal.date_of_birth >= today)
        errors["date_of_birth"] = "Enter your date of birth.";
      need("phone", form.personal.phone);
      need("residential_address", form.personal.residential_address);
      need("state", form.personal.state);
      need("country", form.personal.country);
      need("id_type", form.personal.id_type);
      need("id_number", form.personal.id_number);
      if (form.personal.id_type === "nin" && !/^\d{11}$/.test(form.personal.id_number.trim()))
        errors["id_number"] = "A NIN has 11 digits.";
      break;
    case 3: {
      const years = form.experience.years_experience.trim();
      if (!/^\d{1,2}$/.test(years) || Number(years) > 80)
        errors["years_experience"] = "Enter a whole number.";
      need("summary", form.experience.summary);
      break;
    }
    case 4:
      if (!form.states_covered.length) errors["states_covered"] = "Select at least one state.";
      if (form.records_gps_position === null) errors["records_gps_position"] = ANSWER;
      if (form.takes_timestamped_photos === null) errors["takes_timestamped_photos"] = ANSWER;
      if (form.has_equipment === null) errors["has_equipment"] = ANSWER;
      if (form.has_equipment && filled(form.equipment).some((row) => !row.name))
        errors["equipment"] = "Name each piece of equipment.";
      else if (form.has_equipment && !filled(form.equipment).length)
        errors["equipment"] = "List at least one piece of equipment, or answer no.";
      break;
    case 5:
      for (const item of INDEPENDENT_DOCUMENTS)
        if (item.required && !attached.has(item.type))
          errors[item.type] = "This document is required.";
      break;
    case 6: {
      for (const q of INDEPENDENCE_QUESTIONS)
        if (form.independence[q.key] === null) errors[q.key] = ANSWER;
      if (needsDisclosure(form)) need("disclosure", form.disclosure);
      const { signature, ...confirmations } = form.declaration;
      if (Object.values(confirmations).some((accepted) => !accepted))
        errors["declaration"] = "All three confirmations must be accepted.";
      if (!signature.trim()) errors["signature"] = "Type your full name to sign.";
      else {
        const mismatch = signatoryMismatch(
          signature,
          form.personal.full_legal_name,
          "your full legal name",
        );
        if (mismatch) errors["signature"] = mismatch;
      }
      break;
    }
  }
  return errors;
}

/** The first step with something missing, or null when the whole form is ready. */
export function firstIncompleteStep(
  form: IndependentForm,
  attached: ReadonlySet<string>,
  today?: string,
): number | null {
  for (let step = 0; step < INDEPENDENT_STEPS.length; step += 1)
    if (Object.keys(validateIndependentStep(step, form, attached, today)).length) return step;
  return null;
}

/** Which step each part of the payload is filled in on. */
const SECTION_STEPS: Record<string, number> = {
  requested_roles: 0,
  capability: 0,
  personal: 1,
  qualifications: 2,
  certifications: 2,
  experience: 3,
  field_work: 4,
  ...Object.fromEntries(INDEPENDENT_DOCUMENTS.map((d) => [d.type, 5])),
  independence: 6,
  declaration: 6,
};

/**
 * The step that holds the first thing the API refused, so the person is taken
 * to it. The API names a field by its path (`personal.id_number`).
 */
export function stepForErrors(errors: Record<string, string>): number | null {
  const steps = Object.keys(errors)
    .map((path) => SECTION_STEPS[path.split(".")[0] ?? ""])
    .filter((step) => step !== undefined);
  return steps.length ? Math.min(...steps) : null;
}

/** The form as the API takes it. Only call it once every step is complete. */
export function independentPayload(form: IndependentForm): QualityIndependentInput {
  const { personal, independence } = form;
  return {
    role: "independent",
    requested_roles: form.requested_roles,
    personal: {
      full_legal_name: personal.full_legal_name.trim(),
      date_of_birth: personal.date_of_birth,
      phone: personal.phone.trim(),
      residential_address: personal.residential_address.trim(),
      state: personal.state,
      country: personal.country.trim(),
      id_type: personal.id_type || "nin",
      id_number: personal.id_number.trim(),
      tax_identifier: personal.tax_identifier.trim(),
    },
    qualifications: filled(form.qualifications),
    certifications: filled(form.certifications),
    capability: { minerals: form.minerals },
    experience: {
      years_experience: Number(form.experience.years_experience),
      previous_employer: form.experience.previous_employer.trim(),
      summary: form.experience.summary.trim(),
    },
    field_work: {
      states_covered: form.states_covered,
      mobilisation_time: form.mobilisation_time.trim(),
      records_gps_position: form.records_gps_position === true,
      takes_timestamped_photos: form.takes_timestamped_photos === true,
      equipment: form.has_equipment ? filled(form.equipment) : [],
    },
    independence: {
      owns_interest: independence.owns_interest === true,
      trades_minerals: independence.trades_minerals === true,
      works_for_party: independence.works_for_party === true,
      other_relationship: independence.other_relationship === true,
      disclosure: needsDisclosure(form) ? form.disclosure.trim() : "",
    },
    declaration: { ...form.declaration, signature: form.declaration.signature.trim() },
  };
}
