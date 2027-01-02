import type { ReviewerApplicationInput, ReviewerSector } from "../api/reviewers";
import type { VerticalSlug } from "../verticals";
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

// The application of one person who reviews a sector's applicants for Beldium
// without belonging to a compliance firm. The same form serves six sectors;
// what differs between them is in REVIEWER_COPY. The answers are never written
// to the browser's storage: they hold an ID number and a home address.

export interface ReviewerCopy {
  /** The work, as in "years of ... experience". */
  work: string;
  /** Who gets reviewed: one of them, and several. */
  company: string;
  companies: string;
  professions: string[];
  reviewAreas: string[];
  asksMinerals: boolean;
  /** What a site visit means in this sector. */
  siteVisits: string;
  summaryHint: string;
}

export const REVIEWER_COPY: Record<ReviewerSector, ReviewerCopy> = {
  mining: {
    work: "mining",
    company: "mining company",
    companies: "mining companies",
    professions: [
      "Mining Engineer",
      "Geologist",
      "Environmental Specialist",
      "HSE Professional",
      "Surveyor",
      "Legal / Regulatory Specialist",
      "Compliance Specialist",
    ],
    reviewAreas: [
      "Company registration documents",
      "Mining licence and mineral title",
      "Mine location and boundaries",
      "Environmental documents",
      "Health and safety",
      "Mining operations and production",
      "Geological documents",
    ],
    asksMinerals: true,
    siteVisits: "Can you visit mine sites?",
    summaryHint: "The mines, minerals and kind of review, and who you did it for.",
  },
  processing: {
    work: "mineral processing",
    company: "processing company",
    companies: "processing companies",
    professions: [
      "Metallurgist / Process Engineer",
      "Chemical Engineer",
      "Environmental Specialist",
      "HSE Professional",
      "Mineral Traceability Auditor",
      "Legal / Regulatory Specialist",
      "Compliance Specialist",
    ],
    reviewAreas: [
      "Company registration documents",
      "Processing licence",
      "Plant and process",
      "Where the feed comes from",
      "Environmental permits and tailings",
      "Health and safety",
      "Input and output records",
    ],
    asksMinerals: true,
    siteVisits: "Can you visit processing plants?",
    summaryHint: "The plants, minerals and kind of review, and who you did it for.",
  },
  warehousing: {
    work: "warehousing",
    company: "warehouse operator",
    companies: "warehouse operators",
    professions: [
      "Warehouse / Inventory Auditor",
      "Security & Custody Specialist",
      "Fire Safety Professional",
      "HSE Professional",
      "Insurance / Risk Specialist",
      "Compliance Specialist",
    ],
    reviewAreas: [
      "Company registration documents",
      "Warehouse and storage conditions",
      "Stock records and counts",
      "Custody and release controls",
      "Fire safety, health and safety",
      "Insurance",
      "Bonded warehouse rules",
    ],
    asksMinerals: false,
    siteVisits: "Can you visit warehouses and depots?",
    summaryHint: "The warehouses, goods and kind of review, and who you did it for.",
  },
  export: {
    work: "export",
    company: "exporter",
    companies: "exporters",
    professions: [
      "Trade Compliance Specialist",
      "Customs / Export Documentation Specialist",
      "Mineral Traceability Auditor",
      "AML / KYC Analyst",
      "Legal / Regulatory Specialist",
      "Compliance Specialist",
    ],
    reviewAreas: [
      "Company registration documents",
      "Export permits and NEPC registration",
      "Consignment documents",
      "Origin and traceability",
      "Royalty payments",
      "Identity and money laundering checks",
    ],
    asksMinerals: true,
    siteVisits: "Can you visit loading points and export warehouses?",
    summaryHint: "The exports, minerals and kind of review, and who you did it for.",
  },
  marketplace: {
    work: "mineral trade",
    company: "buyer",
    companies: "buyers",
    professions: [
      "KYC / AML Analyst",
      "Sanctions Screening Specialist",
      "Supply Chain Due Diligence Specialist",
      "Commercial / Contracts Specialist",
      "Legal / Regulatory Specialist",
      "Compliance Specialist",
    ],
    reviewAreas: [
      "Company registration documents",
      "Who owns the company",
      "Sanctions and politically exposed persons",
      "Responsible sourcing",
      "Contracts and offtake agreements",
    ],
    asksMinerals: false,
    siteVisits: "Can you visit a buyer's office or plant?",
    summaryHint: "The companies, kind of checks, and who you did them for.",
  },
  logistics: {
    work: "haulage or transport",
    company: "haulage company",
    companies: "haulage companies",
    professions: [
      "Transport / Fleet Engineer",
      "Vehicle Inspector",
      "HSE / Road Safety Professional",
      "Logistics / Fleet Manager",
      "Insurance / Risk Specialist",
      "Legal / Regulatory Specialist",
      "Compliance Specialist",
    ],
    reviewAreas: [
      "Company registration documents",
      "Transport licences and permits",
      "Vehicles and roadworthiness",
      "Driver licences and records",
      "Insurance",
      "Road safety, health and safety",
      "Operating procedures",
      "Permission to carry minerals",
      "Vehicle tracking",
    ],
    asksMinerals: false,
    siteVisits: "Can you visit depots and inspect vehicles?",
    summaryHint: "The fleets, routes and kind of review, and who you did it for.",
  },
};

/** The sector as one that takes independent reviewers, or null. */
export function reviewerSector(sector: VerticalSlug | null): ReviewerSector | null {
  return sector && Object.hasOwn(REVIEWER_COPY, sector) ? (sector as ReviewerSector) : null;
}

export const REVIEWER_STEPS = [
  {
    title: "Review Work",
    description: "Your profession and what you are qualified to check.",
  },
  {
    title: "Personal Details",
    description:
      "Your identity as it appears on your government ID. Your home address stays private.",
  },
  {
    title: "Qualifications & Training",
    description: "Any study, certificates or professional registration you hold.",
  },
  {
    title: "Experience",
    description: "The work you have done so far.",
  },
  {
    title: "Site Visits",
    description: "Whether you can travel, or review documents only.",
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

/** Which of these are compulsory is for Beldium to decide, and the API has the last word. */
export const REVIEWER_DOCUMENTS: IndividualDocument[] = [
  { type: "government_id", title: "Government ID", required: true },
  { type: "cv", title: "CV", required: false },
  { type: "professional_qualifications", title: "Professional Qualifications", required: false },
  { type: "professional_certifications", title: "Professional Certifications", required: false },
  {
    type: "professional_registration",
    title: "Professional Registration or Licence",
    required: false,
  },
  {
    type: "previous_work",
    title: "Evidence of Previous Review or Inspection Work",
    required: false,
  },
  { type: "other_supporting_documents", title: "Other Supporting Documents", required: false },
];

export type ReviewerIndependenceKey =
  "owns_interest" | "trades_minerals" | "works_for_party" | "other_relationship";

export function independenceQuestionsFor(
  sector: ReviewerSector,
): { key: ReviewerIndependenceKey; label: string }[] {
  const { company } = REVIEWER_COPY[sector];
  const a = /^[aeiou]/.test(company) ? "an" : "a";
  return [
    {
      key: "owns_interest",
      label: `Do you own, or have a financial interest in, ${a} ${company}?`,
    },
    { key: "trades_minerals", label: "Do you trade in minerals yourself?" },
    {
      key: "works_for_party",
      label: `Do you work for ${a} ${company} you could be asked to review?`,
    },
    {
      key: "other_relationship",
      label: "Do you have any other relationship that could affect your judgement?",
    },
  ];
}

const INDEPENDENCE_KEYS: ReviewerIndependenceKey[] = [
  "owns_interest",
  "trades_minerals",
  "works_for_party",
  "other_relationship",
];

/** What a reviewer promises on top of the three confirmations every application has. */
export function reviewerPromisesFor(sector: ReviewerSector) {
  const { companies } = REVIEWER_COPY[sector];
  return [
    {
      key: "stays_independent",
      label:
        "I will base every review on the evidence, and tell Beldium about any conflict of interest.",
    },
    {
      key: "keeps_confidential",
      label: `I will keep the information of the ${companies} I review confidential.`,
    },
  ] as const;
}

export interface ReviewerForm {
  profession: string;
  review_areas: string[];
  minerals: string[];
  personal: PersonalForm;
  qualifications: ReviewerApplicationInput["qualifications"];
  certifications: ReviewerApplicationInput["certifications"];
  experience: {
    years_in_sector: string;
    years_reviewing: string;
    previous_employer: string;
    summary: string;
  };
  visits_sites: boolean | null;
  states_covered: string[];
  mobilisation_time: string;
  records_gps_position: boolean | null;
  takes_timestamped_photos: boolean | null;
  independence: Record<ReviewerIndependenceKey, boolean | null>;
  disclosure: string;
  declaration: ReviewerApplicationInput["declaration"];
}

export function emptyReviewerForm(fullName: string, phone: string): ReviewerForm {
  return {
    profession: "",
    review_areas: [],
    minerals: [],
    personal: emptyPersonal(fullName, phone),
    qualifications: [blankQualification],
    certifications: [blankCertification],
    experience: { years_in_sector: "", years_reviewing: "", previous_employer: "", summary: "" },
    visits_sites: null,
    states_covered: [],
    mobilisation_time: "",
    records_gps_position: null,
    takes_timestamped_photos: null,
    independence: {
      owns_interest: null,
      trades_minerals: null,
      works_for_party: null,
      other_relationship: null,
    },
    disclosure: "",
    declaration: {
      stays_independent: false,
      keeps_confidential: false,
      information_true: false,
      consent_to_verification: false,
      understands_verification: false,
      signature: "",
    },
  };
}

export const reviewerNeedsDisclosure = (form: ReviewerForm): boolean =>
  INDEPENDENCE_KEYS.some((key) => form.independence[key] === true);

/** What one step is missing, by field name; empty when it can move on. */
export function validateReviewerStep(
  sector: ReviewerSector,
  step: number,
  form: ReviewerForm,
  attached: ReadonlySet<string>,
  today = new Date().toISOString().slice(0, 10),
): FieldErrors {
  const errors: FieldErrors = {};
  switch (step) {
    case 0:
      if (!form.profession) errors["profession"] = REQUIRED;
      if (!form.review_areas.length) errors["review_areas"] = "Choose at least one.";
      if (REVIEWER_COPY[sector].asksMinerals && !form.minerals.length)
        errors["minerals"] = "Select at least one mineral or material.";
      break;
    case 1:
      return validatePersonal(form.personal, today);
    case 3: {
      const inSector = validateYears(form.experience.years_in_sector);
      if (inSector) errors["years_in_sector"] = inSector;
      const reviewing = validateYears(form.experience.years_reviewing);
      if (reviewing) errors["years_reviewing"] = reviewing;
      if (!form.experience.summary.trim()) errors["summary"] = REQUIRED;
      break;
    }
    case 4:
      if (form.visits_sites === null) errors["visits_sites"] = ANSWER;
      // Someone who reviews documents only is not asked about travel.
      if (form.visits_sites) {
        if (!form.states_covered.length) errors["states_covered"] = "Select at least one state.";
        if (form.records_gps_position === null) errors["records_gps_position"] = ANSWER;
        if (form.takes_timestamped_photos === null) errors["takes_timestamped_photos"] = ANSWER;
      }
      break;
    case 5:
      return validateDocuments(REVIEWER_DOCUMENTS, attached);
    case 6: {
      for (const key of INDEPENDENCE_KEYS)
        if (form.independence[key] === null) errors[key] = ANSWER;
      if (reviewerNeedsDisclosure(form) && !form.disclosure.trim()) errors["disclosure"] = REQUIRED;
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

/** Which step each part of the payload is filled in on. */
const SECTION_STEPS: Record<string, number> = {
  profession: 0,
  review_areas: 0,
  minerals: 0,
  personal: 1,
  qualifications: 2,
  certifications: 2,
  experience: 3,
  site_visits: 4,
  ...Object.fromEntries(REVIEWER_DOCUMENTS.map((d) => [d.type, 5])),
  independence: 6,
  declaration: 6,
};

/** The step that holds the first thing the API refused. */
export const reviewerStepForErrors = (errors: FieldErrors): number | null =>
  firstStepWithErrors(SECTION_STEPS, errors);

/** The form as the API takes it. Only call it once every step is complete. */
export function reviewerPayload(
  sector: ReviewerSector,
  form: ReviewerForm,
): ReviewerApplicationInput {
  const { experience, independence } = form;
  const visits = form.visits_sites === true;
  return {
    sector,
    profession: form.profession,
    review_areas: form.review_areas,
    minerals: REVIEWER_COPY[sector].asksMinerals ? form.minerals : [],
    personal: personalPayload(form.personal),
    qualifications: filled(form.qualifications),
    certifications: filled(form.certifications),
    experience: {
      years_in_sector: Number(experience.years_in_sector),
      years_reviewing: Number(experience.years_reviewing),
      previous_employer: experience.previous_employer.trim(),
      summary: experience.summary.trim(),
    },
    site_visits: {
      available: visits,
      states_covered: visits ? form.states_covered : [],
      mobilisation_time: visits ? form.mobilisation_time.trim() : "",
      records_gps_position: visits && form.records_gps_position === true,
      takes_timestamped_photos: visits && form.takes_timestamped_photos === true,
    },
    independence: {
      owns_interest: independence.owns_interest === true,
      trades_minerals: independence.trades_minerals === true,
      works_for_party: independence.works_for_party === true,
      other_relationship: independence.other_relationship === true,
      disclosure: reviewerNeedsDisclosure(form) ? form.disclosure.trim() : "",
    },
    declaration: { ...form.declaration, signature: form.declaration.signature.trim() },
  };
}

/** The first step with something missing, or null when the whole form is ready. */
export function firstIncompleteReviewerStep(
  sector: ReviewerSector,
  form: ReviewerForm,
  attached: ReadonlySet<string>,
  today?: string,
): number | null {
  for (let step = 0; step < REVIEWER_STEPS.length; step += 1)
    if (Object.keys(validateReviewerStep(sector, step, form, attached, today)).length) return step;
  return null;
}
