import { afterEach, beforeEach, describe, expect, spyOn, test } from "bun:test";

import { SESSION_COOKIE, forwardToApi } from "../../src/lib/deployment/forwarder";
import type { DeployTarget } from "../../src/lib/deployment/map";

const KEY = "test-key-".repeat(5);
const TOKEN = "aaa.bbb.ccc";
const FINANCE = "finance.beldium.com";
const HUB_COOKIE = "beldium_refresh=hub.session.token";

const realFetch = globalThis.fetch;
let sent: { url: string; headers: Headers }[] = [];
let reply: () => Response = () => Response.json({ ok: true });
let logged: string[] = [];
let spies: { mockRestore(): void }[] = [];

beforeEach(() => {
  sent = [];
  logged = [];
  reply = () => Response.json({ ok: true });
  globalThis.fetch = (async (url: string, init: RequestInit) => {
    sent.push({ url: String(url), headers: new Headers(init.headers) });
    return reply();
  }) as unknown as typeof fetch;
  spies = (["log", "warn", "error"] as const).map((method) =>
    spyOn(console, method).mockImplementation((...args: unknown[]) => {
      logged.push(args.join(" "));
    }),
  );
});
afterEach(() => {
  globalThis.fetch = realFetch;
  for (const spy of spies) spy.mockRestore();
});

function call(
  path: string,
  options: {
    host?: string;
    target?: DeployTarget;
    method?: string;
    headers?: Record<string, string>;
    origin?: string | null;
    key?: string | undefined;
  } = {},
): Promise<Response> {
  const { host = FINANCE, target = "money", method = "GET", headers = {} } = options;
  const origin = options.origin === undefined ? `https://${host}` : options.origin;
  return forwardToApi(
    new Request(`https://${host}/api/v1${path}`, {
      method,
      headers: { host, ...headers, ...(method !== "GET" && origin ? { origin } : {}) },
      ...(method === "GET" ? {} : { body: "{}" }),
    }),
    {
      target,
      env: "production",
      apiOrigin: "https://api.example.test",
      key: "key" in options ? options.key : KEY,
      clientIpHops: 1,
    },
  );
}

describe("what is refused before the API is asked", () => {
  const refused = async (want: number, ...args: Parameters<typeof call>) => {
    const response = await call(...args);
    expect([args[0], response.status]).toEqual([args[0], want]);
    expect(response.headers.get("cache-control")).toBe("private, no-store");
    expect(sent).toHaveLength(0);
  };

  test("addresses of other groups, and unknown ones", async () => {
    for (const host of [
      "export.beldium.com",
      "compliance.beldium.com",
      "x.vercel.app",
      "evil.example",
    ])
      await refused(403, "/auth/me/", { host });
  });

  test("API paths the site does not use, however they are spelt", async () => {
    for (const path of [
      "/mining/sites/",
      "/careers/applications/",
      "/vault/documents/",
      "/schema/",
      "//auth/me/",
      "/auth%2fme/",
      "/auth/%252e%252e/mining/",
    ])
      await refused(404, path);
    await refused(404, "/finance/payments/", { host: "insurance.beldium.com" });
    await refused(404, "/marketplace/payments/receive/", {
      host: "compliance.beldium.com",
      target: "compliance",
      method: "POST",
    });
  });

  test("writes that did not come from the same address", async () => {
    for (const origin of [
      null,
      "null",
      "https://export.beldium.com",
      "https://insurance.beldium.com",
      `http://${FINANCE}`,
      `https://${FINANCE}.evil.example`,
    ])
      await refused(403, "/auth/token/", { method: "POST", origin });
    await refused(403, "/auth/token/", {
      method: "POST",
      headers: { "sec-fetch-site": "same-site" },
    });
  });

  test("everything, when the shared key is missing or weak", async () => {
    await refused(503, "/auth/me/", { key: undefined });
    await refused(503, "/auth/me/", { key: "short" });
  });
});

describe("the session cookie", () => {
  test("belongs to one hostname, and page script never sees the refresh token", async () => {
    reply = () =>
      Response.json(
        { access: TOKEN, refresh: "r.r.r" },
        {
          headers: {
            "set-cookie":
              "beldium_refresh=r.r.r; HttpOnly; Max-Age=604800; Path=/api/v1/auth/; SameSite=Lax; Secure",
          },
        },
      );
    const response = await call("/auth/token/", { method: "POST" });
    expect(response.headers.getSetCookie()).toEqual([
      "__Host-beldium_session=r.r.r; Path=/; Max-Age=604800; HttpOnly; Secure; SameSite=Strict",
    ]);
    expect(await response.json()).toEqual({ access: TOKEN });
  });

  test("a hub's own session cookie is never passed on", async () => {
    await call("/auth/token/refresh/", { method: "POST", headers: { cookie: HUB_COOKIE } });
    expect(sent[0]?.headers.get("cookie")).toBeNull();
  });

  test("is sent to sign-in calls only", async () => {
    const headers = { cookie: `${HUB_COOKIE}; ${SESSION_COOKIE}=own.own.own` };
    await call("/auth/token/refresh/", { method: "POST", headers });
    await call("/finance/invoices/", { headers });
    expect(sent.map((s) => s.headers.get("cookie"))).toEqual(["beldium_refresh=own.own.own", null]);
  });
});

test("the visitor cannot set the headers the API trusts", async () => {
  await call("/auth/me/", {
    headers: {
      "x-forwarded-for": "6.6.6.6, 203.0.113.9",
      "x-beldium-client-ip": "6.6.6.6",
      "x-beldium-forwarder-key": "forged",
    },
  });
  expect(sent[0]?.headers.get("x-beldium-client-ip")).toBe("203.0.113.9");
  expect(sent[0]?.headers.get("x-beldium-forwarder-key")).toBe(KEY);
  expect(sent[0]?.headers.get("origin")).toBe(`https://${FINANCE}`);
});

test("a redirect from the API is not followed", async () => {
  reply = () => new Response(null, { status: 302, headers: { location: "https://evil.example" } });
  const response = await call("/auth/me/");
  expect(response.status).toBe(502);
  expect(response.headers.get("location")).toBeNull();
});

test("nothing secret is logged when the API fails", async () => {
  reply = () => {
    throw new Error(`failed with ${TOKEN}`);
  };
  await call("/auth/me/?token=query-secret", {
    headers: { authorization: `Bearer ${TOKEN}`, cookie: `${SESSION_COOKIE}=own.own.own` },
  });
  await call("/auth/me/", { key: "short" });
  expect(logged.length).toBeGreaterThan(0);
  for (const secret of [TOKEN, "query-secret", "own.own.own", KEY])
    expect(logged.join("\n")).not.toContain(secret);
});

// Waiting on the API: docs/backend-changes-for-leke.md, section 5.3 with
// SESSION_SITE_ENFORCEMENT=on. Today the API accepts a hub's token from these
// sites, so these cannot pass yet. Write them against staging when it can.
describe("a hub session on compliance and money (pending: backend)", () => {
  test.todo("a hub access token is refused with 401 session_wrong_site on compliance");
  test.todo("a hub access token is refused with 401 session_wrong_site on finance and insurance");
  test.todo("a hub refresh token is refused there, and still works on the hub afterwards");
  test.todo("a finance session is refused on insurance");
  test.todo(
    "approving, rejecting or releasing money is refused with 403 step_up_required without a fresh code",
  );
});
