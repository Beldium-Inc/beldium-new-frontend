// Run with: bun test src/lib (from llogisticsportal).
import { expect, test } from "bun:test";

import { dataPlatformMissing, dataPlatformOf, dataPlatformPayload } from "./data-platform";
import { SEED_IND_APP, indSubmissionMissing } from "./independent/model";

const declared = {
  ...dataPlatformOf(undefined),
  dataProtectionDeclaration: true,
  dataSharingConsent: true,
};

test("a draft saved before the Data & Platform questions is incomplete", () => {
  const { dataPlatform: _unused, ...older } = SEED_IND_APP;
  const missing = indSubmissionMissing(older).filter((m) => m.includes("Data & Platform"));
  expect(missing.length).toBe(3);
});

test("the seeded demo operator stays complete", () => {
  expect(indSubmissionMissing(SEED_IND_APP)).toEqual([]);
});

test("tracked vehicles need the driver notice", () => {
  expect(dataPlatformMissing({ ...declared, activeTracking: "yes" })).toEqual([
    "Drivers told they are tracked",
  ]);
  expect(dataPlatformMissing({ ...declared, activeTracking: "no" })).toEqual([]);
});

test("the payload uses the back end field ids and leaves blanks out", () => {
  expect(
    dataPlatformPayload({
      ...declared,
      activeTracking: "yes",
      driverTrackingNotice: true,
      trackingProvider: " Tramigo ",
    }),
  ).toEqual({
    data_protection_declaration: true,
    data_sharing_consent: true,
    active_tracking: "yes",
    driver_tracking_notice: true,
    tracking_provider: "Tramigo",
  });
});
