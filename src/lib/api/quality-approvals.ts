// Second approvals: an action that one person asks for and another approves
// before it happens. Also the approver's away periods, when a deputy may act.
import { keepPreviousData, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { apiFetch } from "./client";
import { ApiError } from "./errors";
import type { SimulationMark } from "./quality-batches";
import { useHasTokens } from "./queries";
import type { Paginated, UUID } from "./types";

const BASE = "/quality";

export type ApprovalTarget =
  | "setting_change"
  | "certificate_revocation"
  | "partner_approval"
  | "partner_removal"
  | "hold_release_escalated"
  | "ncr_severity_lowering"
  | "fail_overrule"
  | "batch_declaration"
  | "evidence_item";

export interface SecondApproval extends SimulationMark {
  id: UUID;
  /** Null or left out for an action that has no batch. */
  batch_id?: UUID | null;
  batch_reference?: string | null;
  /** One of `ApprovalTarget`; a newer server can send one this build does not know. */
  target_type: string;
  target_id: string;
  on_behalf_of?: string | null;
  requested_by: string;
  requested_at: string | null;
  summary: string;
  status: "pending" | "approved" | "rejected" | "withdrawn";
  decided_by: string | null;
  decided_at: string | null;
  reason: string | null;

  // The rest is not served yet, and no name is agreed for it. While a field is
  // missing, the screen leaves out what depends on it.
  /** Exactly what was asked for, such as the new value and its date. */
  details?: Record<string, unknown>;
  /** False when this person may not decide this request. */
  can_decide?: boolean;
  /** True for the person who raised it, while it is waiting. */
  can_withdraw?: boolean;
  /** True when the deputy decided in place of the approver. */
  decided_as_deputy?: boolean;
}

export type ApprovalQuery = { status?: "pending" | ""; page?: number; page_size?: number };

export function listSecondApprovals(
  query: ApprovalQuery,
  signal?: AbortSignal,
): Promise<Paginated<SecondApproval>> {
  return apiFetch<Paginated<SecondApproval>>(`${BASE}/second-approvals/`, { query, signal });
}

export function decideSecondApproval(
  id: UUID,
  input: { decision: "approved" | "rejected"; reason: string },
): Promise<SecondApproval> {
  return apiFetch<SecondApproval>(`${BASE}/second-approvals/${id}/decide/`, {
    method: "POST",
    body: input,
  });
}

/** Offered only on a row with `can_withdraw`. */
export function withdrawSecondApproval(id: UUID, reason: string): Promise<SecondApproval> {
  return apiFetch<SecondApproval>(`${BASE}/second-approvals/${id}/withdraw/`, {
    method: "POST",
    body: { reason },
  });
}

// --- who approves, and when the deputy may ----------------------------------------

export interface AwayPeriod {
  id: UUID;
  starts_at: string;
  ends_at: string;
  reason: string;
  opened_by: string;
  closed_at: string | null;
  closed_by: string | null;
}

/** Not served yet: a server without it answers 404, and the panel stays hidden. */
export interface ApproverStatus {
  approver: string;
  deputy: string | null;
  /** The away period open now, when the deputy may decide. */
  away_now: AwayPeriod | null;
  periods: AwayPeriod[];
  /** True for the approver, and for an Admin who is not also the deputy. */
  can_open_away: boolean;
  can_close_away: boolean;
}

export async function getApproverStatus(signal?: AbortSignal): Promise<ApproverStatus | null> {
  try {
    return await apiFetch<ApproverStatus>(`${BASE}/second-approver/`, { signal });
  } catch (error) {
    if (error instanceof ApiError && (error.status === 404 || error.status === 403)) return null;
    throw error;
  }
}

export function openAwayPeriod(input: {
  starts_at: string;
  ends_at: string;
  reason: string;
}): Promise<ApproverStatus> {
  return apiFetch<ApproverStatus>(`${BASE}/second-approver/away/`, {
    method: "POST",
    body: input,
  });
}

export function closeAwayPeriod(id: UUID): Promise<ApproverStatus> {
  return apiFetch<ApproverStatus>(`${BASE}/second-approver/away/${id}/close/`, { method: "POST" });
}

// --- hooks -----------------------------------------------------------------------

const approvalsKey = ["quality", "second-approvals"] as const;
const approverKey = ["quality", "second-approver"] as const;

export function useSecondApprovals(query: ApprovalQuery, enabled = true) {
  const hasTokens = useHasTokens();
  return useQuery({
    queryKey: [...approvalsKey, query] as const,
    queryFn: ({ signal }) => listSecondApprovals(query, signal),
    enabled: enabled && hasTokens,
    placeholderData: keepPreviousData,
    retry: false,
  });
}

export function useApproverStatus() {
  const hasTokens = useHasTokens();
  return useQuery({
    queryKey: approverKey,
    queryFn: ({ signal }) => getApproverStatus(signal),
    enabled: hasTokens,
    staleTime: 60_000,
    retry: false,
  });
}

/** A decision carries out the action it approves, so all Q&C data is refreshed. */
function useApprovalMutation<Input, Output>(run: (input: Input) => Promise<Output>) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: run,
    onSettled: () => void queryClient.invalidateQueries({ queryKey: ["quality"] }),
  });
}

export const useDecideSecondApproval = () =>
  useApprovalMutation((input: { id: UUID; decision: "approved" | "rejected"; reason: string }) =>
    decideSecondApproval(input.id, { decision: input.decision, reason: input.reason }),
  );

export const useWithdrawSecondApproval = () =>
  useApprovalMutation((input: { id: UUID; reason: string }) =>
    withdrawSecondApproval(input.id, input.reason),
  );

export const useOpenAwayPeriod = () => useApprovalMutation(openAwayPeriod);
export const useCloseAwayPeriod = () => useApprovalMutation(closeAwayPeriod);
