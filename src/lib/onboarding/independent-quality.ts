import type { QualityIndependentInput } from "../api/quality";
import {
  ANSWER,
  ID_TYPES as ALL_ID_TYPES,
  REQUIRED,
  blankCertification,
  blankQualification,
  filled,
  firstStepWithErrors,
  validateDocuments,
  validateYears,
  type FieldErrors,
  type IndividualDocument,
} from "./individual";
import { qualityDeclarationItems } from "./quality";
import { signatoryMismatch } from "./signatory";

// The application of one person who samples or inspects for themselves, on
// qualitycontrol.beldium.com. Kept apart from the screen so the rules can be
// tested. The answers are never written to the browser's storage: they hold a
// date of birth, a home address and other people's contact details.

export const INDEPENDENT_STEPS = [
  {
    title: "Personal Details",
    description: "Who you are, as it appears on your government ID.",
  },
  {
    title: "Role & Areas",
    description: "What you are applying to do, the minerals you know and where you can work.",
  },
  {
    title: "Identity & Address",
    description:
      "The photo ID you will upload and where you live. Your home address stays private.",
  },
  {
    title: "Qualifications & Experience",
    description: "What you studied, the work you have done and two people who can confirm it.",
  },
  {
    title: "Credentials",
    description: "Your training and credentials for sampling or inspection.",
  },
  {
    title: "Equipment",
    description: "Your own equipment, only if you have any, and what you can record on site.",
  },
  {
    title: "Documents & Declaration",
    description: "Upload your documents, answer the independence questions, then sign.",
  },
  {
    title: "Review",
    description: "Check every section before submitting. You can jump back to edit any step.",
  },
] as const;

export const INDEPENDENT_ROLES = [
  {
    value: "sampler",
    title: "Field Sampler",
    description: "Take samples on site, seal them and hand them over with a custody record.",
  },
  {
    value: "inspector",
    title: "Third-Party Inspector",
    description: "Visit a site or stockpile and report whether it matches what was declared.",
  },
] as const;

/** Guidance only: nobody is refused for having fewer years. */
export const SUGGESTED_YEARS = "1 year for samplers and 3 years for inspectors";

/** Shown in the photo ID list. Nobody types an ID number to apply. */
export const ID_TYPES = ALL_ID_TYPES.map((type) =>
  type.value === "nin" ? { ...type, label: "NIN Slip or Card" } : type,
);

interface IndependentDocument extends Omit<IndividualDocument, "required"> {
  /** Who has to attach it. A document for `nobody` is always optional. */
  requiredFor: "everyone" | "inspectors" | "equipment_owners" | "nobody";
}

/** One file each. The API holds the same list and has the last word. */
export const INDEPENDENT_DOCUMENTS: IndependentDocument[] = [
  {
    type: "government_id",
    title: "Government Photo ID",
    hint: "NIN slip or card, international passport, driver's licence or voter's card",
    requiredFor: "everyone",
  },
  {
    type: "live_selfie",
    title: "Selfie",
    hint: "Take it now with your phone. A person at Beldium compares it with your ID",
    requiredFor: "everyone",
    photo: true,
  },
  {
    type: "proof_of_address",
    title: "Proof of Home Address",
    hint: "Dated within the last 3 months",
    requiredFor: "everyone",
  },
  {
    type: "cv",
    title: "CV",
    hint: "Show your sampling or inspection experience",
    requiredFor: "everyone",
  },
  {
    type: "professional_qualifications",
    title: "Qualification Certificates",
    hint: "Put several certificates in one file",
    requiredFor: "everyone",
  },
  {
    type: "training_certificates",
    title: "Sampling or Inspection Training Certificates",
    hint: "Put several certificates in one file",
    requiredFor: "everyone",
  },
  {
    type: "inspection_credentials",
    title: "Professional Registration or Inspection Credential",
    hint: "Inspectors only",
    requiredFor: "inspectors",
  },
  {
    type: "equipment_calibration_certificates",
    title: "Equipment Calibration Certificates",
    hint: "Only if you own equipment",
    requiredFor: "equipment_owners",
  },
  {
    type: "other_supporting_documents",
    title: "Other Supporting Documents",
    requiredFor: "nobody",
  },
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

const [informationTrue, ...verification] = qualityDeclarationItems;

/** Every one has to be accepted before the person can sign. */
export const INDEPENDENT_DECLARATION = [
  informationTrue,
  {
    key: "independent_and_impartial",
    label:
      "I will work independently and impartially, and I will tell Beldium about any conflict of interest before I take a job.",
  },
  {
    key: "keeps_confidential",
    label:
      "I will keep what I see, sample and report confidential, unless Beldium or the law requires me to share it.",
  },
  ...verification,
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
  /** Always two. */
  references: QualityIndependentInput["references"];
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
export const blankReference = { name: "", position: "", contact: "" };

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
    },
    qualifications: [blankQualification],
    certifications: [blankCertification],
    experience: { years_experience: "", previous_employer: "", summary: "" },
    references: [blankReference, blankReference],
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
      independent_and_impartial: false,
      keeps_confidential: false,
      consent_to_verification: false,
      understands_verification: false,
      signature: "",
    },
  };
}

export const needsDisclosure = (form: IndependentForm): boolean =>
  INDEPENDENCE_QUESTIONS.some((q) => form.independence[q.key] === true);

/** The documents this person is asked for, given the role and equipment answers. */
export function independentDocuments(
  form: Pick<IndependentForm, "requested_roles" | "has_equipment">,
): (IndependentDocument & IndividualDocument)[] {
  return INDEPENDENT_DOCUMENTS.map((item) => ({
    ...item,
    required:
      item.requiredFor === "everyone" ||
      (item.requiredFor === "inspectors" && form.requested_roles.includes("inspector")) ||
      (item.requiredFor === "equipment_owners" && form.has_equipment === true),
  })).filter((item) => item.required || item.requiredFor === "nobody");
}

/** Leaves out a file kept from an answer the person has since changed. */
export function filesToSend(
  form: Pick<IndependentForm, "requested_roles" | "has_equipment">,
  files: Record<string, File>,
): Record<string, File> {
  const asked = new Set(independentDocuments(form).map((item) => item.type));
  return Object.fromEntries(Object.entries(files).filter(([type]) => asked.has(type)));
}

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
      need("full_legal_name", form.personal.full_legal_name);
      need("date_of_birth", form.personal.date_of_birth);
      if (form.personal.date_of_birth && form.personal.date_of_birth >= today)
        errors["date_of_birth"] = "Enter your date of birth.";
      need("phone", form.personal.phone);
      break;
    case 1:
      if (!form.requested_roles.length)
        errors["requested_roles"] = "Choose sampler, inspector or both.";
      if (!form.minerals.length) errors["minerals"] = "Select at least one mineral or material.";
      if (!form.states_covered.length) errors["states_covered"] = "Select at least one state.";
      break;
    case 2:
      need("id_type", form.personal.id_type);
      need("residential_address", form.personal.residential_address);
      need("state", form.personal.state);
      need("country", form.personal.country);
      break;
    case 3: {
      const qualifications = filled(form.qualifications);
      if (!qualifications.length) errors["qualifications"] = "Add at least one qualification.";
      else if (qualifications.some((row) => !row.qualification))
        errors["qualifications"] = "Name each qualification.";
      const years = validateYears(form.experience.years_experience);
      if (years) errors["years_experience"] = years;
      need("summary", form.experience.summary);
      const references = filled(form.references);
      if (references.length < 2 || references.some((r) => !r.name || !r.position || !r.contact))
        errors["references"] =
          "Give two people, each with a name, a position and a phone number or email.";
      else if (references[0]!.name.toLowerCase() === references[1]!.name.toLowerCase())
        errors["references"] = "Give two different people.";
      break;
    }
    case 4: {
      const credentials = filled(form.certifications);
      if (!credentials.length)
        errors["certifications"] = "Add at least one training course or credential.";
      else if (credentials.some((row) => !row.name))
        errors["certifications"] = "Name each training course or credential.";
      break;
    }
    case 5:
      if (form.has_equipment === null) errors["has_equipment"] = ANSWER;
      if (form.has_equipment && filled(form.equipment).some((row) => !row.name))
        errors["equipment"] = "Name each piece of equipment.";
      else if (form.has_equipment && !filled(form.equipment).length)
        errors["equipment"] = "List at least one piece of equipment, or answer no.";
      if (form.records_gps_position === null) errors["records_gps_position"] = ANSWER;
      if (form.takes_timestamped_photos === null) errors["takes_timestamped_photos"] = ANSWER;
      break;
    case 6: {
      Object.assign(errors, validateDocuments(independentDocuments(form), attached));
      for (const q of INDEPENDENCE_QUESTIONS)
        if (form.independence[q.key] === null) errors[q.key] = ANSWER;
      if (needsDisclosure(form)) need("disclosure", form.disclosure);
      const { signature, ...confirmations } = form.declaration;
      if (Object.values(confirmations).some((accepted) => !accepted))
        errors["declaration"] = "Every confirmation must be accepted.";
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
  personal: 0,
  requested_roles: 1,
  capability: 1,
  "field_work.states_covered": 1,
  "field_work.mobilisation_time": 1,
  "personal.id_type": 2,
  "personal.residential_address": 2,
  "personal.state": 2,
  "personal.country": 2,
  qualifications: 3,
  experience: 3,
  references: 3,
  certifications: 4,
  field_work: 5,
  ...Object.fromEntries(INDEPENDENT_DOCUMENTS.map((d) => [d.type, 6])),
  independence: 6,
  declaration: 6,
};

/** The step that holds the first thing the API refused. */
export const stepForErrors = (errors: FieldErrors): number | null =>
  firstStepWithErrors(SECTION_STEPS, errors);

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
    },
    qualifications: filled(form.qualifications),
    certifications: filled(form.certifications),
    capability: { minerals: form.minerals },
    experience: {
      years_experience: Number(form.experience.years_experience),
      previous_employer: form.experience.previous_employer.trim(),
      summary: form.experience.summary.trim(),
    },
    references: filled(form.references),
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
