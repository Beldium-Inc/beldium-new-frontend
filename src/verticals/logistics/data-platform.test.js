// Run with: bun test src/verticals/logistics
import { expect, test } from "bun:test";

import { blockerPhrases, dataPlatformGaps } from "./data-platform";

test("back end blocker codes become plain phrases", () => {
  expect(
    blockerPhrases(["section_data", "data_protection_declaration", "documents_not_verified"]),
  ).toEqual([
    "the company has not filled in this section",
    "the data protection declaration is not accepted",
    "not every linked document is verified",
  ]);
});

test("a missing document is named by its title when known", () => {
  const titles = { logistics_hse_declaration: "Journey management and HSE declaration" };
  expect(
    blockerPhrases(
      ["document:logistics_hse_declaration", "document:logistics_data_protection_evidence"],
      (type) => titles[type],
    ),
  ).toEqual([
    "the Journey management and HSE declaration is not uploaded",
    "a required document (data protection evidence) is not uploaded",
  ]);
});

test("repeats are dropped and unknown codes never show raw", () => {
  expect(
    blockerPhrases([
      "data_protection_contact_name",
      "data_protection_contact_email",
      "some_new_rule",
    ]),
  ).toEqual(["no data protection contact is given", "some new rule is not resolved"]);
});

test("the local rule gives the same phrases as the back end codes", () => {
  expect(dataPlatformGaps({ active_tracking: "yes" })).toEqual(
    blockerPhrases([
      "data_protection_declaration",
      "data_sharing_consent",
      "driver_tracking_notice",
    ]),
  );
  expect(
    dataPlatformGaps({
      data_protection_declaration: true,
      data_sharing_consent: true,
      active_tracking: "no",
    }),
  ).toEqual([]);
});
