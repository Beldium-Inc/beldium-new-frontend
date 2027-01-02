import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  createMemoryHistory,
  createRootRoute,
  createRouter,
  RouterProvider,
} from "@tanstack/react-router";
import type { ReactNode } from "react";
import { renderToString } from "react-dom/server";

import type { SecondApproval } from "../../src/lib/api/quality-approvals";

// vite.config.ts writes these into a build, and the screens read them on load.
Object.assign(globalThis, {
  __DEPLOY_TARGET__: "hubs",
  __DEPLOY_ENV__: "production",
  __API_FORWARDER__: false,
  __STAFF_STEP_UP__: false,
});
const { BeldiumProvider } = await import("../../src/shared/sectors/quality/store");

type Seed = { roleCodes?: string[]; pending?: SecondApproval[] };

/** The text a person would read on a Q&C screen, with no server behind it. */
export async function readScreen(screen: ReactNode, seed: Seed = {}): Promise<string> {
  const queryClient = new QueryClient();
  queryClient.setQueryData(["quality", "capabilities"], {
    role: "operator",
    role_codes: seed.roleCodes ?? [],
  });
  queryClient.setQueryData(["quality", "second-approvals", { status: "pending", page_size: 100 }], {
    count: seed.pending?.length ?? 0,
    next: null,
    previous: null,
    results: seed.pending ?? [],
  });
  const rootRoute = createRootRoute({
    component: () => <BeldiumProvider onSignOut={() => {}}>{screen}</BeldiumProvider>,
  });
  const router = createRouter({
    routeTree: rootRoute,
    history: createMemoryHistory({ initialEntries: ["/"] }),
  });
  await router.load();
  return renderToString(
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router as never} />
    </QueryClientProvider>,
  )
    .replace(/<!-- -->/g, "")
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&#x27;/g, "'")
    .replace(/\s+/g, " ");
}
