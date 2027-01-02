import { expect, test } from "bun:test";

import { ApiError } from "../../src/lib/api/errors";
import type { SecondApproval } from "../../src/lib/api/quality-approvals";
import type { Batch, BatchHold, FailDispute } from "../../src/lib/api/quality-batches";
import type { NonConformity } from "../../src/shared/sectors/quality/types";
import { readScreen } from "../support/quality-screen";

const { ApprovalRow } = await import("../../src/shared/sectors/quality/approval-row");
const { BatchRecord } = await import("../../src/shared/sectors/quality/batch-record");
const { SeverityHistory } = await import("../../src/shared/sectors/quality/ncr-severity");
const { RootCauses } = await import("../../src/shared/sectors/quality/root-cause");
const { refusalLines } = await import("../../src/shared/sectors/quality/step-dialog");
const { APPROVAL_TARGETS, approvalLabel, detailRows, findPending, isLowering } =
  await import("../../src/shared/sectors/quality/approval-rules");
const { disputeState } = await import("../../src/shared/sectors/quality/dispute-rules");

/** Shaped like a row the API gives today. */
const request: SecondApproval = {
  id: "a1",
  batch_id: "b1",
  batch_reference: "T-BATCH-1",
  target_type: "batch_declaration",
  target_id: "b1",
  on_behalf_of: "Example Mine",
  requested_by: "Q Person",
  requested_at: "2027-01-02T09:00:00Z",
  summary: "Declared for Example Mine",
  status: "pending",
  decided_by: null,
  decided_at: null,
  reason: null,
};

const batch: Batch = {
  id: "b1",
  reference: "T-BATCH-1",
  stage: "S07",
  stage_label: "Assay reported",
  on_hold: true,
  mineral_code: "SN",
  my_actions: ["release_hold"],
  names_hidden: false,
  stage_history: [],
  holds: [],
  assignments: [],
};

const hold: BatchHold = {
  id: "h1",
  reason: "manual",
  reason_label: "Raised by Q&C",
  detail: "Checking a figure",
  raised_by: "Q Person",
  raised_at: "2026-12-20T09:00:00Z",
  deadline: "2026-12-28T09:00:00Z",
  deadline_set: true,
  rule_version: "1",
  released: false,
  released_by: null,
  release_reason: null,
};

test("all nine kinds of request have a name and say what approving does", () => {
  expect(Object.keys(APPROVAL_TARGETS).sort()).toEqual([
    "batch_declaration",
    "certificate_revocation",
    "evidence_item",
    "fail_overrule",
    "hold_release_escalated",
    "ncr_severity_lowering",
    "partner_approval",
    "partner_removal",
    "setting_change",
  ]);
  // A kind this build doesn't know still reads as words.
  expect(approvalLabel("quality_decision")).toBe("quality decision");
});

test("a request as today's server sends it can be decided, and shows no empty parts", async () => {
  const text = await readScreen(<ApprovalRow request={request} />);
  expect(text).toContain("Batch entered on behalf of a supplier");
  expect(text).toContain("Approve");
  expect(text).toContain("Reject");
  expect(text).not.toContain("Withdraw");
  expect(text).not.toMatch(/undefined|null|NaN|\[object/);
});

test("what was asked for is shown in full", async () => {
  const row = {
    ...request,
    target_type: "setting_change",
    batch_id: null,
    details: { setting_key: "hold_deadline_days", new_value: 5, old_value: null },
  };
  expect(detailRows(row.details)).toEqual([
    { name: "Setting key", value: "hold_deadline_days" },
    { name: "New value", value: "5" },
    { name: "Old value", value: "Not given" },
  ]);
  const text = await readScreen(<ApprovalRow request={row} />);
  expect(text).toContain("New value 5");
  expect(text).not.toContain("Open batch");
});

test("the person who asked can withdraw, but can't decide", async () => {
  const text = await readScreen(
    <ApprovalRow request={{ ...request, can_decide: false, can_withdraw: true }} />,
  );
  expect(text).toContain("Withdraw");
  expect(text).not.toContain("Approve");
});

test("a decided request offers nothing, and says when the deputy decided", async () => {
  const text = await readScreen(
    <ApprovalRow
      request={{
        ...request,
        status: "approved",
        decided_by: "D Person",
        decided_at: "2027-01-02T10:00:00Z",
        decided_as_deputy: true,
      }}
    />,
  );
  expect(text).toContain("Decided by the deputy");
  expect(text).not.toContain("Reject");
});

test("only a waiting request for that very record counts as pending", () => {
  const release = { ...request, target_type: "hold_release_escalated", target_id: "h1" };
  expect(findPending([release], "hold_release_escalated", "h1")).toBe(release);
  expect(findPending([release], "hold_release_escalated", "h2")).toBeNull();
  expect(findPending([release], "fail_overrule", "h1")).toBeNull();
  expect(
    findPending([{ ...release, status: "rejected" }], "hold_release_escalated", "h1"),
  ).toBeNull();
});

test("a HOLD whose release waits for approval says so, and can't be released twice", async () => {
  const held = { ...batch, holds: [hold] };
  const release = {
    ...request,
    target_type: "hold_release_escalated",
    target_id: "h1",
    summary: "Release the HOLD",
  };
  const before = await readScreen(<BatchRecord batch={held} />, { roleCodes: ["QC"] });
  expect(before).toContain("Release");
  expect(before).not.toContain("Waiting for second approval");

  const waiting = await readScreen(<BatchRecord batch={held} />, {
    roleCodes: ["QC"],
    pending: [release],
  });
  expect(waiting).toContain("Waiting for second approval. Release the HOLD");
  expect(waiting).toContain("Nothing changes until it is approved");
  expect(waiting).not.toMatch(/Past its deadline Release/);
});

test("the two refusals every approval can meet read as plain words", () => {
  const refuse = (code: string) =>
    refusalLines(new ApiError("Refused.", { code, status: 403, details: {} }))[0];
  expect(refuse("same_person")).toContain("someone else must decide it");
  expect(refuse("deputy_not_active")).toContain("only while the approver is recorded as away");
});

// --- the FAIL dispute ---------------------------------------------------------------

const dispute: FailDispute = {
  window_closes_at: "2027-01-08T16:00:00Z",
  locked_at: null,
  raised: null,
  review: null,
  retest: null,
  committee: null,
};
const raised = { reason: "Wrong sample", by: "S Person", at: "2027-01-05T09:00:00Z" };
const review = {
  has_grounds: true,
  note: "Seal note",
  by: "Q Person",
  at: "2027-01-06T09:00:00Z",
};
const retest = {
  laboratory: "Second Lab",
  ordered_at: "2027-01-06T10:00:00Z",
  confirms_fail: null,
  reported_at: null,
};
const committee = {
  decide_by: "2027-01-12T16:00:00Z",
  outcome: null,
  note: "",
  recorded_by: null,
  recorded_at: null,
};

test("a dispute is read step by step", () => {
  const now = new Date("2027-01-07T09:00:00Z");
  const label = (part: Partial<FailDispute>, at = now) =>
    disputeState({ ...dispute, ...part }, at).label;
  expect(label({})).toBe("Open to dispute");
  expect(label({}, new Date("2027-01-09T09:00:00Z"))).toBe("Window closed");
  expect(label({ raised })).toBe("Disputed");
  expect(label({ raised, review })).toBe("Retest needed");
  expect(label({ raised, review: { ...review, has_grounds: false } })).toBe("No grounds");
  expect(label({ raised, review, retest })).toBe("Retest");
  expect(label({ raised, review, retest, committee })).toBe("With the Committee");
  expect(label({ raised, review, retest, committee: { ...committee, outcome: "uphold" } })).toBe(
    "Decided",
  );
  expect(label({ raised, locked_at: "2027-01-08T16:00:00Z" })).toBe("Locked");
});

test("a failed batch shows a dispute only when the server serves one", async () => {
  const failed: Batch = { ...batch, stage: "FAILED", stage_label: "Failed", my_actions: [] };
  expect(await readScreen(<BatchRecord batch={failed} />)).not.toContain("FAIL dispute");

  const open = await readScreen(
    <BatchRecord batch={{ ...failed, dispute, my_actions: ["dispute_fail"] }} />,
  );
  expect(open).toContain("FAIL dispute");
  expect(open).toContain("Dispute this FAIL");
  expect(open).not.toContain("Review the dispute");
});

test("an overrule that waits for approval holds back the next step", async () => {
  const text = await readScreen(
    <BatchRecord
      batch={{
        ...batch,
        stage: "FAILED",
        my_actions: ["record_committee_decision"],
        dispute: { ...dispute, raised, review, retest, committee },
      }}
    />,
    { roleCodes: ["QC"], pending: [{ ...request, target_type: "fail_overrule" }] },
  );
  expect(text).toContain("Waiting for second approval");
  expect(text).not.toContain("Record the Committee decision");
});

// --- severity ---------------------------------------------------------------------

const ncr: NonConformity = {
  id: "n1",
  ref: "T-NCR-1",
  title: "Example",
  raisedAt: "2027-01-02",
  raisedBy: "Q Person",
  against: "Example Mine",
  severity: "major",
  status: "open",
  detail: "",
  capa: [],
  isSimulation: false,
  myActions: [],
  severityChanges: [],
  rootCauses: [],
};

test("only lowering a severity counts as lowering", () => {
  expect(isLowering("critical", "major")).toBe(true);
  expect(isLowering("major", "critical")).toBe(false);
  expect(isLowering("major", "major")).toBe(false);
});

test("severity can be changed only when the server offers it and nothing waits", async () => {
  const read = (row: NonConformity, pending: SecondApproval[] = []) =>
    readScreen(<SeverityHistory ncr={row} />, { roleCodes: ["QC"], pending });
  const open = { ...ncr, myActions: ["change_severity"] };
  const lowering = { ...request, target_type: "ncr_severity_lowering", target_id: "n1" };
  expect(await read(ncr)).not.toContain("Change severity");
  expect(await read(open)).toContain("Change severity");
  expect(await read({ ...open, status: "closed" })).not.toContain("Change severity");
  const waiting = await read(open, [lowering]);
  expect(waiting).toContain("Waiting for second approval");
  expect(waiting).not.toContain("Change severity");
});

// --- root cause -------------------------------------------------------------------

test("the root cause form shows only to the company the server offers it to", async () => {
  const read = (row: NonConformity) => readScreen(<RootCauses ncr={row} />);
  expect(await read(ncr)).not.toContain("Root cause");
  expect(await read({ ...ncr, myActions: ["submit_root_cause"] })).toContain("Send the root cause");
  expect(await read({ ...ncr, status: "closed", myActions: ["submit_root_cause"] })).not.toContain(
    "Send the root cause",
  );
});

test("every root cause stays listed, and only one that waits can be reviewed", async () => {
  const sent = {
    id: "s1",
    root_cause: "Bag left open",
    corrective_action: "New bags",
    submitted_by: "S Person",
    submitted_at: null,
    accepted: false,
    review_reason: "Say who checks the bags",
    reviewed_by: "Q Person",
  };
  const second = { ...sent, id: "s2", root_cause: "No check", accepted: null, review_reason: "" };
  const text = await readScreen(
    <RootCauses ncr={{ ...ncr, myActions: ["review_root_cause"], rootCauses: [sent, second] }} />,
  );
  expect(text).toContain("Bag left open");
  expect(text).toContain("Q Person: Say who checks the bags");
  expect(text).toContain("No check");
  expect(text.match(/ Review /g)).toHaveLength(1);
  expect(text).not.toMatch(/undefined|null|\[object/);
});
