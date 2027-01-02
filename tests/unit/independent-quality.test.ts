import { expect, test } from "bun:test";

import {
  INDEPENDENT_STEPS,
  emptyIndependentForm,
  firstIncompleteStep,
  independentPayload,
  stepForErrors,
  validateIndependentStep,
  type IndependentForm,
} from "../../src/lib/onboarding/independent-quality";

const TODAY = "2027-01-02";
const ATTACHED = new Set(["government_id"]);

/** A made up person with every compulsory answer given and no equipment. */
function complete(): IndependentForm {
  const form = emptyIndependentForm("Ada Example", "+2348030000000");
  return {
    ...form,
    requested_roles: ["sampler"],
    minerals: ["Lithium"],
    personal: {
      ...form.personal,
      date_of_birth: "1990-05-01",
      residential_address: "1 Example Street",
      state: "Edo",
      id_type: "nin",
      id_number: " 12345678901 ",
    },
    experience: { years_experience: "4", previous_employer: "", summary: "Field sampling." },
    states_covered: ["Edo"],
    records_gps_position: true,
    takes_timestamped_photos: true,
    has_equipment: false,
    independence: {
      owns_interest: false,
      trades_minerals: false,
      works_for_party: false,
      other_relationship: false,
    },
    declaration: {
      information_true: true,
      consent_to_verification: true,
      understands_verification: true,
      signature: "Ada Example",
    },
  };
}

test("one person can finish with no Tax ID, qualification or equipment", () => {
  expect(firstIncompleteStep(complete(), ATTACHED, TODAY)).toBeNull();
});

test("an untouched form stops at the first step", () => {
  expect(firstIncompleteStep(emptyIndependentForm("", ""), new Set(), TODAY)).toBe(0);
});

test("a NIN needs 11 digits and a passport does not", () => {
  const form = complete();
  form.personal.id_number = "A1234567";
  expect(validateIndependentStep(1, form, ATTACHED, TODAY)["id_number"]).toBeDefined();
  form.personal.id_type = "international_passport";
  expect(validateIndependentStep(1, form, ATTACHED, TODAY)).toEqual({});
});

test("a date of birth in the future is refused", () => {
  const form = complete();
  form.personal.date_of_birth = TODAY;
  expect(validateIndependentStep(1, form, ATTACHED, TODAY)["date_of_birth"]).toBeDefined();
});

test("equipment is asked for only from someone who has some", () => {
  const form = complete();
  form.has_equipment = true;
  expect(validateIndependentStep(4, form, ATTACHED, TODAY)["equipment"]).toBeDefined();
  form.equipment = [{ name: "Auger", serial_number: "", calibration_date: "" }];
  expect(validateIndependentStep(4, form, ATTACHED, TODAY)).toEqual({});
  expect(independentPayload(form).field_work.equipment).toHaveLength(1);
  form.has_equipment = false;
  expect(independentPayload(form).field_work.equipment).toEqual([]);
});

test("the government ID document is compulsory", () => {
  expect(firstIncompleteStep(complete(), new Set(), TODAY)).toBe(5);
});

test("a yes to an independence question needs an explanation", () => {
  const form = complete();
  form.independence.trades_minerals = true;
  expect(validateIndependentStep(6, form, ATTACHED, TODAY)["disclosure"]).toBeDefined();
  form.disclosure = "I sell barite. I will not sample for those buyers.";
  expect(validateIndependentStep(6, form, ATTACHED, TODAY)).toEqual({});
  expect(independentPayload(form).independence.trades_minerals).toBe(true);
});

test("the signature has to match the legal name", () => {
  const form = complete();
  form.declaration.signature = "Ada";
  expect(validateIndependentStep(6, form, ATTACHED, TODAY)["signature"]).toBeDefined();
});

test("the payload is trimmed, leaves blank rows out and names no organisation", () => {
  const payload = independentPayload(complete());
  expect(payload.role).toBe("independent");
  expect(payload.personal.id_number).toBe("12345678901");
  expect(payload.qualifications).toEqual([]);
  expect(payload.certifications).toEqual([]);
  expect("organisation" in payload).toBe(false);
});

test("a refused field opens the step it is on", () => {
  expect(stepForErrors({ "personal.id_number": "Invalid." })).toBe(1);
  expect(stepForErrors({ "field_work.equipment.0.name": "Required." })).toBe(4);
  expect(stepForErrors({ government_id: "Required.", "declaration.signature": "No." })).toBe(5);
  expect(stepForErrors({ detail: "Something else" })).toBeNull();
  expect(INDEPENDENT_STEPS).toHaveLength(8);
});
