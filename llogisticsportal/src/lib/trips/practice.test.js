// Run with: bun test src/lib (from llogisticsportal).
import { expect, test } from "bun:test";

import { canWeigh, checksServed, statusMoves, weighingProblem, weightDifference } from "./checks";
import { applyPractice, newPracticeState, practiceMovement } from "./practice";

const steps = (state, ...list) =>
  list.reduce((s, [role, action]) => applyPractice(s, role, action), state);
const assign = ["haulier", { type: "assign", vehicle: "truck-a", driver: "driver-a", reason: "" }];
const weigh = (point, over = {}, role = "haulier") => [
  role,
  {
    type: "weigh",
    evidenceName: "",
    weighing: {
      point,
      gross_tonnes: "45",
      tare_tonnes: "15",
      weighbridge_reference: "WB-1",
      seal_number: "BLD-0042",
      seal_intact: true,
      ...over,
    },
  },
];
const move = (status) => ["haulier", { type: "status", status }];
const arrived = () =>
  steps(newPracticeState(), assign, weigh("loading"), move("in_transit"), move("arrived"));
const release = (s, role, reason = "Checked") =>
  applyPractice(s, role, { type: "release", holdId: s.holds.find((h) => h.is_open).id, reason });
const handover = ["haulier", { type: "handover", received: "30", receipt: "WB-2" }];
const receipt = (over = {}, proofName = "note.pdf") => [
  "receiver",
  {
    type: "receipt",
    proofName,
    receipt: { received_quantity: "30", received_by_name: "Clerk", condition: "good", ...over },
  },
];
const fails = (state, [role, action]) => {
  try {
    applyPractice(state, role, action);
  } catch (e) {
    return e.message;
  }
  return "";
};

test("a clean trip runs to a completed receipt with no hold", () => {
  const s = steps(arrived(), weigh("arrival", {}, "receiver"), handover, receipt());
  expect(s.delivery.status).toBe("completed");
  expect(s.holds).toEqual([]);
});

test("a truck can't leave without a truck, a driver and a loading check", () => {
  expect(fails(newPracticeState(), weigh("loading"))).toContain("Assign a truck");
  const s = steps(newPracticeState(), assign);
  expect(fails(s, move("in_transit"))).toContain("seal and weights at loading");
});

test("expired papers and a load over the limit are refused at assignment", () => {
  const pick = (vehicle, driver) => ["haulier", { type: "assign", vehicle, driver, reason: "" }];
  expect(fails(newPracticeState(), pick("truck-d", "driver-a"))).toContain("insurance has expired");
  expect(fails(newPracticeState(), pick("truck-a", "driver-c"))).toContain("licence has expired");
  expect(fails(newPracticeState(), pick("truck-c", "driver-a"))).toContain("legal limit is 25 t");
});

test("a load over the limit at the weighbridge goes on HOLD and can't leave", () => {
  const s = steps(newPracticeState(), assign, weigh("loading", { gross_tonnes: "48" }));
  expect(s.holds[0].reason).toBe("overweight");
  expect(fails(s, move("in_transit"))).toContain("on HOLD");
});

test("a different seal, a broken seal and a weight outside the limit each raise a hold", () => {
  const s = steps(
    arrived(),
    weigh("arrival", { seal_number: "BLD-0043", seal_intact: false, gross_tonnes: "43" }),
  );
  expect(s.holds.map((h) => h.reason).sort()).toEqual([
    "seal_broken",
    "seal_mismatch",
    "weight_mismatch",
  ]);
  // Releasing one keeps the trip stopped.
  const one = release(s, "officer");
  expect(practiceMovement(one, "haulier").on_hold).toBe(true);
  expect(fails(one, handover)).toContain("on HOLD");
});

test("the same seal in another case, and a weight inside the limit, pass", () => {
  const s = steps(arrived(), weigh("arrival", { seal_number: "bld-00 42", gross_tonnes: "44.8" }));
  expect(s.holds).toEqual([]);
});

test("a correction keeps the first reading and never releases a hold", () => {
  const s = steps(arrived(), weigh("arrival", { seal_number: "BLD-0043" }));
  expect(fails(s, weigh("arrival"))).toContain("reason for the correction");
  const fixed = steps(s, weigh("arrival", { reason: "Misread" }));
  expect(fixed.weighings.filter((w) => w.point === "arrival").length).toBe(2);
  expect(practiceMovement(fixed, "haulier").on_hold).toBe(true);
});

test("only a compliance officer releases, with a reason, and not their own hold", () => {
  const s = steps(newPracticeState(), assign, [
    "officer",
    { type: "hold", reason: "manual", detail: "Paper unclear" },
  ]);
  for (const role of ["haulier", "receiver"])
    expect(() => release(s, role)).toThrow("outside the haulage company");
  expect(() => release(s, "officer")).toThrow("someone else has to release it");
  expect(() => release(s, "officer2", " ")).toThrow("Write the reason");
  expect(practiceMovement(release(s, "officer2"), "haulier").on_hold).toBe(false);
});

test("a swap needs a reason, keeps the old names and needs a new loading check", () => {
  const swap = (reason) => [
    "haulier",
    { type: "assign", vehicle: "truck-b", driver: "driver-a", reason },
  ];
  const s = steps(newPracticeState(), assign, weigh("loading"));
  expect(fails(s, swap(""))).toContain("reason");
  const swapped = steps(s, swap("Breakdown"));
  expect(swapped.assignments[0].previous_vehicle_registration).toBe("PRC-101-XA");
  expect(practiceMovement(swapped, "haulier").loading).toBe(null);
  const road = steps(s, move("in_transit"));
  expect(fails(road, swap("Breakdown"))).toContain("while the trip is on HOLD");
  const held = steps(road, ["receiver", { type: "hold", reason: "manual", detail: "Stopped" }]);
  const onRoad = steps(held, swap("Breakdown"));
  expect(canWeigh(practiceMovement(onRoad, "haulier"), "loading")).toBe(true);
});

test("the haulier can't confirm receipt, and it happens once with a proof file", () => {
  const s = steps(arrived(), weigh("arrival"));
  expect(fails(s, receipt())).toContain("handover first");
  const handed = steps(s, handover);
  expect(fails(handed, ["haulier", receipt()[1]])).toContain("Only the receiver");
  expect(fails(handed, receipt({}, ""))).toContain("signed delivery note");
  expect(fails(steps(handed, receipt()), receipt())).toContain("already confirmed");
});

test("a short or damaged delivery holds until compliance clears it", () => {
  const handed = steps(arrived(), weigh("arrival"), handover);
  for (const over of [{ received_quantity: "28" }, { condition: "damaged", note: "Wet load" }]) {
    const s = steps(handed, receipt(over));
    expect(s.delivery.status).toBe("variance_flagged");
    expect(s.holds[0].reason).toBe("short_delivery");
    expect(release(s, "officer").delivery.status).toBe("completed");
  }
});

test("a live trip without the check fields keeps today's statuses", () => {
  const { movement } = newPracticeState();
  expect(checksServed(movement)).toBe(false);
  expect(statusMoves(movement)).toEqual({ offer: ["assigned", "cancelled"], stopped: [] });
  expect(canWeigh(movement, "loading")).toBe(false);
});

test("typed readings are checked before they are sent", () => {
  const ok = { gross: "45", tare: "15", ticket: "WB-1", seal: "BLD-1", sealIntact: "yes" };
  expect(weighingProblem(ok)).toBe("");
  expect(weighingProblem({ ...ok, sealIntact: "" })).toContain("intact");
  expect(weighingProblem({ ...ok, tare: "45" })).toContain("above the tare");
});

test("with no limit set, any weight difference is outside it", () => {
  expect(weightDifference({ net_tonnes: "30.000" }, "29.999", null).outside).toBe(true);
  expect(weightDifference({ net_tonnes: "30.000" }, "29.7", "1").outside).toBe(false);
});
