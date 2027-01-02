import { expect, test } from "bun:test";

import {
  INDEPENDENT_DECLARATION,
  INDEPENDENT_STEPS,
  emptyIndependentForm,
  filesToSend,
  firstIncompleteStep,
  independentDocuments,
  independentPayload,
  stepForErrors,
  validateIndependentStep,
  type IndependentForm,
} from "../../src/lib/onboarding/independent-quality";
import { inputForPath } from "../../src/lib/onboarding/individual";

const TODAY = "2027-01-02";

/** A made up sampler with every compulsory answer given and no equipment. */
function complete(): IndependentForm {
  const form = emptyIndependentForm("Ada Example", "+2348030000000");
  return {
    ...form,
    requested_roles: ["sampler"],
    minerals: ["Lithium"],
    personal: {
      ...form.personal,
      date_of_birth: "1990-05-01",
      residential_address: " 1 Example Street ",
      state: "Edo",
      id_type: "nin",
    },
    qualifications: [{ qualification: "ND Geology", institution: "", year: "" }],
    certifications: [{ name: "Field sampling course", certificate_number: "", expiry: "" }],
    experience: { years_experience: "0", previous_employer: "", summary: "Field sampling." },
    references: [
      { name: "Ben Example", position: "Site manager", contact: "ben@example.com" },
      { name: "Chi Example", position: "Geologist", contact: "+2348030000001" },
    ],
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
      independent_and_impartial: true,
      keeps_confidential: true,
      consent_to_verification: true,
      understands_verification: true,
      signature: "Ada Example",
    },
  };
}

const required = (form: IndependentForm) =>
  independentDocuments(form)
    .filter((item) => item.required)
    .map((item) => item.type);
const attachedFor = (form: IndependentForm) => new Set(required(form));

test("a sampler can finish with no ID number, equipment or minimum years", () => {
  const form = complete();
  expect(firstIncompleteStep(form, attachedFor(form), TODAY)).toBeNull();
});

test("an untouched form stops at the first step", () => {
  expect(INDEPENDENT_STEPS).toHaveLength(8);
  expect(firstIncompleteStep(emptyIndependentForm("", ""), new Set(), TODAY)).toBe(0);
});

test("a date of birth in the future is refused", () => {
  const form = complete();
  form.personal.date_of_birth = TODAY;
  expect(validateIndependentStep(0, form, new Set(), TODAY)["date_of_birth"]).toBeDefined();
});

test("every applicant attaches the same six documents", () => {
  expect(required(complete())).toEqual([
    "government_id",
    "live_selfie",
    "proof_of_address",
    "cv",
    "professional_qualifications",
    "training_certificates",
  ]);
});

test("an inspector adds a credential and an equipment owner adds calibration", () => {
  const form = complete();
  form.requested_roles = ["sampler", "inspector"];
  expect(required(form)).toContain("inspection_credentials");
  expect(required(form)).not.toContain("equipment_calibration_certificates");
  form.has_equipment = true;
  expect(required(form)).toContain("equipment_calibration_certificates");
});

test("a missing document is named on the documents step", () => {
  const form = complete();
  const attached = attachedFor(form);
  attached.delete("live_selfie");
  expect(firstIncompleteStep(form, attached, TODAY)).toBe(6);
  expect(Object.keys(validateIndependentStep(6, form, attached, TODAY))).toEqual(["live_selfie"]);
});

test("a file for an answer that changed is not sent", () => {
  const form = complete();
  const file = new File(["x"], "x.pdf");
  const files = { cv: file, inspection_credentials: file, other_supporting_documents: file };
  expect(Object.keys(filesToSend(form, files))).toEqual(["cv", "other_supporting_documents"]);
});

test("two different references are needed, each with a contact", () => {
  const form = complete();
  const error = () => validateIndependentStep(3, form, new Set(), TODAY)["references"];
  form.references = [form.references[0]!, { name: "", position: "", contact: "" }];
  expect(error()).toBeDefined();
  form.references = [
    form.references[0]!,
    { name: "Chi Example", position: "Chemist", contact: "" },
  ];
  expect(error()).toBeDefined();
  form.references = [form.references[0]!, { ...form.references[0]!, name: "ben example" }];
  expect(error()).toBeDefined();
});

test("a qualification and a credential are needed", () => {
  const form = complete();
  form.qualifications = [{ qualification: "", institution: "", year: "" }];
  form.certifications = [{ name: "", certificate_number: "12", expiry: "" }];
  expect(validateIndependentStep(3, form, new Set(), TODAY)["qualifications"]).toBeDefined();
  expect(validateIndependentStep(4, form, new Set(), TODAY)["certifications"]).toBeDefined();
});

test("equipment is asked for only from someone who has some", () => {
  const form = complete();
  form.has_equipment = true;
  expect(validateIndependentStep(5, form, new Set(), TODAY)["equipment"]).toBeDefined();
  form.equipment = [{ name: "Auger", serial_number: "", calibration_date: "" }];
  expect(validateIndependentStep(5, form, new Set(), TODAY)).toEqual({});
  expect(independentPayload(form).field_work.equipment).toHaveLength(1);
  form.has_equipment = false;
  expect(independentPayload(form).field_work.equipment).toEqual([]);
});

test("a yes to an independence question needs an explanation", () => {
  const form = complete();
  form.independence.trades_minerals = true;
  expect(validateIndependentStep(6, form, attachedFor(form), TODAY)["disclosure"]).toBeDefined();
  form.disclosure = "I sell barite. I will not sample for those buyers.";
  expect(validateIndependentStep(6, form, attachedFor(form), TODAY)).toEqual({});
  expect(independentPayload(form).independence.trades_minerals).toBe(true);
});

test("every confirmation is needed, and the signature has to match the legal name", () => {
  const form = complete();
  for (const item of INDEPENDENT_DECLARATION) {
    const declaration = { ...form.declaration, [item.key]: false };
    const errors = validateIndependentStep(6, { ...form, declaration }, attachedFor(form), TODAY);
    expect(errors["declaration"]).toBeDefined();
  }
  form.declaration.signature = "Ada";
  expect(validateIndependentStep(6, form, attachedFor(form), TODAY)["signature"]).toBeDefined();
});

test("the payload is trimmed and holds no ID number, Tax ID or organisation", () => {
  const payload = independentPayload(complete());
  expect(payload.role).toBe("independent");
  expect(payload.personal.residential_address).toBe("1 Example Street");
  expect(payload.personal).not.toHaveProperty("id_number");
  expect(payload.personal).not.toHaveProperty("tax_identifier");
  expect(payload).not.toHaveProperty("organisation");
  expect(payload.references).toHaveLength(2);
});

test("a refused field opens the step and the input it is on", () => {
  expect(stepForErrors({ "personal.phone": "Invalid." })).toBe(0);
  expect(stepForErrors({ "personal.residential_address": "Required." })).toBe(2);
  expect(stepForErrors({ "field_work.states_covered": "Required." })).toBe(1);
  expect(stepForErrors({ "field_work.equipment.0.name": "Required." })).toBe(5);
  expect(stepForErrors({ live_selfie: "Required.", "certifications.0.name": "No." })).toBe(4);
  expect(stepForErrors({ detail: "Something else" })).toBeNull();
  expect(inputForPath("personal.state")).toBe("state");
  expect(inputForPath("references.1.contact")).toBe("references");
  expect(inputForPath("field_work.equipment.0.name")).toBe("equipment");
});
