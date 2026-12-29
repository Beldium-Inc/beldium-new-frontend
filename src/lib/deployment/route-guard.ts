import { notFound, redirect } from "@tanstack/react-router";
import { createIsomorphicFn } from "@tanstack/react-start";
import { getRequestHeader } from "@tanstack/react-start/server";

import { judge } from "./guard";
import { siteUrl } from "../hosts";
import { hostnameOf, sectionFor } from "./map";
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

type Visited = { location: { pathname: string; href: string } };

/**
 * `beforeLoad` for the root route.
 *
 * Server: the same refusal as the section layouts. Pages that render only in
 * the browser (`ssr: false`) skip their own check on the server, so this is
 * what covers them there. A typed address gets a 404, never a redirect.
 *
 * Browser: a link followed inside the app to a page this address does not
 * have, but another Beldium site does, leaves by full address.
 */
export const guardEveryPage = createIsomorphicFn()
  .server((visited: Visited): void => requireServedHere(visited))
  .client(({ location }: Visited): void => {
    const verdict = judge({
      host: currentHostname(),
      pathname: location.pathname,
      target: DEPLOY_TARGET,
      env: DEPLOY_ENV,
    });
    const owner =
      verdict.kind === "not-found" ? sectionFor(location.pathname)?.sites[0] : undefined;
    if (owner) throw redirect({ href: siteUrl(owner, location.href), reloadDocument: true });
  });
