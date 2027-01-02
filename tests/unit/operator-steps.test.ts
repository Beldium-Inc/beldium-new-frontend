import { expect, test } from "bun:test";

import { chooseApplicationForm } from "../../src/lib/onboarding/company-application";
import {
  STEP_FIELDS,
  STEP_NUMBERS,
  methodOptions,
  type StepNumber,
  type StepSector,
} from "../../src/lib/onboarding/operator-fields";
import {
  NO_BONDED,
  NO_COLLATERAL,
  checkCategories,
  draftBlocker,
  emptyEquipment,
  emptyFacility,
  emptyForm,
  evidenceFor,
  evidenceLines,
  firstOpenStep,
  locateMissing,
  requiredCategories,
  sameData,
  stepErrors,
  toForm,
  toPayload,
  validateStep,
  type Context,
  type Forms,
  type ReadinessCategory,
  type StepDocument,
} from "../../src/lib/onboarding/operator-steps";

// Made up lists in the API's shape. The real ones come from the API.
const line = (
  key: string,
  scope = "organisation",
  methods: string[] = [],
  group = "general",
): ReadinessCategory => ({ key, label: key, group, scope, methods });

const LISTS: Record<StepSector, ReadinessCategory[]> = {
  export: [line("incorporation"), line("origin_records")],
  processing: [
    line("incorporation"),
    line("site_document", "facility"),
    line("weighing_calibration", "facility"),
    line("environmental_assessment"),
    line("dust_plan", "facility", ["crushing"]),
    line("reagent_plan", "facility", ["flotation"]),
  ],
  warehousing: [line("incorporation"), line("security_controls", "facility")],
};

function context(sector: StepSector, version?: string): Context {
  const forms = Object.fromEntries(STEP_NUMBERS.map((n) => [n, emptyForm()])) as Forms;
  return {
    sector,
    catalogue: {
      sector,
      provisional: !version,
      ...(version ? { version } : {}),
      categories: LISTS[sector],
    },
    forms,
  };
}

const facility = (sector: StepSector, id: string, name: string, patch = {}) => ({
  ...emptyFacility(sector),
  id,
  name,
  address: "1 Example Road",
  state: "Edo",
  lga: "Egor",
  capacity: "1,200",
  facilityType: sector === "warehousing" ? "covered_warehouse" : "Washing plant",
  storageCondition: "ambient",
  minerals: ["barite"],
  methods: sector === "processing" ? ["crushing"] : [],
  ...patch,
});

/** Answers every plain question of a step with something of the right kind. */
function answerAll(ctx: Context, step: StepNumber) {
  for (const field of STEP_FIELDS[ctx.sector][step] ?? []) {
    ctx.forms[step].values[field.key] =
      field.kind === "check"
        ? true
        : field.kind === "chips"
          ? [field.options[0]!.value]
          : field.kind === "select"
            ? field.options[0]!.value
            : field.kind === "year"
              ? "2018"
              : field.kind === "number"
                ? "500"
                : field.kind === "email"
                  ? "office@example.test"
                  : "Example";
  }
}

function completeApplication(sector: StepSector): { ctx: Context; documents: StepDocument[] } {
  const ctx = context(sector);
  for (const n of STEP_NUMBERS) answerAll(ctx, n);
  if (sector === "processing") {
    ctx.forms[3].values["primaryMethod"] = "crushing";
    ctx.forms[3].values["methods"] = ["washing"];
  }
  if (sector !== "export") {
    ctx.forms[4].facilities = [facility(sector, "f1", "North"), facility(sector, "f2", "South")];
    ctx.forms[5].equipment = [
      {
        ...emptyEquipment("f1"),
        id: "e1",
        name: "Platform scale",
        equipmentType: "weighing_system",
      },
    ];
  }
  ctx.forms[6].checks = checkCategories(ctx).map((c) => ({
    category: c.key,
    status: sector === "export" ? "available" : "applicable",
    explanation: "",
  }));
  ctx.forms[7].evidence = evidenceLines(ctx).map((l) => ({
    category: l.category.key,
    facilityId: l.facilityId,
    equipmentId: l.equipmentId,
    status: "available",
    explanation: "",
    reference: "DOC-1",
    evidenceType: "",
  }));
  for (const key of ["accurate", "authority", "notApproval", "secondDeclarationConfirmed"])
    ctx.forms[8].values[key] = true;
  const documents = evidenceLines(ctx).map((l) => ({
    title: l.category.key,
    facility_id: l.facilityId,
    file_name: "file.pdf",
    is_current: true,
  }));
  return { ctx, documents };
}

// Which form a company gets

test("today's form stays when the API has no eight steps or keeps them closed", () => {
  const none = { applications: "ready", existing: null } as const;
  expect(chooseApplicationForm({ ...none, catalogue: null })).toBe("today");
  expect(chooseApplicationForm({ ...none, catalogue: { provisional: true } })).toBe("today");
  expect(chooseApplicationForm({ applications: "failed", existing: null, catalogue: null })).toBe(
    "today",
  );
});

test("the eight steps open for a new company once the lists are final", () => {
  expect(
    chooseApplicationForm({
      applications: "ready",
      existing: null,
      catalogue: { provisional: false },
    }),
  ).toBe("steps");
});

test("a company stays on the form it started, whatever the API says now", () => {
  const open = { applications: "ready", catalogue: { provisional: false } } as const;
  expect(chooseApplicationForm({ ...open, existing: { flow_version: 1 } })).toBe("today");
  // The live API does not send flow_version at all.
  expect(chooseApplicationForm({ ...open, existing: {} })).toBe("today");
  expect(
    chooseApplicationForm({
      applications: "ready",
      existing: { flow_version: 2 },
      catalogue: null,
    }),
  ).toBe("steps");
});

test("nothing is chosen while the answers are on their way", () => {
  expect(chooseApplicationForm({ applications: "loading", existing: null, catalogue: null })).toBe(
    "loading",
  );
  expect(
    chooseApplicationForm({ applications: "ready", existing: null, catalogue: "loading" }),
  ).toBe("loading");
});

// Complete applications

test.each(["export", "processing", "warehousing"] as const)(
  "a complete %s application has nothing missing",
  (sector) => {
    const { ctx, documents } = completeApplication(sector);
    for (const n of STEP_NUMBERS) expect([n, validateStep(ctx, n, documents)]).toEqual([n, {}]);
    expect(firstOpenStep(ctx, documents)).toBe(8);
  },
);

test.each(["export", "processing", "warehousing"] as const)(
  "an untouched %s application starts at step 1",
  (sector) => {
    expect(firstOpenStep(context(sector), [])).toBe(1);
  },
);

test("a colleague who can't change the company steps starts at the first one they can", () => {
  expect(firstOpenStep(context("export"), [], (n) => n > 2)).toBe(3);
});

test.each(["export", "processing", "warehousing"] as const)(
  "%s answers survive being saved and read back",
  (sector) => {
    const { ctx } = completeApplication(sector);
    const again: Context = {
      ...ctx,
      forms: Object.fromEntries(
        STEP_NUMBERS.map((n) => [n, toForm(sector, n, toPayload(ctx, n))]),
      ) as Forms,
    };
    for (const n of STEP_NUMBERS) expect(toPayload(again, n)).toEqual(toPayload(ctx, n));
  },
);

// What is sent

test("numbers go as numbers and blank answers are left out", () => {
  const ctx = context("processing");
  ctx.forms[3].values = {
    monthlyCapacityKg: "500,000",
    feedstock: "  ",
    primaryMethod: "crushing",
  };
  expect(toPayload(ctx, 3)).toEqual({
    monthlyCapacityKg: 500000,
    primaryMethod: "crushing",
    methods: ["crushing"],
  });
  ctx.forms[1].values = { yearEstablished: "20 18" };
  expect(toPayload(ctx, 1)).toEqual({});
  expect(validateStep(ctx, 1, [])["yearEstablished"]).toBeDefined();
});

test("typed countries become a list", () => {
  const ctx = context("export");
  ctx.forms[4].values = { destinationCountries: "China, , Ghana ," };
  expect(toPayload(ctx, 4)).toEqual({ destinationCountries: ["China", "Ghana"] });
});

test("a warehouse says a bonded or collateral question does not apply, until it does", () => {
  const { ctx } = completeApplication("warehousing");
  expect(toPayload(ctx, 6)).toMatchObject({ bondedAuthorisationBasis: NO_BONDED });
  ctx.forms[4].facilities[0]!.facilityType = "bonded_warehouse";
  ctx.forms[3].values["storageTypes"] = ["collateral_controlled"];
  ctx.forms[6].values["bondedAuthorisationBasis"] = "";
  ctx.forms[6].values["collateralControlArrangements"] = "";
  expect(Object.keys(validateStep(ctx, 6, []))).toEqual([
    "bondedAuthorisationBasis",
    "collateralControlArrangements",
  ]);
  ctx.forms[3].values["storageTypes"] = ["bulk"];
  expect(toPayload(ctx, 6)).toMatchObject({ collateralControlArrangements: NO_COLLATERAL });
});

test("a saved 'not applicable' does not stand in once the question applies", () => {
  const { ctx } = completeApplication("warehousing");
  ctx.forms[6] = toForm("warehousing", 6, toPayload(ctx, 6));
  ctx.forms[4].facilities[0]!.facilityType = "bonded_warehouse";
  expect(validateStep(ctx, 6, [])["bondedAuthorisationBasis"]).toBeDefined();
  expect(toPayload(ctx, 6)["bondedAuthorisationBasis"]).toBeUndefined();
});

// Document lines

test("methods decide which processing lines are asked for", () => {
  const ctx = context("processing");
  const keys = () => requiredCategories(ctx).map((c) => c.key);
  expect(keys()).not.toContain("dust_plan");
  ctx.forms[3].values = { primaryMethod: "crushing", methods: [] };
  expect(keys()).toContain("dust_plan");
  expect(keys()).not.toContain("reagent_plan");
});

test("facility lines are asked once for each facility and the rest once", () => {
  const { ctx } = completeApplication("processing");
  const places = (key: string) =>
    evidenceLines(ctx)
      .filter((l) => l.category.key === key)
      .map((l) => l.facilityId);
  expect(places("site_document")).toEqual(["f1", "f2"]);
  expect(places("incorporation")).toEqual([""]);
});

test("a line ruled out on step 6 stays ruled out on step 7, with its reason", () => {
  const { ctx } = completeApplication("processing");
  ctx.forms[6].checks = ctx.forms[6].checks.map((c) =>
    c.category === "environmental_assessment"
      ? { ...c, status: "not_applicable", explanation: "No discharge" }
      : c,
  );
  const ruledOut = evidenceLines(ctx).find((l) => l.category.key === "environmental_assessment")!;
  expect(evidenceFor(ctx, ruledOut)).toMatchObject({
    status: "not_applicable",
    explanation: "No discharge",
  });
  // Changing the answer on step 6 asks for the document again.
  ctx.forms[7].evidence = ctx.forms[7].evidence.map((e) =>
    e.category === "environmental_assessment" ? { ...e, status: "not_applicable" } : e,
  );
  ctx.forms[6].checks = ctx.forms[6].checks.map((c) => ({ ...c, status: "applicable" }));
  expect(evidenceFor(ctx, ruledOut).status).toBe("");
});

test("an available line needs its own document, for its own facility", () => {
  const { ctx, documents } = completeApplication("warehousing");
  const withoutSouth = documents.filter((d) => d.facility_id !== "f2");
  const errors = validateStep(ctx, 7, withoutSouth);
  expect(Object.keys(errors)).toEqual(["readiness.2.file"]);
  // A replaced version does not count.
  const old = documents.map((d) => ({ ...d, is_current: d.facility_id !== "f2" }));
  expect(Object.keys(validateStep(ctx, 7, old))).toEqual(["readiness.2.file"]);
});

test("a warehouse line that is not ready can go without a reference", () => {
  const { ctx } = completeApplication("warehousing");
  ctx.forms[7].evidence[0] = {
    ...ctx.forms[7].evidence[0]!,
    status: "in_preparation",
    reference: "",
  };
  const [first] = toPayload(ctx, 7)["readiness"] as Record<string, unknown>[];
  expect(first).toMatchObject({ status: "in_preparation", ready: false, reference: "None" });
  expect(validateStep(ctx, 7, [])["readiness.0.reference"]).toBeUndefined();
});

test("removing a facility reopens the equipment step that named it", () => {
  const { ctx, documents } = completeApplication("processing");
  ctx.forms[4].facilities = ctx.forms[4].facilities.filter((f) => f.id !== "f1");
  expect(firstOpenStep(ctx, documents)).toBe(5);
});

test("two facilities can't share a name", () => {
  const { ctx } = completeApplication("warehousing");
  ctx.forms[4].facilities[1]!.name = " north ";
  expect(validateStep(ctx, 4, [])).toHaveProperty(["facilities.1.name"]);
});

// The confirmed lists, which the API marks with a version

test("rules of the confirmed lists stay off until the API sends a version", () => {
  const ctx = context("warehousing");
  ctx.forms[4].facilities = [facility("warehousing", "f1", "North", { sampleCustody: "both" })];
  expect(toPayload(ctx, 4)["facilities"]).not.toContainEqual(
    expect.objectContaining({ sampleCustody: "both" }),
  );
  expect(validateStep(ctx, 4, [])).toEqual({});
  const confirmed = context("warehousing", "2027-01-02");
  confirmed.forms[4].facilities = [facility("warehousing", "f1", "North")];
  expect(Object.keys(validateStep(confirmed, 4, []))).toEqual(["facilities.0.sampleCustody"]);
});

test("with confirmed lists, Other brings in every method line", () => {
  const before = context("processing");
  before.forms[3].values = { primaryMethod: "other" };
  expect(requiredCategories(before).map((c) => c.key)).not.toContain("dust_plan");
  const after = context("processing", "2027-01-02");
  after.forms[3].values = { primaryMethod: "other" };
  expect(requiredCategories(after)).toHaveLength(LISTS.processing.length);
});

test("with confirmed lists, each weighing system has its own certificate", () => {
  const { ctx } = completeApplication("processing");
  ctx.catalogue = { ...ctx.catalogue, version: "2027-01-02" };
  ctx.forms[5].equipment.push(
    { ...emptyEquipment("f1"), id: "e2", name: "Belt scale", equipmentType: "weighing_system" },
    { ...emptyEquipment("f2"), id: "e3", name: "Mill", equipmentType: "mill" },
  );
  expect(
    evidenceLines(ctx)
      .filter((l) => l.category.key === "weighing_calibration")
      .map((l) => [l.facilityId, l.equipmentId]),
  ).toEqual([
    ["f1", "e1"],
    ["f1", "e2"],
  ]);
  expect(validateStep(ctx, 5, [])["equipment"]).toContain("South");
});

test("with confirmed lists, the environmental line says which document it is", () => {
  const ctx = context("processing", "2027-01-02");
  ctx.catalogue = { ...ctx.catalogue, categories: [line("environmental_approval", "facility")] };
  ctx.forms[4].facilities = [facility("processing", "f1", "North")];
  const only = evidenceLines(ctx)[0]!;
  ctx.forms[7].evidence = [{ ...evidenceFor(ctx, only), status: "available" }];
  const documents = [{ title: "environmental_approval", facility_id: "f1", file_name: "a.pdf" }];
  expect(Object.keys(validateStep(ctx, 7, documents))).toEqual(["readiness.0.evidenceType"]);
  ctx.forms[7].evidence[0]!.evidenceType = "eia_approval";
  expect(toPayload(ctx, 7)["readiness"]).toEqual([
    {
      category: "environmental_approval",
      facilityId: "f1",
      status: "available",
      ready: true,
      evidenceType: "eia_approval",
    },
  ]);
});

test("a method the API adds to its lists can be chosen, and Other stays last", () => {
  const options = methodOptions(["milling_grinding", "new_method"]);
  expect(options.find((o) => o.value === "milling_grinding")?.label).toBe("Milling or grinding");
  expect(options.find((o) => o.value === "new_method")?.label).toBe("New method");
  expect(options.at(-1)?.value).toBe("other");
  expect(methodOptions([]).some((o) => o.value === "milling_grinding")).toBe(false);
});

// Drafts and the API's own refusals

test("half a facility can't be saved yet, but a missing mineral does not stop a draft", () => {
  const ctx = context("processing");
  ctx.forms[4].facilities = [facility("processing", "", "North", { address: "" })];
  expect(draftBlocker(ctx, 4)).not.toBeNull();
  ctx.forms[4].facilities = [facility("processing", "", "North", { minerals: [], methods: [] })];
  expect(draftBlocker(ctx, 4)).toBeNull();
  expect(draftBlocker(ctx, 1)).toBeNull();
  ctx.forms[3].values = { primaryMethod: "crushing" };
  expect(draftBlocker(ctx, 6)).not.toBeNull();
});

test("the API's refusals land on the inputs they are about", () => {
  expect(stepErrors({ "company.email": "Bad address.", "facilities.0.name": "Required." })).toEqual(
    {
      businessEmail: "Bad address.",
      "facilities.0.name": "Required.",
    },
  );
  expect(locateMissing("steps.7.readiness.3.file")).toEqual({ step: 7, key: "readiness.3.file" });
  expect(locateMissing("company.tin")).toBeNull();
});

test("the order of keys does not make an answer look changed", () => {
  expect(sameData({ a: 1, b: [{ c: 1, d: 2 }] }, { b: [{ d: 2, c: 1 }], a: 1 })).toBe(true);
  expect(sameData({ a: 1 }, { a: 2 })).toBe(false);
});
