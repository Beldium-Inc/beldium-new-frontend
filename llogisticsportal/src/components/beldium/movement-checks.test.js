// Run with: bun test src (from llogisticsportal).
// Renders the live movement page with the API's answers put straight into the
// query cache, before and after the backend serves the trip checks.
import { expect, test } from "bun:test";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  RouterProvider,
  createMemoryHistory,
  createRootRoute,
  createRouter,
} from "@tanstack/react-router";
import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";

import { opsKeys } from "@/lib/api/operations-queries";
import { applyPractice, newPracticeState, practiceMovement } from "@/lib/trips/practice";
import { Route as MovementRoute } from "@/routes/portal/movements_.$movementId";

async function render(movement, state) {
  const client = new QueryClient();
  const page = (results) => ({ count: results.length, next: null, previous: null, results });
  client.setQueryData(opsKeys.detail("movements", movement.id), movement);
  client.setQueryData(
    opsKeys.list("deliveries", { movement: movement.id }),
    page(state.delivery ? [state.delivery] : []),
  );
  client.setQueryData(opsKeys.list("incidents", { movement: movement.id }), page([]));
  client.setQueryData(opsKeys.detail("movement-holds", movement.id), state.holds);
  client.setQueryData(opsKeys.detail("movement-weighings", movement.id), state.weighings);
  client.setQueryData(opsKeys.detail("movement-assignments", movement.id), state.assignments);

  const root = createRootRoute({ component: Outlet });
  const route = MovementRoute.update({
    id: "/portal/movements_/$movementId",
    path: "/portal/movements/$movementId",
    getParentRoute: () => root,
  });
  const router = createRouter({
    routeTree: root.addChildren([route]),
    history: createMemoryHistory({ initialEntries: [`/portal/movements/${movement.id}`] }),
  });
  await router.load();
  return renderToStaticMarkup(
    h(QueryClientProvider, { client }, h(RouterProvider, { router })),
  ).replace(/<!-- -->/g, "");
}

const run = (...list) =>
  list.reduce((s, [role, action]) => applyPractice(s, role, action), newPracticeState());
const assign = ["haulier", { type: "assign", vehicle: "truck-a", driver: "driver-a", reason: "" }];
const weigh = (point, seal_number) => [
  "haulier",
  {
    type: "weigh",
    evidenceName: "",
    weighing: {
      point,
      gross_tonnes: "45",
      tare_tonnes: "15",
      weighbridge_reference: "WB-1",
      seal_number,
      seal_intact: true,
    },
  },
];
const held = () =>
  run(
    assign,
    weigh("loading", "BLD-0042"),
    ["haulier", { type: "status", status: "in_transit" }],
    ["haulier", { type: "status", status: "arrived" }],
    weigh("arrival", "BLD-0043"),
  );

test("without the check fields the page says so and keeps today's buttons", async () => {
  const state = run(assign);
  const html = await render(state.movement, state);
  expect(html).toContain("These checks are not switched on yet");
  expect(html).toContain("Reassign");
  expect(html).toContain("Update status");
  expect(html).toContain("Report incident");
  expect(html).not.toContain("Put on HOLD");
  expect(html).not.toContain("Not recorded");
});

test("a held trip shows why, to the haulier, with no way to release it", async () => {
  const state = held();
  const html = await render(practiceMovement(state, "haulier"), state);
  expect(html).toContain("This trip is on HOLD");
  expect(html).toContain("Seal at loading BLD-0042, at arrival BLD-0043.");
  expect(html).toContain("Correct arrival");
  expect(html).not.toContain(">Release<");
  expect(html).not.toContain("not switched on yet");
});

test("the receiver sees no haulier buttons", async () => {
  const state = held();
  const html = await render(practiceMovement(state, "receiver"), state);
  expect(html).toContain("Put on HOLD");
  for (const label of ["Update status", "Reassign", "Report incident", "Record handover"])
    expect(html).not.toContain(label);
});

test("a reviewer sees the release button", async () => {
  const state = held();
  expect(await render(practiceMovement(state, "officer"), state)).toContain(">Release<");
});
