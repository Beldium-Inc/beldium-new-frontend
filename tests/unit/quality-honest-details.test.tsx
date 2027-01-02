import { expect, test } from "bun:test";

import type { Application } from "../../src/shared/sectors/quality/types";
import { readScreen } from "../support/quality-screen";

const { certificateState } = await import("../../src/shared/sectors/quality/certificate-state");
const { GivenFields, joinGiven } = await import("../../src/shared/sectors/quality/given");
const { PartnerListing } = await import("../../src/shared/sectors/quality/partner-listing");
const { useBeldium } = await import("../../src/shared/sectors/quality/store");
const { RiskPill } = await import("../../src/shared/sectors/quality/risk-pill");

/** As the API sends one that came in through the sign up form: many empty parts. */
const application: Application = {
  id: "a1",
  ref: "T-APP-1",
  submittedAt: "2027-01-02",
  status: "in_review",
  assignedTo: null,
  riskScore: 0,
  organisation: {
    legalName: "Example Lab",
    tradingName: "",
    registrationNo: "RC1",
    country: "NG",
    city: "",
    incorporated: "",
    website: "",
    beneficialOwners: [],
    contact: { name: "A Person", email: "", phone: "" },
  },
  capability: {
    leadAssessor: "",
    credential: "",
    yearsExperience: 0,
    registry: "",
    registryId: "",
    staff: [],
  },
  laboratory: {
    facility: "Example Lab",
    accreditation: "Example standard",
    accreditationBody: "",
    certificateNo: "",
    validUntil: "",
    lastSurveillance: "",
    proficiencyTesting: "",
    scope: [],
  },
  documents: [],
  riskFlags: [],
  audit: [],
};

test("a partner sees only what its own application says", async () => {
  const text = await readScreen(<PartnerListing application={application} />);
  expect(text).toContain("Example standard");
  expect(text).toContain("in review");
  expect(text).not.toContain("Valid until");
  expect(text).not.toMatch(/need your attention|17025|BELAC|3TG|NCR/);
  expect(await readScreen(<PartnerListing application={undefined} />)).not.toContain(
    "Your application",
  );
});

test("a document that was flagged is named, with the reviewer's note", async () => {
  const document = {
    id: "d1",
    name: "Insurance",
    category: "conditional" as const,
    reference: "",
    issuer: "",
    issued: "2027-01-02",
    expires: null,
    status: "flagged" as const,
    note: "Page two is missing",
  };
  const text = await readScreen(
    <PartnerListing
      application={{
        ...application,
        documents: [document, { ...document, id: "d2", name: "Tax", status: "verified" }],
      }}
    />,
  );
  expect(text).toContain("Insurance: flagged. Page two is missing");
  expect(text).not.toContain("Tax");
});

test("a risk score shows only once somebody has raised one", async () => {
  expect(await readScreen(<RiskPill application={application} />)).not.toContain("risk score");
  expect(await readScreen(<RiskPill application={{ ...application, riskScore: 60 }} />)).toContain(
    "risk score 60",
  );
});

test("only a certificate that the server calls valid is shown as valid", () => {
  const state = (displayStatus: string, isSimulation = false) =>
    certificateState({ displayStatus, isSimulation } as Parameters<typeof certificateState>[0]);
  expect(state("valid").valid).toBe(true);
  for (const status of ["expired", "revoked", "not_verified", "legacy_not_verified", "draft"]) {
    expect(state(status).valid).toBe(false);
  }
  expect(state("expired").title).toContain("expired");
  expect(state("valid", true)).toMatchObject({ valid: false, title: "Simulation, not valid" });
});

test("an empty field is left out instead of shown blank", async () => {
  const text = await readScreen(
    <GivenFields
      rows={[
        ["Name", "A Person"],
        ["Phone", ""],
        ["Website", undefined],
      ]}
    />,
  );
  expect(text).toContain("A Person");
  expect(text).not.toMatch(/Phone|Website/);
  expect(joinGiven(["", "NG"])).toBe("NG");
});

test("a sample with no test request or review yet has neither", async () => {
  function Read() {
    const sample = useBeldium().state.samples[0]!;
    return (
      <p>
        request:{String(sample.testRequest)} review:{String(sample.qualityReview)}
      </p>
    );
  }
  // The API sends an empty object for both on a newly registered sample.
  const row = {
    id: "s1",
    custody: [],
    results: [],
    audit: [],
    test_request: {},
    quality_review: {},
  };
  const text = await readScreen(<Read />, { samples: [row] });
  expect(text).toContain("request:null review:null");
});
