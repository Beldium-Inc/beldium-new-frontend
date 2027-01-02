import { expect, test } from "bun:test";

import type { ReviewerSector } from "../../src/lib/api/reviewers";
import {
  REVIEWER_COPY,
  REVIEWER_STEPS,
  emptyReviewerForm,
  firstIncompleteReviewerStep,
  independenceQuestionsFor,
  reviewerPayload,
  reviewerSector,
  reviewerStepForErrors,
  validateReviewerStep,
  type ReviewerForm,
} from "../../src/lib/onboarding/independent-reviewer";

const TODAY = "2027-01-02";
const ATTACHED = new Set(["government_id"]);
const SECTORS = Object.keys(REVIEWER_COPY) as ReviewerSector[];

/** A made up person who reviews documents only, with every compulsory answer given. */
function complete(sector: ReviewerSector): ReviewerForm {
  const form = emptyReviewerForm("Ada Example", "+2348030000000");
  const copy = REVIEWER_COPY[sector];
  return {
    ...form,
    profession: copy.professions[0]!,
    review_areas: [copy.reviewAreas[0]!],
    minerals: copy.asksMinerals ? ["Lithium"] : [],
    personal: {
      ...form.personal,
      date_of_birth: "1990-05-01",
      residential_address: "1 Example Street",
      state: "Edo",
      id_type: "nin",
      id_number: " 12345678901 ",
    },
    experience: {
      years_in_sector: "4",
      years_reviewing: "0",
      previous_employer: "",
      summary: "Reviewed made up companies.",
    },
    visits_sites: false,
    independence: {
      owns_interest: false,
      trades_minerals: false,
      works_for_party: false,
      other_relationship: false,
    },
    declaration: {
      stays_independent: true,
      keeps_confidential: true,
      information_true: true,
      consent_to_verification: true,
      understands_verification: true,
      signature: "Ada Example",
    },
  };
}

test("one person can finish in every sector without a company detail", () => {
  for (const sector of SECTORS) {
    const form = complete(sector);
    expect(firstIncompleteReviewerStep(sector, form, ATTACHED, TODAY)).toBeNull();
    const payload = reviewerPayload(sector, form);
    expect(payload.sector).toBe(sector);
    expect("organisation" in payload).toBe(false);
  }
});

test("only the six sectors that offer the option have the form", () => {
  expect(SECTORS.sort()).toEqual([
    "export",
    "logistics",
    "marketplace",
    "mining",
    "processing",
    "warehousing",
  ]);
  expect(reviewerSector("mining")).toBe("mining");
  expect(reviewerSector("finance")).toBeNull();
  expect(reviewerSector("quality")).toBeNull();
  expect(reviewerSector(null)).toBeNull();
});

test("an untouched form stops at the first step", () => {
  expect(firstIncompleteReviewerStep("export", emptyReviewerForm("", ""), new Set(), TODAY)).toBe(
    0,
  );
});

test("minerals are asked for only where the work needs them", () => {
  const mining = { ...complete("mining"), minerals: [] };
  expect(validateReviewerStep("mining", 0, mining, ATTACHED, TODAY)["minerals"]).toBeDefined();
  const logistics = { ...complete("logistics"), minerals: ["Gold"] };
  expect(validateReviewerStep("logistics", 0, logistics, ATTACHED, TODAY)).toEqual({});
  expect(reviewerPayload("logistics", logistics).minerals).toEqual([]);
});

test("travel questions are only for someone who makes site visits", () => {
  const form = complete("warehousing");
  expect(validateReviewerStep("warehousing", 4, form, ATTACHED, TODAY)).toEqual({});
  form.visits_sites = true;
  expect(Object.keys(validateReviewerStep("warehousing", 4, form, ATTACHED, TODAY)).sort()).toEqual(
    ["records_gps_position", "states_covered", "takes_timestamped_photos"],
  );
  form.states_covered = ["Edo"];
  form.records_gps_position = true;
  form.takes_timestamped_photos = false;
  expect(validateReviewerStep("warehousing", 4, form, ATTACHED, TODAY)).toEqual({});
  expect(reviewerPayload("warehousing", form).site_visits.states_covered).toEqual(["Edo"]);
  form.visits_sites = false;
  expect(reviewerPayload("warehousing", form).site_visits.states_covered).toEqual([]);
});

test("the government ID document is compulsory", () => {
  expect(firstIncompleteReviewerStep("mining", complete("mining"), new Set(), TODAY)).toBe(5);
});

test("a yes to an independence question needs an explanation", () => {
  const form = complete("marketplace");
  form.independence.owns_interest = true;
  expect(validateReviewerStep("marketplace", 6, form, ATTACHED, TODAY)["disclosure"]).toBeDefined();
  form.disclosure = "I hold shares in one buyer and will not review it.";
  expect(validateReviewerStep("marketplace", 6, form, ATTACHED, TODAY)).toEqual({});
});

test("every confirmation and a matching signature are needed", () => {
  const form = complete("processing");
  form.declaration.keeps_confidential = false;
  form.declaration.signature = "Ada";
  const errors = validateReviewerStep("processing", 6, form, ATTACHED, TODAY);
  expect(errors["declaration"]).toBeDefined();
  expect(errors["signature"]).toBeDefined();
});

test("the independence questions name the sector's own companies", () => {
  const ask = (sector: ReviewerSector) => independenceQuestionsFor(sector)[0]!.label;
  expect(ask("export")).toContain("an exporter");
  expect(ask("logistics")).toContain("a haulage company");
  for (const sector of SECTORS) if (sector !== "mining") expect(ask(sector)).not.toContain("min");
});

test("a refused field opens the step it is on", () => {
  expect(reviewerStepForErrors({ profession: "Required." })).toBe(0);
  expect(reviewerStepForErrors({ "personal.id_number": "Invalid." })).toBe(1);
  expect(reviewerStepForErrors({ "site_visits.states_covered": "Required." })).toBe(4);
  expect(reviewerStepForErrors({ detail: "Something else" })).toBeNull();
  expect(REVIEWER_STEPS).toHaveLength(8);
});
