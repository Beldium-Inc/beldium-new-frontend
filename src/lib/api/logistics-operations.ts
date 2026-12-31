import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { apiDownload, apiFetch, saveDownload } from "./client";
import type { Driver, LogisticsListQuery, Vehicle } from "./logistics";
import { useHasTokens } from "./queries";
import type { Paginated, UUID } from "./types";

// Read side of logistics operations for the compliance desk and regulators:
// trips (movements), their deliveries and incidents, plus the per-vehicle and
// per-driver review. Shapes mirror `beldium-backend/logistics/serializers.py`.
// The Logistics Portal (llogisticsportal) owns the partner's write side.

const BASE = "/logistics";

// --- movements -------------------------------------------------------------------

export type MovementStatus =
  | "scheduled"
  | "assigned"
  | "loading"
  | "in_transit"
  | "delayed"
  | "arrived"
  | "delivered"
  | "cancelled";

export const MOVEMENT_STATUS_LABEL: Record<MovementStatus, string> = {
  scheduled: "Scheduled",
  assigned: "Assigned",
  loading: "Loading",
  in_transit: "In transit",
  delayed: "Delayed",
  arrived: "Arrived",
  delivered: "Delivered",
  cancelled: "Cancelled",
};

/** The order a trip moves through, for the progress strip. Delayed and cancelled sit outside it. */
export const MOVEMENT_STAGES: MovementStatus[] = [
  "scheduled",
  "assigned",
  "loading",
  "in_transit",
  "arrived",
  "delivered",
];

// Trip checks: HOLD, seals, weights, truck or driver changes and receipt. Not
// served yet, so every field is optional and the desk shows the checks only
// once `on_hold` arrives. Names match llogisticsportal/src/lib/api/operations.ts.

export interface MovementHold {
  id: UUID;
  reason: string;
  reason_label: string;
  detail: string;
  automatic: boolean;
  raised_by_name: string;
  raised_at: string;
  trip_status: MovementStatus;
  released_by_name: string;
  released_at: string | null;
  release_reason: string;
  is_open: boolean;
}

/** One reading of the seal and the weighbridge. Weights are tonnes, sent as strings. */
export interface Weighing {
  id: UUID;
  point: "loading" | "arrival";
  gross_tonnes: string;
  tare_tonnes: string;
  net_tonnes: string;
  weighbridge_reference: string;
  seal_number: string;
  seal_intact: boolean;
  recorded_by_name: string;
  recorded_at: string;
  occurred_at: string | null;
  evidence_name: string;
  replaces: UUID | null;
  reason: string;
  is_current: boolean;
}

export interface MovementAssignment {
  id: UUID;
  vehicle: UUID | null;
  vehicle_registration: string;
  driver: UUID | null;
  driver_name: string;
  previous_vehicle_registration: string;
  previous_driver_name: string;
  reason: string;
  assigned_by_name: string;
  assigned_at: string;
}

/** What the signed-in person may do on this trip. The endpoint still checks. */
export interface MovementCan {
  assign: boolean;
  update_status: boolean;
  raise_hold: boolean;
  release_hold: boolean;
  record_loading: boolean;
  record_arrival: boolean;
  complete_delivery: boolean;
  confirm_receipt: boolean;
  approve_dispatch: boolean;
}

export interface MovementCheckFields {
  on_hold?: boolean;
  open_holds?: MovementHold[];
  loading?: Weighing | null;
  arrival?: Weighing | null;
  weight_difference_tonnes?: string | null;
  /** Null while nobody has set how much the weights may differ. */
  weight_tolerance_percent?: string | null;
  receiver_organisation?: UUID | null;
  receiver_name?: string;
  payload_limit_tonnes?: string | null;
  can?: MovementCan;
}

/** False while the backend does not serve the trip checks; none is shown then. */
export const checksServed = (m: MovementCheckFields) => m.on_hold !== undefined;

export interface Movement extends MovementCheckFields {
  id: UUID;
  company: UUID;
  reference: string;
  request: UUID | null;
  batch_id: string;
  rfq_id: string;
  transaction_id: string;
  movement_type: string;
  miner: string;
  buyer: string;
  mineral: string;
  quantity: string;
  quantity_unit: string;
  quantity_display: string;
  origin: string;
  destination: string;
  vehicle: UUID | null;
  vehicle_registration?: string | undefined;
  driver: UUID | null;
  driver_name?: string | undefined;
  pickup_at: string | null;
  eta_at: string | null;
  delivered_at: string | null;
  status: MovementStatus;
  last_latitude: string | null;
  last_longitude: string | null;
  last_gps_at: string | null;
  /** Holds seal number, weighbridge ticket and loaded quantity until they become columns (BE-L4). */
  metadata: Record<string, unknown>;
  created_at: string;
  updated_at: string;
}

export function listMovements(query: LogisticsListQuery = {}): Promise<Paginated<Movement>> {
  return apiFetch<Paginated<Movement>>(`${BASE}/movements/`, { query });
}

export function getMovement(id: UUID): Promise<Movement> {
  return apiFetch<Movement>(`${BASE}/movements/${id}/`);
}

export type RaisedHoldReason = "manual" | "documents" | "route_blocked";

const movementPath = (id: UUID) => `${BASE}/movements/${id}`;

export const listHolds = (id: UUID) => apiFetch<MovementHold[]>(`${movementPath(id)}/holds/`);
export const listWeighings = (id: UUID) => apiFetch<Weighing[]>(`${movementPath(id)}/weighings/`);
export const listAssignments = (id: UUID) =>
  apiFetch<MovementAssignment[]>(`${movementPath(id)}/assignments/`);

export const downloadWeighingEvidence = async (id: UUID, weighing: Weighing) =>
  saveDownload(
    await apiDownload(`${movementPath(id)}/weighings/${weighing.id}/evidence/`, {
      fallbackName: weighing.evidence_name || "weighbridge-ticket",
    }),
  );

// --- deliveries --------------------------------------------------------------------

export type DeliveryStatus =
  | "pending"
  | "in_transit"
  | "arrived"
  | "awaiting_receipt"
  | "completed"
  | "variance_flagged"
  | "cancelled";

export const DELIVERY_STATUS_LABEL: Record<DeliveryStatus, string> = {
  pending: "Pending",
  in_transit: "In transit",
  arrived: "Arrived",
  awaiting_receipt: "Awaiting receipt",
  completed: "Completed",
  variance_flagged: "Variance flagged",
  cancelled: "Cancelled",
};

export type ReceiptCondition = "good" | "damaged" | "disputed";

/** The receiver's own answer, separate from the haulier's handover. */
export interface DeliveryReceipt {
  received_by_name: string;
  condition: ReceiptCondition;
  note: string;
  confirmed_by_name: string;
  confirmed_at: string;
  /** True when compliance confirmed for a receiver who is not on Beldium. */
  on_behalf: boolean;
  proof_name: string;
}

export interface ConfirmReceiptInput {
  received_quantity: string;
  received_by_name: string;
  condition: ReceiptCondition;
  receipt_reference: string;
  note: string;
  proof_file: File;
}

export interface Delivery {
  id: UUID;
  company: UUID;
  reference: string;
  movement: UUID;
  movement_reference: string;
  transaction_id: string;
  destination_type: string;
  destination: string;
  expected_quantity: string;
  received_quantity: string | null;
  quantity_unit: string;
  receipt_reference: string;
  arrived_at: string | null;
  custody_transferred_at: string | null;
  status: DeliveryStatus;
  variance: string | null;
  /** Missing until the backend serves receiver confirmation. */
  receipt?: DeliveryReceipt | null;
  metadata: Record<string, unknown>;
  created_at: string;
  updated_at: string;
}

export function listDeliveries(query: LogisticsListQuery = {}): Promise<Paginated<Delivery>> {
  return apiFetch<Paginated<Delivery>>(`${BASE}/deliveries/`, { query });
}

export function confirmReceipt(id: UUID, input: ConfirmReceiptInput): Promise<Delivery> {
  const form = new FormData();
  for (const [key, value] of Object.entries(input)) if (value !== "") form.append(key, value);
  return apiFetch<Delivery>(`${BASE}/deliveries/${id}/confirm-receipt/`, {
    method: "POST",
    body: form,
  });
}

export const downloadProof = async (delivery: Delivery) =>
  saveDownload(
    await apiDownload(`${BASE}/deliveries/${delivery.id}/proof/`, {
      fallbackName: delivery.receipt?.proof_name || `${delivery.reference}-proof`,
    }),
  );

// --- incidents ---------------------------------------------------------------------

export type IncidentStatus = "open" | "under_investigation" | "resolved" | "closed";

export const INCIDENT_STATUS_LABEL: Record<IncidentStatus, string> = {
  open: "Open",
  under_investigation: "Under investigation",
  resolved: "Resolved",
  closed: "Closed",
};

export interface Incident {
  id: UUID;
  company: UUID;
  reference: string;
  movement: UUID | null;
  movement_reference?: string | undefined;
  vehicle_registration?: string | undefined;
  driver_name?: string | undefined;
  incident_type: string;
  severity: "low" | "medium" | "high" | "critical";
  status: IncidentStatus;
  location: string;
  occurred_at: string;
  description: string;
  immediate_action: string;
  resolution: string;
  created_at: string;
  updated_at: string;
}

export function listIncidents(query: LogisticsListQuery = {}): Promise<Paginated<Incident>> {
  return apiFetch<Paginated<Incident>>(`${BASE}/incidents/`, { query });
}

// --- per-asset review ----------------------------------------------------------------

/**
 * The review state of one vehicle or driver. Not served yet: until the backend
 * adds `review_status` and the review endpoints the field is absent and the
 * readiness page shows credential checks only.
 */
export type AssetReviewStatus = "pending" | "verified" | "rejected";

export const ASSET_REVIEW_LABEL: Record<AssetReviewStatus, string> = {
  pending: "Waiting for review",
  verified: "Verified",
  rejected: "Rejected",
};

export type AssetReviewFields = {
  review_status?: AssetReviewStatus;
  review_notes?: string;
  reviewed_at?: string | null;
};

export type ReviewedVehicle = Vehicle & AssetReviewFields;
export type ReviewedDriver = Driver & AssetReviewFields;

export type AssetDecision = "verified" | "rejected";

export function reviewAsset(
  kind: "vehicles" | "drivers",
  id: UUID,
  input: { decision: AssetDecision; notes: string },
): Promise<ReviewedVehicle | ReviewedDriver> {
  return apiFetch(`${BASE}/${kind}/${id}/review/`, { method: "POST", body: input });
}

/** True once the backend serves per-asset review on these rows. */
export function hasAssetReview(rows: AssetReviewFields[]): boolean {
  return rows.some((r) => r.review_status !== undefined);
}

// --- hooks -------------------------------------------------------------------------

const FULL_PAGE: LogisticsListQuery = { page_size: 100 };
const STALE = 30_000;

export const operationsKeys = {
  movements: (q: LogisticsListQuery) => ["logistics", "movements", q] as const,
  movement: (id: UUID) => ["logistics", "movement", id] as const,
  deliveries: (q: LogisticsListQuery) => ["logistics", "deliveries", q] as const,
  incidents: (q: LogisticsListQuery) => ["logistics", "incidents", q] as const,
};

export function useMovements(query: LogisticsListQuery = FULL_PAGE) {
  const hasTokens = useHasTokens();
  return useQuery({
    queryKey: operationsKeys.movements(query),
    queryFn: () => listMovements(query),
    enabled: hasTokens,
    staleTime: STALE,
  });
}

export function useMovement(id: UUID | null) {
  const hasTokens = useHasTokens();
  return useQuery({
    queryKey: operationsKeys.movement(id ?? ""),
    queryFn: () => getMovement(id as UUID),
    enabled: hasTokens && Boolean(id),
  });
}

/** The trip's full check record, asked for only once the backend serves it. */
export function useMovementRecord(id: UUID, enabled: boolean) {
  const holds = useQuery({
    queryKey: ["logistics", "movement-holds", id],
    queryFn: () => listHolds(id),
    enabled,
  });
  const weighings = useQuery({
    queryKey: ["logistics", "movement-weighings", id],
    queryFn: () => listWeighings(id),
    enabled,
  });
  const assignments = useQuery({
    queryKey: ["logistics", "movement-assignments", id],
    queryFn: () => listAssignments(id),
    enabled,
  });
  return { holds, weighings, assignments };
}

function useLogisticsMutation<I>(fn: (input: I) => Promise<unknown>) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: fn,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["logistics"] }),
  });
}

export const useRaiseHold = () =>
  useLogisticsMutation((input: { id: UUID; reason: RaisedHoldReason; detail: string }) =>
    apiFetch(`${movementPath(input.id)}/holds/`, {
      method: "POST",
      body: { reason: input.reason, detail: input.detail },
    }),
  );

export const useReleaseHold = () =>
  useLogisticsMutation((input: { id: UUID; holdId: UUID; reason: string }) =>
    apiFetch(`${movementPath(input.id)}/holds/${input.holdId}/release/`, {
      method: "POST",
      body: { reason: input.reason },
    }),
  );

export const useConfirmReceipt = () =>
  useLogisticsMutation((input: { id: UUID; receipt: ConfirmReceiptInput }) =>
    confirmReceipt(input.id, input.receipt),
  );

export function useDeliveries(query: LogisticsListQuery = FULL_PAGE) {
  const hasTokens = useHasTokens();
  return useQuery({
    queryKey: operationsKeys.deliveries(query),
    queryFn: () => listDeliveries(query),
    enabled: hasTokens,
    staleTime: STALE,
  });
}

export function useIncidents(query: LogisticsListQuery = FULL_PAGE) {
  const hasTokens = useHasTokens();
  return useQuery({
    queryKey: operationsKeys.incidents(query),
    queryFn: () => listIncidents(query),
    enabled: hasTokens,
    staleTime: STALE,
  });
}

export function useReviewAsset() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: {
      kind: "vehicles" | "drivers";
      id: UUID;
      decision: AssetDecision;
      notes: string;
    }) => reviewAsset(input.kind, input.id, { decision: input.decision, notes: input.notes }),
    onSuccess: () => void queryClient.invalidateQueries({ queryKey: ["logistics"] }),
  });
}
