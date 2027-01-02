// Run with: bun test src/verticals/logistics. Renders one trip on the desk with
// the API's answers put straight into the query cache.
import { expect, test } from "bun:test";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";

import { differenceText } from "./trip-format";

// The build writes these in (vite.config.ts); the API client reads them on import.
globalThis.__DEPLOY_TARGET__ = "all";
globalThis.__DEPLOY_ENV__ = "preview";
globalThis.__API_FORWARDER__ = false;
globalThis.__STAFF_STEP_UP__ = false;
process.env.VITE_API_URL ??= "http://localhost:8000";
const { operationsKeys } = await import("@/lib/api/logistics-operations");
const { MovementDetail } = await import("./transport");

const base = {
  id: "m1",
  company: "c1",
  reference: "MOV-1",
  status: "arrived",
  mineral: "Tin",
  quantity: "30.000",
  quantity_unit: "MT",
  quantity_display: "30 MT",
  origin: "Jos",
  destination: "Kaduna",
  metadata: {},
};
const reading = (point, seal_number) => ({
  id: point,
  point,
  gross_tonnes: "45.000",
  tare_tonnes: "15.000",
  net_tonnes: "30.000",
  weighbridge_reference: "WB-1",
  seal_number,
  seal_intact: true,
  recorded_by_name: "Dispatcher",
  recorded_at: "2026-12-31T08:00:00Z",
  evidence_name: "",
  is_current: true,
});
const hold = {
  id: "h1",
  reason: "seal_mismatch",
  reason_label: "Seal does not match",
  detail: "Seal at loading BLD-0042, at arrival BLD-0043.",
  automatic: true,
  raised_by_name: "",
  raised_at: "2026-12-31T09:00:00Z",
  is_open: true,
};
const can = (over = {}) => ({
  release_hold: false,
  raise_hold: false,
  confirm_receipt: false,
  ...over,
});
const served = (over = {}) => ({
  ...base,
  on_hold: true,
  open_holds: [hold],
  loading: reading("loading", "BLD-0042"),
  arrival: reading("arrival", "BLD-0043"),
  weight_difference_tonnes: "0.000",
  weight_tolerance_percent: null,
  receiver_name: "Kaduna Store",
  can: can({ release_hold: true, raise_hold: true, confirm_receipt: true }),
  ...over,
});

function render(movement, { readOnly = false, delivery } = {}) {
  const client = new QueryClient();
  const page = (results) => ({ count: results.length, next: null, previous: null, results });
  client.setQueryData(operationsKeys.movement("m1"), movement);
  client.setQueryData(
    operationsKeys.deliveries({ movement: "m1", page_size: 50 }),
    page(delivery ? [delivery] : []),
  );
  client.setQueryData(operationsKeys.incidents({ movement: "m1", page_size: 50 }), page([]));
  return renderToStaticMarkup(
    h(QueryClientProvider, { client }, h(MovementDetail, { movementId: "m1", readOnly })),
  ).replace(/<!-- -->/g, "");
}

const delivery = {
  id: "d1",
  reference: "DEL-1",
  status: "awaiting_receipt",
  destination: "Kaduna",
  destination_type: "warehouse",
  expected_quantity: "30.000",
  received_quantity: "30.000",
  quantity_unit: "MT",
  receipt: null,
};

test("until the backend serves the checks, the desk says so and offers nothing", () => {
  const html = render(base);
  expect(html).toContain("These checks are not switched on yet");
  expect(html).not.toContain("Put on HOLD");
  expect(html).not.toContain("Released HOLDs");
});

test("a reviewer sees both seals and can release the hold", () => {
  const html = render(served());
  for (const text of ["This trip is on HOLD", "BLD-0042", "BLD-0043", ">Release<"])
    expect(html).toContain(text);
});

test("the regulator reads the same trip with no buttons", () => {
  const html = render(served(), { readOnly: true, delivery });
  expect(html).toContain("This trip is on HOLD");
  expect(html).not.toContain("<button");
});

test("receipt can be confirmed for the receiver only when allowed and not held", () => {
  const label = "Confirm for the receiver";
  const free = served({ on_hold: false, open_holds: [] });
  expect(render(free, { delivery })).toContain(label);
  expect(render(served(), { delivery })).not.toContain(label);
  expect(render({ ...free, can: can() }, { delivery })).not.toContain(label);
});

test("the wording says when no weight limit is set", () => {
  expect(differenceText({ weight_tolerance_percent: null })).toContain("any difference");
  expect(
    differenceText({ weight_tolerance_percent: "0.500", weight_difference_tonnes: "-0.200" }),
  ).toBe("Difference in the load: -0.2 t. Allowed difference: 0.5% of the loaded weight.");
});
