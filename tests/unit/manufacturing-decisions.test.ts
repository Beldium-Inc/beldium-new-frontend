import { afterAll, beforeEach, describe, expect, test } from "bun:test";

import {
  APPROVER,
  DECISION_OUTCOMES,
  HEAD,
  INTAKE,
  OUTCOMES,
  readinessFaults,
  decisionRefusal,
  seedDesk,
  type DeskDb,
} from "../../src/shared/sectors/manufacturing/domain";
import * as desk from "../../src/shared/sectors/manufacturing/store";
import {
  APPLICATION_STATUSES,
  INSTITUTION_DECISIONS,
  INSTITUTION_STAGES,
  eligible,
  requiredDocuments,
  type HubDb,
} from "../../src/verticals/manufacturing/hub/domain";
import * as hub from "../../src/verticals/manufacturing/hub/store";

// Back end list v1.2, items 93, 101, 105 and 114, as the practice screens apply them.

const REFUSALS = ["Restricted", "Deferred", "Declined"];
const APPROVALS = ["Approved", "Conditionally approved"];
const HEAD_ID = "P-001";
const APPROVER_ID = "P-003";

// The practice stores keep their records in the browser. This stands in for it.
const kept = new Map<string, string>();
const events = new EventTarget();
Object.assign(globalThis, {
  window: {
    localStorage: {
      getItem: (key: string) => kept.get(key) ?? null,
      setItem: (key: string, value: string) => void kept.set(key, value),
    },
    dispatchEvent: (event: Event) => events.dispatchEvent(event),
  },
});
afterAll(() => {
  Reflect.deleteProperty(globalThis, "window");
});
const readDesk = () => JSON.parse(kept.get("beldium-manufacturing-desk-practice-v1")!) as DeskDb;
const readHub = () => JSON.parse(kept.get("beldium-manufacturing-hub-practice-v1")!) as HubDb;
const readApplications = () =>
  JSON.parse(kept.get("beldium-manufacturing-hub-applications-practice-v1")!) as hub.Applications;

/** The Head verifies every assessment still under review, then the approver takes over. */
function passEveryCheck() {
  desk.setActingAs(HEAD_ID);
  for (const a of readDesk().assessments)
    if (a.status === "Under review")
      expect(desk.recordOutcome("assessments", a.id, "Verified", "Evidence checked").ok).toBe(true);
  desk.setActingAs(APPROVER_ID);
}

const decide = (outcome: string, reason = "Independent rationale", confirmed = true) =>
  desk.issueEligibilityDecision(outcome, reason, confirmed);

beforeEach(() => {
  desk.resetPractice();
  desk.setActingAs(APPROVER_ID);
});

describe("the eligibility decision", () => {
  test("offers five outcomes, and none of them through the ordinary application outcome", () => {
    expect([...DECISION_OUTCOMES]).toEqual([
      "Approved",
      "Conditionally approved",
      "Restricted",
      "Deferred",
      "Declined",
    ]);
    for (const outcome of DECISION_OUTCOMES) expect(OUTCOMES.applications).not.toContain(outcome);
  });

  test.each([...DECISION_OUTCOMES])("only the Senior Approver can give %s", (outcome) => {
    passEveryCheck();
    expect(decisionRefusal(readDesk(), HEAD, outcome)).toContain("Only the Senior");
    expect(decisionRefusal(readDesk(), INTAKE, outcome)).toContain("Only the Senior");
    expect(decisionRefusal(readDesk(), APPROVER, outcome)).toBeNull();
    desk.setActingAs(HEAD_ID);
    expect(decide(outcome).ok).toBe(false);
    expect(readDesk().decisions).toHaveLength(0);
  });

  test.each(APPROVALS)("%s waits while an assessment is under review", (outcome) => {
    expect(decide(outcome)).toEqual({
      ok: false,
      error: `${outcome} has to wait: some specialist assessments are still under review.`,
    });
  });

  test.each(APPROVALS)("%s waits while a main check or the facility is not verified", (outcome) => {
    passEveryCheck();
    const regulatory = readDesk();
    regulatory.assessments.find((a) => a.name === "Regulatory compliance")!.status = "Restricted";
    expect(decisionRefusal(regulatory, APPROVER, outcome)).toContain("must all be verified");
    const facility = readDesk();
    facility.facilities[0]!.status = "Restricted";
    expect(decisionRefusal(facility, APPROVER, outcome)).toContain("must all be verified");
  });

  test.each([
    ["Approved", "North facility · lines A1 and A2"],
    ["Conditionally approved", "FAC-001 / A1, A2 only"],
  ])("%s goes through once every check passes", (outcome, scope) => {
    passEveryCheck();
    expect(decide(outcome).ok).toBe(true);
    const db = readDesk();
    expect(db.decisions[0]).toMatchObject({ status: outcome, scope, version: 1 });
    expect(db.decisions[0]!.detail).toContain("Capacity limit 10,000 MT/month");
    expect(db.applications[0]!.status).toBe(outcome);
  });

  test.each(REFUSALS)("%s goes through while checks are unfinished", (outcome) => {
    expect(decide(outcome).ok).toBe(true);
    const db = readDesk();
    expect(db.decisions[0]).toMatchObject({ status: outcome, scope: "No new activation" });
    expect(db.decisions[0]!.detail).toContain("Capacity limit 0 MT/month");
    expect(db.applications[0]!.status).toBe(outcome);
    expect(db.audit[0]!.detail).toContain(`Assessment in progress → ${outcome}`);
  });

  test.each(REFUSALS)("%s still needs a rationale and confirmed authority", (outcome) => {
    expect(decide(outcome, "  ").ok).toBe(false);
    expect(decide(outcome, "Independent rationale", false).ok).toBe(false);
    expect(readDesk().decisions).toHaveLength(0);
  });

  test("an unknown outcome is refused", () => {
    expect(decide("Verified")).toEqual({ ok: false, error: "Choose an outcome." });
  });

  test("a later refusal ends an earlier approval, and both records stay", () => {
    const noRecord = "No active manufacturing eligibility record";
    const tx = {
      facility: "FAC-001",
      material: "Verified lithium concentrate",
      quantity: 100,
      authority: "Verified commercial representative",
      quality: true,
      finance: true,
      insurance: true,
    };
    expect(readinessFaults(seedDesk(), tx)).toContain(noRecord);
    passEveryCheck();
    decide("Approved");
    expect(readinessFaults(readDesk(), tx)).toEqual([]);
    decide("Declined");
    expect(readinessFaults(readDesk(), tx)).toContain(noRecord);
    expect(readDesk().decisions.map((d) => d.status)).toEqual(["Declined", "Approved"]);
  });

  test("a declined institution can apply again, an approved one cannot", () => {
    const again = () => {
      desk.setActingAs(HEAD_ID);
      return desk.receiveApplication({
        name: "Aster Lithium Chemicals Ltd",
        location: "North Industrial Zone, Nigeria",
        type: "Lithium chemical manufacturing",
      }).ok;
    };
    passEveryCheck();
    decide("Approved");
    expect(again()).toBe(false);
    desk.setActingAs(APPROVER_ID);
    decide("Declined");
    expect(again()).toBe(true);
  });
});

describe("the hub after a decision", () => {
  /** Takes the institution's application through all 18 stages and submits it. */
  function submit(model: string) {
    hub.resetHub();
    hub.withdrawApplication("institution");
    hub.startApplication("institution", "new");
    INSTITUTION_STAGES.slice(0, -1).forEach((stage, i) => {
      hub.goToStage("institution", i);
      if (stage.kind === "documents")
        for (const category of requiredDocuments("institution", ""))
          hub.addDocument("institution", {
            category,
            name: "REF-1",
            issuer: "Practice authority",
            issued: "2026-01-01",
            expiry: "2030-01-01",
          });
      const values = Object.fromEntries(
        stage.fields.map((f) => [
          f.key,
          f.key === "model"
            ? model
            : (f.options?.[0] ??
              (f.kind === "number" ? "1" : f.kind === "date" ? "2030-01-01" : "Practice")),
        ]),
      );
      expect(hub.saveStage("institution", values)).toMatchObject({ ok: true });
    });
    expect(hub.submitApplication("institution", true)).toMatchObject({ ok: true });
  }

  test.each([
    ["Approved", "Approved", "Verified", true],
    ["Conditionally approved", "Conditionally approved", "Conditionally approved", false],
    ["Restricted", "Suspended", "Restricted", false],
    ["Deferred", "Deferred", "Restricted", false],
    ["Declined", "Declined", "Restricted", false],
  ])("%s sets the application to %s and eligibility to %s", (decision, status, record, open) => {
    submit("Dual participation");
    expect(hub.practiceDecision("institution", decision).ok).toBe(true);
    expect(readApplications().institution!.status).toBe(status);
    expect(readHub().decisions.eligibility).toBe(record as HubDb["decisions"]["eligibility"]);
    expect(eligible(readHub())).toBe(open);
  });

  test("every desk outcome has a row, and every result is a known status", () => {
    for (const outcome of DECISION_OUTCOMES) expect(INSTITUTION_DECISIONS[outcome]).toBeDefined();
    for (const { application } of Object.values(INSTITUTION_DECISIONS))
      expect(APPLICATION_STATUSES).toContain(application);
  });

  test("only Approved confirms the participation model", () => {
    submit("Institutional mineral buyer");
    const before = readHub().profile.model;
    expect(before).not.toBe("Institutional mineral buyer");
    hub.practiceDecision("institution", "Declined");
    expect(readHub().profile.model).toBe(before);
    hub.practiceDecision("institution", "Approved");
    expect(readHub().profile.model).toBe("Institutional mineral buyer");
  });

  test("a decision that is not on the list is refused", () => {
    submit("Dual participation");
    expect(hub.practiceDecision("institution", "Verified").ok).toBe(false);
  });
});
