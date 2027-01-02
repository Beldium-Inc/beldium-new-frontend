import type { QualityIndependentInput } from "../api/quality";
import {
  ANSWER,
  REQUIRED,
  blankCertification,
  blankQualification,
  emptyPersonal,
  filled,
  firstStepWithErrors,
  personalPayload,
  validateDocuments,
  validatePersonal,
  validateYears,
  type FieldErrors,
  type IndividualDocument,
  type PersonalForm,
} from "./individual";
import { signatoryMismatch } from "./signatory";

// The Quality & Control desk reads these with the rest of this form.
export { ID_TYPES } from "./individual";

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

/** Which of these are compulsory waits on Quality & Control, and the API decides. */
export const INDEPENDENT_DOCUMENTS: IndividualDocument[] = [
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
  personal: PersonalForm;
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

export const blankEquipment = { name: "", serial_number: "", calibration_date: "" };

export function emptyIndependentForm(fullName: string, phone: string): IndependentForm {
  return {
    requested_roles: [],
    minerals: [],
    personal: emptyPersonal(fullName, phone),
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

export const needsDisclosure = (form: IndependentForm): boolean =>
  INDEPENDENCE_QUESTIONS.some((q) => form.independence[q.key] === true);

/** What one step is missing, by field name; empty when it can move on. */
export function validateIndependentStep(
  step: number,
  form: IndependentForm,
  attached: ReadonlySet<string>,
  today = new Date().toISOString().slice(0, 10),
): FieldErrors {
  const errors: FieldErrors = {};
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
      return validatePersonal(form.personal, today);
    case 3: {
      const years = validateYears(form.experience.years_experience);
      if (years) errors["years_experience"] = years;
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
      return validateDocuments(INDEPENDENT_DOCUMENTS, attached);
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

/** The step that holds the first thing the API refused. */
export const stepForErrors = (errors: FieldErrors): number | null =>
  firstStepWithErrors(SECTION_STEPS, errors);

/** The form as the API takes it. Only call it once every step is complete. */
export function independentPayload(form: IndependentForm): QualityIndependentInput {
  const { independence } = form;
  return {
    role: "independent",
    requested_roles: form.requested_roles,
    personal: personalPayload(form.personal),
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
