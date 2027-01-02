import type { ApprovalTarget, SecondApproval } from "@/lib/api/quality-approvals";

/** What each request asks for, and what happens the moment it is approved. */
export const APPROVAL_TARGETS: Record<ApprovalTarget, { label: string; onApproval: string }> = {
  setting_change: {
    label: "Change a rule setting",
    onApproval: "The new value is recorded and a new rule version starts.",
  },
  certificate_revocation: {
    label: "Revoke a certificate",
    onApproval: "The certificate is revoked, and the public check says so.",
  },
  partner_approval: {
    label: "Approve a partner",
    onApproval: "The partner is approved and told by email.",
  },
  partner_removal: {
    label: "Remove a partner",
    onApproval: "The partner's role ends, and with it their access.",
  },
  hold_release_escalated: {
    label: "Release a HOLD past its deadline",
    onApproval: "The HOLD is released and the batch can move on.",
  },
  ncr_severity_lowering: {
    label: "Lower the severity of a nonconformity",
    onApproval: "The lower severity takes effect.",
  },
  fail_overrule: {
    label: "Overrule a FAIL",
    onApproval: "The FAIL is overruled. The first decision stays on the record.",
  },
  batch_declaration: {
    label: "Batch entered on behalf of a supplier",
    onApproval: "The declaration counts, and the batch can move on.",
  },
  evidence_item: {
    label: "Evidence entered on behalf of a company",
    onApproval: "The evidence counts once Q&C has verified it.",
  },
};

export function approvalLabel(target: string): string {
  return target in APPROVAL_TARGETS
    ? APPROVAL_TARGETS[target as ApprovalTarget].label
    : target.replace(/_/g, " ");
}

export function onApprovalText(target: string): string {
  return target in APPROVAL_TARGETS
    ? APPROVAL_TARGETS[target as ApprovalTarget].onApproval
    : "The action is carried out.";
}

/** The waiting request on one record, if there is one. */
export function findPending(
  rows: SecondApproval[],
  target: ApprovalTarget,
  targetId: string,
): SecondApproval | null {
  return (
    rows.find(
      (row) => row.status === "pending" && row.target_type === target && row.target_id === targetId,
    ) ?? null
  );
}

/** What came of an action, read from the record the server sent back. */
export type ActionOutcome = "done" | "waiting" | "failed";

export const WAITING_TEXT = "Sent for second approval. Nothing changes until it is approved.";

function plain(value: unknown): string {
  if (value === null || value === undefined || value === "") return "Not given";
  if (typeof value === "boolean") return value ? "Yes" : "No";
  if (Array.isArray(value)) return value.map(plain).join(", ");
  if (typeof value === "object") return JSON.stringify(value);
  const text = String(value);
  return /^\d{4}-\d{2}-\d{2}T/.test(text) ? new Date(text).toLocaleString() : text;
}

/** What was asked for, one line for each thing, so the approver sees all of it. */
export function detailRows(details: SecondApproval["details"]): { name: string; value: string }[] {
  return Object.entries(details ?? {}).map(([key, value]) => {
    const words = key.replace(/_/g, " ");
    return { name: words.charAt(0).toUpperCase() + words.slice(1), value: plain(value) };
  });
}

// --- severity ------------------------------------------------------------------

/** From the lowest to the highest. */
export const SEVERITIES = [
  { value: "minor", label: "Minor" },
  { value: "major", label: "Major" },
  { value: "critical", label: "Critical" },
] as const;

type Severity = (typeof SEVERITIES)[number]["value"];

/** Lowering needs the second approval. Raising does not. */
export function isLowering(from: Severity, to: Severity): boolean {
  const rank = (severity: Severity) => SEVERITIES.findIndex((row) => row.value === severity);
  return rank(to) < rank(from);
}
