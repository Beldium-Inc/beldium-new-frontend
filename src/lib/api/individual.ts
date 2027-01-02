// What an application from one person carries, whichever sector it is for:
// Quality & Control has its own endpoint (./quality.ts), and the other sectors
// share the one in ./reviewers.ts.

import type { UUID } from "./types";

export interface IndividualPersonal {
  full_legal_name: string;
  /** ISO date (YYYY-MM-DD). */
  date_of_birth: string;
  /** E.164. */
  phone: string;
  residential_address: string;
  state: string;
  country: string;
  id_type: "nin" | "international_passport" | "drivers_licence" | "voters_card";
  id_number: string;
  /** Optional: blank when the person has none to give. */
  tax_identifier: string;
}

/** As read back: the ID number, Tax ID and address are left out. */
export type IndividualPersonalSummary = Omit<
  IndividualPersonal,
  "id_number" | "tax_identifier" | "residential_address"
> & { id_number_last4: string };

export type IndividualApplicationStatus =
  "submitted" | "in_review" | "info_requested" | "approved" | "rejected";

export interface IndividualDocumentRecord {
  id: UUID;
  document_type: string;
  title: string;
  original_name: string;
  created_at: string;
}

/**
 * One multipart request: the answers as a JSON string under `data`, and each
 * attached file under its document type.
 */
export function individualApplicationBody(input: object, files: Record<string, File>): FormData {
  const form = new FormData();
  form.append("data", JSON.stringify(input));
  for (const [documentType, file] of Object.entries(files)) form.append(documentType, file);
  return form;
}
