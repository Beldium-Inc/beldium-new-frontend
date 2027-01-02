import { Hourglass } from "lucide-react";
import { Link } from "@tanstack/react-router";

import {
  useSecondApprovals,
  type ApprovalTarget,
  type SecondApproval,
} from "@/lib/api/quality-approvals";
import { findPending } from "./approval-rules";
import { useBeldium } from "./store";

/** Roles that can have the approval queue. The server still decides who reads it. */
const QUEUE_ROLES = ["QC", "CEO", "TL"];

export function useMayReadApprovals(): boolean {
  const { roleCodes } = useBeldium();
  return roleCodes.some((code) => QUEUE_ROLES.includes(code));
}

/** Looks up the request waiting on a record, for the people who read the queue. */
export function usePendingApprovals() {
  const mayRead = useMayReadApprovals();
  const pending = useSecondApprovals({ status: "pending", page_size: 100 }, mayRead);
  const rows = pending.data?.results ?? [];
  return (target: ApprovalTarget, targetId: string): SecondApproval | null =>
    findPending(rows, target, targetId);
}

/** Says on a record that an action on it is waiting, and for whom. */
export function PendingApprovalNote({ request }: { request: SecondApproval | null }) {
  if (!request) return null;
  return (
    <div className="flex gap-2.5 rounded-lg border border-warning/40 bg-warning/10 px-4 py-3 text-xs leading-relaxed text-foreground">
      <Hourglass className="mt-0.5 size-4 shrink-0" />
      <p>
        <span className="font-semibold">Waiting for second approval.</span> {request.summary}. Asked
        for by {request.requested_by}
        {request.requested_at ? ` on ${new Date(request.requested_at).toLocaleDateString()}` : ""}.
        Nothing changes until it is approved.{" "}
        <Link to="/quality/approvals" className="font-medium text-link underline">
          Open approvals
        </Link>
      </p>
    </div>
  );
}
