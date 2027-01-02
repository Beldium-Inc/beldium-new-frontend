import { expect, test } from "bun:test";

import { ApiError } from "../../src/lib/api/errors";
import type { Batch } from "../../src/lib/api/quality-batches";
import { readScreen } from "../support/quality-screen";

const { BatchRecord } = await import("../../src/shared/sectors/quality/batch-record");
const { refusalLines } = await import("../../src/shared/sectors/quality/step-dialog");

const read = (batch: Batch) => readScreen(<BatchRecord batch={batch} />);

/** Shaped like the answer the API gives today: no simulation mark anywhere. */
const certified: Batch = {
  id: "b1",
  reference: "T-BATCH-2027-0001",
  stage: "S10",
  stage_label: "Certificate issued",
  on_hold: false,
  mineral_code: "SN",
  my_actions: [],
  names_hidden: false,
  declaration: {
    supplier_organisation_id: "o1",
    supplier_name: "Example Mine",
    mine_site: "Example pit",
    declared_quantity_kg: "1000.000",
    declared_grade: "",
    buyer_spec_id: "s1",
    buyer_name: "Example Buyer",
    declared_by: "A Person",
    on_behalf: false,
    declaration_approved: true,
    declared_at: "2027-01-02T09:00:00Z",
  },
  stage_history: [
    { from: "", to: "S01", by: "A Person", at: null, reason: "Declared", rule_version: "1" },
  ],
  holds: [],
  assignments: [],
  sampling_record: {
    id: "r1",
    sample_reference: "T-SAMPLE-1",
    seal_number: "GS-1",
    sample_mass_kg: "2.500",
    rule_version: "1",
  },
  custody: { seal_number: "GS-1", holder: "Example Lab", transfers: [], lab_receipt: null },
  decisions: [
    {
      id: "d1",
      outcome: "PASS",
      parameters: [
        {
          analyte: "Sn",
          value: "65",
          uncertainty: "0.5",
          unit: "%",
          limit: { min: "60", max: "" },
          within_limits: true,
          outcome: "PASS",
          borderline_rule: "Rule text for Sn",
        },
      ],
      note: "",
      decided_by: "Q Person",
      decided_at: "2027-01-02T10:00:00Z",
      superseded: false,
      rule_version: "1",
    },
  ],
  certificate: {
    id: "c1",
    reference: "T-CERT-1",
    valid_until: "2027-04-02T09:00:00Z",
    seal_number: "GS-1",
    verification_hash: "hash",
    rule_version: "1",
    status: "active",
  },
};

test("a real batch shows no simulation mark", async () => {
  const text = await read(certified);
  expect(text).toContain("T-BATCH-2027-0001");
  expect(text).toContain("Rule used: Rule text for Sn");
  expect(text.toLowerCase()).not.toContain("simulation");
  expect(text).not.toContain("Not a valid certificate");
  expect(text).not.toMatch(/undefined|NaN|\[object/);
});

test("a simulation batch is marked on the batch, its decision and its certificate", async () => {
  const text = await read({ ...certified, is_simulation: true });
  // The banner, the header, the decision, the certificate and every other record.
  expect(text.match(/SIMULATION/g)!.length).toBeGreaterThanOrEqual(5);
  expect(text).toContain("Simulation certificate");
  expect(text).toContain("Not a valid certificate.");
  expect(text).toContain("Never valid");
});

test("a field the server leaves out is not shown", async () => {
  const { buyer_name: _hidden, ...declaration } = certified.declaration!;
  const text = await read({ ...certified, declaration });
  expect(text).not.toContain("Buyer");
  expect(text).toContain("Example Mine");
});

test("only the steps the server allows are offered", async () => {
  expect(await read(certified)).not.toContain("Put on HOLD");
  const text = await read({ ...certified, stage: "S07", my_actions: ["record_decision"] });
  expect(text).toContain("Record the decision");
  expect(text).not.toContain("Issue the certificate");
});

test("a refusal says what is missing", () => {
  const refuse = (code: string, details: Record<string, unknown>) =>
    refusalLines(new ApiError("Refused.", { code, status: 409, details }));
  expect(refuse("rule_not_set", { setting_key: "mineral_codes" })).toEqual([
    "Refused.",
    "Missing setting: mineral codes",
  ]);
  expect(refuse("certificate_blocked", { reasons: ["On HOLD."] })).toEqual([
    "Refused.",
    "On HOLD.",
  ]);
  expect(refuse("evidence_incomplete", { "Item 1": "Not uploaded." })).toEqual([
    "Refused.",
    "Item 1: Not uploaded.",
  ]);
});
