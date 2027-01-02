import { expect, test } from "bun:test";

import {
  borderlineByHand,
  holdState,
  hoursBetween,
  ruleText,
  sealProblems,
  signOffSealReadings,
} from "../../src/shared/sectors/quality/batch-rules";
import { QUALITY_ROLE_NAMES, qualityRoleName } from "../../src/shared/sectors/quality/role-names";
import {
  isSimulation,
  isSimulationCertificate,
  realOnly,
} from "../../src/shared/sectors/quality/simulation";

test("only the server's mark makes a record a simulation", () => {
  expect(isSimulation({ is_simulation: true })).toBe(true);
  expect(isSimulation({ is_simulation: false })).toBe(false);
  // Today's API sends no mark, so every record is real.
  expect(isSimulation({})).toBe(false);
  expect(isSimulation(undefined)).toBe(false);
});

test("any one sign is enough to treat a certificate as a simulation", () => {
  const real = { reference: "BD-CERT-2027-000001", verification: "valid" };
  expect(isSimulationCertificate(real)).toBe(false);
  expect(isSimulationCertificate({ ...real, is_simulation: true })).toBe(true);
  expect(isSimulationCertificate({ ...real, reference: "SIM-2027-000001" })).toBe(true);
  expect(isSimulationCertificate({ ...real, verification: "simulation_not_valid" })).toBe(true);
  expect(isSimulationCertificate({ ...real, verification: "Simulation, not valid" })).toBe(true);
});

test("counts leave simulation records out", () => {
  const rows = [{ isSimulation: false }, { isSimulation: true }, { isSimulation: false }];
  expect(realOnly(rows)).toHaveLength(2);
});

test("by hand, PASS needs the result and its uncertainty wholly inside the limit", () => {
  const atLeast = { min: "5.5", max: "" };
  expect(borderlineByHand(atLeast, "5.45", "0.15")).toBe("BORDERLINE");
  expect(borderlineByHand(atLeast, "5.60", "0.15")).toBe("BORDERLINE");
  expect(borderlineByHand(atLeast, "5.66", "0.15")).toBe("PASS");
  expect(borderlineByHand(atLeast, "5.30", "0.15")).toBe("FAIL");
  const atMost = { max: "0.8" };
  expect(borderlineByHand(atMost, "0.5", "0.1")).toBe("PASS");
  expect(borderlineByHand(atMost, "0.75", "0.1")).toBe("BORDERLINE");
  expect(borderlineByHand(atMost, "1.0", "0.1")).toBe("FAIL");
  const between = { min: "1", max: "2" };
  expect(borderlineByHand(between, "1.5", "0.2")).toBe("PASS");
  expect(borderlineByHand(between, "1.5", "0.6")).toBe("BORDERLINE");
});

test("an uncertainty that just reaches the limit is BORDERLINE, compared without rounding", () => {
  // 0.1 + 0.2 is not 0.3 in floating point; the limit must still be met exactly.
  expect(borderlineByHand({ max: "0.3" }, "0.1", "0.2")).toBe("BORDERLINE");
  expect(borderlineByHand({ min: "5.5" }, "5.65", "0.15")).toBe("BORDERLINE");
  expect(borderlineByHand({ min: "5.5" }, "5.5", "0")).toBe("PASS");
});

test("the rule by hand says nothing when a number or the limit is missing", () => {
  expect(borderlineByHand({ min: "5.5" }, "", "0.1")).toBeNull();
  expect(borderlineByHand({ min: "5.5" }, "6", "")).toBeNull();
  expect(borderlineByHand({ min: "5.5" }, "6", "-0.1")).toBeNull();
  expect(borderlineByHand({ min: "high" }, "6", "0.1")).toBeNull();
  expect(borderlineByHand({ min: "", max: "" }, "6", "0.1")).toBeNull();
});

test("the rule kept on a decision reads as text", () => {
  expect(ruleText("Applied by hand")).toBe("Applied by hand");
  expect(ruleText({ text: "x" })).toBe('{"text":"x"}');
  expect(ruleText(null)).toBe("");
});

test("a HOLD with no deadline is never shown as late", () => {
  const now = new Date("2027-01-08T12:00:00");
  const hold = { released: false, deadline: null };
  expect(holdState(hold, now)).toBe("no_deadline");
  expect(holdState({ ...hold, deadline: "2027-01-08T16:00:00" }, now)).toBe("due_today");
  expect(holdState({ ...hold, deadline: "2027-01-12T16:00:00" }, now)).toBe("open");
  expect(holdState({ ...hold, deadline: "2027-01-08T11:00:00" }, now)).toBe("past_deadline");
  expect(holdState({ released: true, deadline: "2027-01-01T00:00:00" }, now)).toBe("released");
});

const transfer = {
  id: "t1",
  sequence: 1,
  from: "A",
  to: "B",
  given_by: "a",
  seal_number: "S-1",
  seal_intact: true,
  confirmed: true,
  received_by: "b",
  received_seal_number: "S-1",
  received_seal_intact: true,
};
const receipt = {
  received_by: "c",
  seal_number: "S-1",
  seal_intact: true,
  condition_note: "",
  received_at: null,
};
const sampling = {
  id: "s",
  sample_reference: "x",
  seal_number: "S-1",
  sample_mass_kg: "1",
  rule_version: "1",
};

test("sign off compares the sampling record, every custody entry and the receipt", () => {
  const readings = signOffSealReadings({
    sampling_record: sampling,
    custody: { seal_number: "S-1", holder: "B", transfers: [transfer], lab_receipt: receipt },
  });
  // The assay report is not one of them.
  expect(readings.map((r) => r.where)).toEqual([
    "Sampling record",
    "Custody record",
    "Handover 1, given",
    "Handover 1, received",
    "Laboratory receipt",
  ]);
  expect(sealProblems(readings)).toEqual([]);
});

test("one custody entry with another seal, or none, is named", () => {
  const readings = signOffSealReadings({
    sampling_record: sampling,
    custody: {
      seal_number: "S-1",
      holder: "B",
      transfers: [{ ...transfer, received_seal_number: "S-2" }],
      lab_receipt: null,
    },
  });
  expect(sealProblems(readings).map((r) => r.where)).toEqual([
    "Handover 1, received",
    "Laboratory receipt",
  ]);
});

test("hours from sealing to receipt", () => {
  expect(hoursBetween("2027-01-01T00:00:00Z", "2027-01-03T01:30:00Z")).toBe(49.5);
  expect(hoursBetween(undefined, "2027-01-03T01:00:00Z")).toBeNull();
});

test("the six renamed roles carry their new names", () => {
  expect(Object.keys(QUALITY_ROLE_NAMES)).toHaveLength(12);
  expect(["SUP", "SMP", "INS", "LAB", "LOG", "BYR"].map(qualityRoleName)).toEqual([
    "Supplier/Miner",
    "Field Sampler",
    "Third-Party Inspector",
    "Testing Laboratory",
    "Logistics Provider",
    "International Buyer",
  ]);
  expect(qualityRoleName("OTHER")).toBe("OTHER");
});
