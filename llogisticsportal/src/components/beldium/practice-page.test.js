// Run with: bun test src (from llogisticsportal).
// Renders the practice page at each point of the trip, as each person.
import { afterEach, expect, test } from "bun:test";
import {
  Outlet,
  RouterProvider,
  createMemoryHistory,
  createRootRoute,
  createRouter,
} from "@tanstack/react-router";
import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";

import { applyPractice, newPracticeState } from "@/lib/trips/practice";
import { Route as PracticeRoute } from "@/routes/practice-trip";

const before = globalThis.localStorage;
afterEach(() => {
  globalThis.localStorage = before;
});

async function render(state) {
  globalThis.localStorage = { getItem: () => (state ? JSON.stringify(state) : null) };
  const root = createRootRoute({ component: Outlet });
  const route = PracticeRoute.update({
    id: "/practice-trip",
    path: "/practice-trip",
    getParentRoute: () => root,
  });
  route.options.ssr = true;
  const router = createRouter({
    routeTree: root.addChildren([route]),
    history: createMemoryHistory({ initialEntries: ["/practice-trip"] }),
  });
  await router.load();
  return renderToStaticMarkup(h(RouterProvider, { router })).replace(/<!-- -->/g, "");
}

const weighing = (point) => ({
  type: "weigh",
  evidenceName: "ticket.jpg",
  weighing: {
    point,
    gross_tonnes: "45",
    tare_tonnes: "15",
    weighbridge_reference: "WB-1",
    seal_number: "BLD-0042",
    seal_intact: true,
  },
});

test("the page says it is practice data and names the next step all the way through", async () => {
  let state = newPracticeState();
  const steps = [
    ["Your next step: assign a truck and driver.", "haulier"],
    ["Your next step: record the loading check", "haulier"],
    ["Mark In transit", "haulier"],
    ["Mark Arrived", "haulier"],
    ["Your next step: record the arrival check", "haulier"],
    ["Record handover", "haulier"],
    ["the receiver has to confirm receipt", "receiver"],
    ["The trip is finished.", ""],
  ];
  const actions = [
    { type: "assign", vehicle: "truck-a", driver: "driver-a", reason: "" },
    weighing("loading"),
    { type: "status", status: "in_transit" },
    { type: "status", status: "arrived" },
    weighing("arrival"),
    { type: "handover", received: "30", receipt: "WB-2" },
    {
      type: "receipt",
      proofName: "note.pdf",
      receipt: { received_quantity: "30", received_by_name: "Clerk", condition: "good" },
    },
  ];
  for (const [i, [text, role]] of steps.entries()) {
    const html = await render(state);
    expect(html).toContain("Practice data.");
    expect(html).toContain(text);
    if (role) state = applyPractice(state, role, actions[i]);
  }
});

test("a held trip points to a compliance officer", async () => {
  const state = applyPractice(newPracticeState(), "receiver", {
    type: "hold",
    reason: "manual",
    detail: "Wrong papers",
  });
  const html = await render(state);
  expect(html).toContain("This trip is on HOLD");
  expect(html).toContain("Switch to a compliance officer to release it");
});

test("unreadable storage starts a fresh trip", async () => {
  expect(await render(undefined)).toContain("Assign truck and driver");
});
