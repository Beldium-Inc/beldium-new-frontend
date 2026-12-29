import { notFound } from "@tanstack/react-router";
import { createIsomorphicFn } from "@tanstack/react-start";
import { getRequestHeader } from "@tanstack/react-start/server";

import { judge } from "./guard";
import { hostnameOf } from "./map";
import { DEPLOY_ENV, DEPLOY_TARGET } from "./target";

/**
 * The hostname being visited, on the server and in the browser. Only the Host
 * header counts: X-Forwarded-Host can be set by anyone.
 */
export const currentHostname = createIsomorphicFn()
  .server(() => hostnameOf(getRequestHeader("host")))
  .client(() => window.location.hostname);

/**
 * `beforeLoad` for every section layout. Runs on the server for the first page
 * and in the browser for links followed after it, where no server is asked.
 */
export function requireServedHere({ location }: { location: { pathname: string } }): void {
  const verdict = judge({
    host: currentHostname(),
    pathname: location.pathname,
    target: DEPLOY_TARGET,
    env: DEPLOY_ENV,
  });
  if (verdict.kind === "not-found" || verdict.kind === "refuse") throw notFound();
}
