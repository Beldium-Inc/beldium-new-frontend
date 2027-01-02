// The Q&C batch flow: a batch from declaration to certificate, its HOLDs and
// its evidence. The server decides who may do what: `my_actions` on a batch
// lists the steps this person can take now, and every step answers with the
// whole batch as it stands afterwards.
import { apiFetch, apiFetchBlob } from "./client";
import { apiUrl } from "./config";
import type { Paginated, UUID } from "./types";

const BASE = "/quality/batches";

export type BatchStage =
  "S01" | "S02" | "S03" | "S04" | "S05" | "S06" | "S07" | "S08" | "S09" | "S10" | "FAILED";

export type BatchAction =
  | "advance"
  | "assign_site_inspection"
  | "assign_sampling"
  | "submit_site_inspection"
  | "submit_sampling_record"
  | "create_test_request"
  | "hand_over"
  | "confirm_handover"
  | "record_lab_receipt"
  | "submit_assay_report"
  | "record_decision"
  | "raise_hold"
  | "release_hold"
  | "upload_evidence"
  | "review_evidence"
  | "sign_off_evidence"
  | "issue_certificate"
  // Proposed names for the FAIL dispute. No server sends them yet.
  | "dispute_fail"
  | "review_dispute"
  | "order_retest"
  | "record_committee_decision";

export type DecisionOutcome = "PASS" | "BORDERLINE" | "FAIL";

/**
 * Set on a simulation batch and on every record that hangs off it. An API that
 * does not serve the mark yet leaves it out, and nothing is then a simulation.
 */
export interface SimulationMark {
  is_simulation?: boolean;
}

export interface BatchLimit {
  analyte: string;
  unit?: string;
  min?: string;
  max?: string;
  method?: string;
}

export interface BatchDeclaration {
  supplier_organisation_id: UUID | null;
  supplier_name: string;
  mine_site: string;
  declared_quantity_kg: string;
  declared_grade: string;
  buyer_spec_id: UUID;
  /** Left out for roles that may not see the buyer. */
  buyer_name?: string;
  declared_by: string;
  on_behalf: boolean;
  declaration_approved: boolean;
  declared_at: string | null;
}

export interface BatchHold extends SimulationMark {
  id: UUID;
  reason: string;
  reason_label: string;
  detail: string;
  raised_by: string;
  raised_at: string;
  deadline: string | null;
  deadline_set: boolean;
  rule_version: string;
  released: boolean;
  released_by: string | null;
  release_reason: string | null;
}

interface PhoneReading {
  latitude?: string;
  longitude?: string;
  device_time?: string;
  server_time?: string;
}

export interface SiteInspection extends PhoneReading {
  id: UUID;
  inspector: string;
  distance_from_site_m: number;
  findings: string;
  site_matches_declaration: boolean;
  rule_version: string;
}

/** A laboratory gets only the sample, the seal and the weight. */
export interface SamplingRecord extends PhoneReading, SimulationMark {
  id: UUID;
  sample_reference: string;
  seal_number: string;
  sample_mass_kg: string;
  sampler?: string;
  distance_from_site_m?: number;
  no_conflict_of_interest?: boolean;
  notes?: string;
  rule_version: string;
}

export interface CustodyTransfer extends PhoneReading {
  id: UUID;
  sequence: number;
  from: string;
  to: string;
  given_by: string;
  seal_number: string;
  seal_intact: boolean;
  confirmed: boolean;
  received_by: string | null;
  received_seal_number: string | null;
  received_seal_intact: boolean | null;
}

export interface LabReceipt {
  received_by: string;
  seal_number: string;
  seal_intact: boolean;
  condition_note: string;
  received_at: string | null;
}

export interface BatchCustody extends SimulationMark {
  seal_number: string | null;
  holder: string | null;
  transfers: CustodyTransfer[];
  lab_receipt: LabReceipt | null;
}

export interface BatchTestRequest extends SimulationMark {
  reference: string;
  laboratory: string;
  laboratory_id: UUID;
  methods: string[];
  limits: BatchLimit[];
  requested_at: string | null;
}

export interface AssayResult {
  analyte: string;
  method: string;
  value: string;
  unit: string;
  uncertainty: string;
}

export interface AssayReport extends SimulationMark {
  id: UUID;
  seal_number: string;
  results: AssayResult[];
  file_sha256: string;
  submitted_by: string;
  submitted_at: string | null;
  superseded: boolean;
  rule_version: string;
}

export interface DecisionParameter {
  analyte: string;
  value: string;
  uncertainty: string;
  unit: string;
  limit: { min: string; max: string };
  within_limits: boolean;
  outcome: DecisionOutcome;
  /**
   * The rule text the decision was made under. On a simulation batch it says
   * that Q&C applied the rule by hand.
   */
  borderline_rule?: unknown;
}

export interface BatchDecision extends SimulationMark {
  id: UUID;
  outcome: DecisionOutcome;
  parameters: DecisionParameter[];
  note: string;
  decided_by: string;
  decided_at: string | null;
  superseded: boolean;
  rule_version: string;
}

export interface EvidenceEntry {
  item_key: string;
  ready: boolean;
  why: string;
  evidence_item_id: UUID | null;
  file_sha256: string | null;
  on_behalf_of: string | null;
}

export interface BatchEvidence extends SimulationMark {
  /** False until Q&C has given the list of 12 items. */
  checklist_set: boolean;
  items: EvidenceEntry[];
  signed_off: boolean;
}

export interface BatchCertificate extends SimulationMark {
  id: UUID;
  reference: string;
  valid_until: string | null;
  seal_number: string;
  verification_hash: string;
  rule_version: string;
  status: "active" | "revoked" | "draft";
}

/**
 * A supplier's dispute of a FAIL. Not served yet, and no name here is agreed:
 * while a batch comes without `dispute`, the page shows nothing about one.
 */
export interface FailDispute extends SimulationMark {
  window_closes_at: string | null;
  locked_at: string | null;
  /** Null until the supplier disputes the result. */
  raised: { reason: string; by: string; at: string } | null;
  review: { has_grounds: boolean; note: string; by: string; at: string } | null;
  retest: {
    laboratory: string;
    ordered_at: string;
    /** Null until the second laboratory reports. */
    confirms_fail: boolean | null;
    reported_at: string | null;
  } | null;
  committee: {
    decide_by: string | null;
    outcome: CommitteeOutcome | null;
    note: string;
    recorded_by: string | null;
    recorded_at: string | null;
  } | null;
}

export type CommitteeOutcome = "uphold" | "overrule" | "resample";

/** A row in the batch list. Sections a role may not read are left out. */
export interface BatchSummary extends SimulationMark {
  id: UUID;
  reference: string;
  stage: BatchStage;
  stage_label: string;
  on_hold: boolean;
  mineral_code: string;
  my_actions: string[];
  names_hidden: boolean;
  declaration?: BatchDeclaration;
}

export interface Batch extends BatchSummary {
  stage_history: {
    from: string;
    to: string;
    by: string;
    at: string | null;
    reason: string;
    rule_version: string;
  }[];
  holds: BatchHold[];
  assignments: {
    id: UUID;
    kind: "site_inspection" | "sampling";
    reference: string;
    organisation: string;
    organisation_id: UUID;
    assigned_at: string | null;
  }[];
  site_inspections?: SiteInspection[];
  sampling_record?: SamplingRecord | null;
  custody?: BatchCustody;
  test_request?: BatchTestRequest;
  assay_reports?: AssayReport[];
  decisions?: BatchDecision[];
  evidence?: BatchEvidence;
  certificate?: BatchCertificate | null;
  dispute?: FailDispute | null;
}

export type BatchQuery = { page?: number; page_size?: number; stage?: BatchStage | "" };

export function listBatches(
  query: BatchQuery = {},
  signal?: AbortSignal,
): Promise<Paginated<BatchSummary>> {
  return apiFetch<Paginated<BatchSummary>>(`${BASE}/`, { query, signal });
}

export function getBatch(id: UUID, signal?: AbortSignal): Promise<Batch> {
  return apiFetch<Batch>(`${BASE}/${id}/`, { signal });
}

export interface DeclareBatchInput {
  mine_site_id: UUID;
  mineral_code: string;
  declared_quantity_kg: string;
  declared_grade: string;
  buyer_spec_id: UUID;
  /** Only a Beldium person declaring for a supplier sends this. */
  supplier_organisation_id?: UUID;
  /** Only Q&C sends this, and only for a supplier that is itself a simulation. */
  is_simulation?: true;
}

export function declareBatch(input: DeclareBatchInput): Promise<Batch> {
  return apiFetch<Batch>(`${BASE}/`, { method: "POST", body: input });
}

/** Where the phone is and what its clock says, as the browser gives them. */
export interface PhonePosition {
  latitude: string;
  longitude: string;
  device_time: string;
}

/** Each step's address and what it sends. */
export interface BatchStepInput {
  advance: Record<string, never>;
  assign: { kind: "site_inspection" | "sampling"; organisation_id: UUID };
  "site-inspection": PhonePosition & { findings: string; site_matches_declaration: boolean };
  "sampling-record": PhonePosition & {
    seal_number: string;
    sample_mass_kg: string;
    no_conflict_of_interest: boolean;
    notes: string;
  };
  "test-request": { laboratory_id: UUID };
  handover: PhonePosition & {
    to_organisation_id: UUID;
    seal_number: string;
    seal_intact: boolean;
  };
  "confirm-handover": PhonePosition & { seal_number: string; seal_intact: boolean };
  "lab-receipt": { seal_number: string; seal_intact: boolean; condition_note: string };
  decision: { parameters: { analyte: string; outcome: DecisionOutcome }[]; note: string };
  holds: { detail: string };
  "evidence-sign-off": Record<string, never>;
  certificate: Record<string, never>;
  dispute: { reason: string };
  "dispute/review": { has_grounds: boolean; note: string };
  "dispute/retest": { laboratory_id: UUID };
  "dispute/committee-decision": { outcome: CommitteeOutcome; note: string };
}

export type BatchStep = keyof BatchStepInput;

export function takeBatchStep<S extends BatchStep>(
  id: UUID,
  step: S,
  body: BatchStepInput[S],
): Promise<Batch> {
  return apiFetch<Batch>(`${BASE}/${id}/${step}/`, { method: "POST", body });
}

export function releaseBatchHold(id: UUID, holdId: UUID, reason: string): Promise<Batch> {
  return apiFetch<Batch>(`${BASE}/${id}/holds/${holdId}/release/`, {
    method: "POST",
    body: { reason },
  });
}

export function submitAssayReport(
  id: UUID,
  input: { file: File; seal_number: string; results: AssayResult[] },
): Promise<Batch> {
  const form = new FormData();
  form.append("file", input.file);
  form.append("seal_number", input.seal_number);
  form.append("results", JSON.stringify(input.results));
  return apiFetch<Batch>(`${BASE}/${id}/assay-report/`, { method: "POST", body: form });
}

export function uploadBatchEvidence(
  id: UUID,
  input: { item_key: string; file: File; on_behalf_of_id?: UUID | undefined },
): Promise<Batch> {
  const form = new FormData();
  form.append("item_key", input.item_key);
  form.append("file", input.file);
  if (input.on_behalf_of_id) form.append("on_behalf_of_id", input.on_behalf_of_id);
  return apiFetch<Batch>(`${BASE}/${id}/evidence/`, { method: "POST", body: form });
}

export function reviewBatchEvidence(
  id: UUID,
  itemId: UUID,
  input: { verified: boolean; note: string },
): Promise<Batch> {
  return apiFetch<Batch>(`${BASE}/${id}/evidence/${itemId}/review/`, {
    method: "POST",
    body: input,
  });
}

/** The download route needs the token, so a plain link would be refused. */
export async function openBatchEvidence(id: UUID, itemId: UUID): Promise<void> {
  const blob = await apiFetchBlob(apiUrl(`${BASE}/${id}/evidence/${itemId}/file/`));
  const url = URL.createObjectURL(blob);
  window.open(url, "_blank", "noopener");
  setTimeout(() => URL.revokeObjectURL(url), 60_000);
}
