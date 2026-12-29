import { createStart, createCsrfMiddleware, createMiddleware } from "@tanstack/react-start";

import { judge } from "./lib/deployment/guard";
import { DEPLOY_ENV, DEPLOY_TARGET } from "./lib/deployment/target";
import { renderErrorPage, renderNotFoundPage } from "./lib/error-page";

const errorMiddleware = createMiddleware().server(async ({ next }) => {
  try {
    return await next();
  } catch (error) {
    if (error != null && typeof error === "object" && "statusCode" in error) {
      throw error;
    }
    console.error(error);
    return new Response(renderErrorPage(), {
      status: 500,
      headers: { "content-type": "text/html; charset=utf-8" },
    });
  }
});

// Second guard, after the one in src/server.ts: covers pages, server functions
// and server routes even if the server entry is ever replaced.
const deploymentMiddleware = createMiddleware().server(async ({ next, request }) => {
  const url = new URL(request.url);
  const verdict = judge({
    host: request.headers.get("host") ?? url.host,
    pathname: url.pathname,
    target: DEPLOY_TARGET,
    env: DEPLOY_ENV,
  });
  if (verdict.kind === "allow") return next();
  return new Response(renderNotFoundPage(), {
    status: 404,
    headers: { "content-type": "text/html; charset=utf-8", "cache-control": "private, no-store" },
  });
});

// Start installs this automatically when src/start.ts is absent; defining the
// file opts out, so re-add it explicitly to keep server functions protected
// from cross-site requests.
const csrfMiddleware = createCsrfMiddleware({
  filter: (ctx) => ctx.handlerType === "serverFn",
});

export const startInstance = createStart(() => ({
  requestMiddleware: [errorMiddleware, deploymentMiddleware, csrfMiddleware],
}));
