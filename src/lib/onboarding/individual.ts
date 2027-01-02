import type { IndividualPersonal } from "../api/individual";

// What every application from one person has in common, whichever sector it is
// for. Kept apart from the screens so the rules can be tested.

export const ID_TYPES = [
  { value: "nin", label: "National Identification Number (NIN)" },
  { value: "international_passport", label: "International Passport" },
  { value: "drivers_licence", label: "Driver's Licence" },
  { value: "voters_card", label: "Voter's Card" },
] as const;

export type PersonalForm = Omit<IndividualPersonal, "id_type"> & {
  id_type: IndividualPersonal["id_type"] | "";
};

/** A document the form asks for, and whether the person can finish without it. */
export interface IndividualDocument {
  type: string;
  title: string;
  required: boolean;
}

export type FieldErrors = Record<string, string>;

export const REQUIRED = "This field is required.";
export const ANSWER = "Answer yes or no.";

export const blankQualification = { qualification: "", institution: "", year: "" };
export const blankCertification = { name: "", certificate_number: "", expiry: "" };

export function emptyPersonal(fullName: string, phone: string): PersonalForm {
  return {
    full_legal_name: fullName,
    date_of_birth: "",
    phone,
    residential_address: "",
    state: "",
    country: "Nigeria",
    id_type: "",
    id_number: "",
    tax_identifier: "",
  };
}

/** Rows somebody typed into, trimmed; the always-present blank row is dropped. */
export function filled<T extends Record<string, string>>(rows: T[]): T[] {
  return rows
    .map((row) => Object.fromEntries(Object.entries(row).map(([k, v]) => [k, v.trim()])) as T)
    .filter((row) => Object.values(row).some(Boolean));
}

export function validatePersonal(personal: PersonalForm, today: string): FieldErrors {
  const errors: FieldErrors = {};
  for (const name of [
    "full_legal_name",
    "date_of_birth",
    "phone",
    "residential_address",
    "state",
    "country",
    "id_type",
    "id_number",
  ] as const)
    if (!personal[name].trim()) errors[name] = REQUIRED;
  if (personal.date_of_birth && personal.date_of_birth >= today)
    errors["date_of_birth"] = "Enter your date of birth.";
  if (personal.id_type === "nin" && !/^\d{11}$/.test(personal.id_number.trim()))
    errors["id_number"] = "A NIN has 11 digits.";
  return errors;
}

export function validateYears(value: string): string | null {
  const years = value.trim();
  return /^\d{1,2}$/.test(years) && Number(years) <= 80 ? null : "Enter a whole number.";
}

export function validateDocuments(
  documents: readonly IndividualDocument[],
  attached: ReadonlySet<string>,
): FieldErrors {
  return Object.fromEntries(
    documents
      .filter((d) => d.required && !attached.has(d.type))
      .map((d) => [d.type, "This document is required."]),
  );
}

export function personalPayload(personal: PersonalForm): IndividualPersonal {
  return {
    full_legal_name: personal.full_legal_name.trim(),
    date_of_birth: personal.date_of_birth,
    phone: personal.phone.trim(),
    residential_address: personal.residential_address.trim(),
    state: personal.state,
    country: personal.country.trim(),
    id_type: personal.id_type || "nin",
    id_number: personal.id_number.trim(),
    tax_identifier: personal.tax_identifier.trim(),
  };
}

/**
 * The step that holds the first thing the API refused, so the person is taken
 * to it. The API names a field by its path (`personal.id_number`).
 */
export function firstStepWithErrors(
  sectionSteps: Record<string, number>,
  errors: FieldErrors,
): number | null {
  const steps = Object.keys(errors)
    .map((path) => sectionSteps[path.split(".")[0] ?? ""])
    .filter((step) => step !== undefined);
  return steps.length ? Math.min(...steps) : null;
}
