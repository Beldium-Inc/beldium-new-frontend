import { createIsomorphicFn, getGlobalStartContext } from "@tanstack/react-start";

// Each page gets a fresh nonce from src/server.ts, passed in as request
// context. The router writes it on every script tag it renders and adds a
// csp-nonce meta tag, which the browser side reads back when it starts, so
// nothing needs to be returned in the browser here.
export const getCspNonce = createIsomorphicFn()
  .server((): string | undefined => {
    try {
      const context = getGlobalStartContext() as { nonce?: unknown } | undefined;
      return typeof context?.nonce === "string" ? context.nonce : undefined;
    } catch {
      // Called before the request context exists (for example a redirect
      // answered by middleware). No page is rendered then, so no nonce needed.
      return undefined;
    }
  })
  .client((): string | undefined => undefined);
