// Runs the finished server the way AWS will (one Node process) and asks it real
// questions over HTTP. Build first, with the same DEPLOY_TARGET:
//   NITRO_PRESET=node-server DEPLOY_ENV=production DEPLOY_TARGET=money bun run build
//   DEPLOY_TARGET=money bun run test:server
import { afterAll, beforeAll, expect, test } from "bun:test";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { request } from "node:http";
import { resolve } from "node:path";

import {
  GROUPS,
  parseDeployTarget,
  pathOfRouteFile,
  targetServesPath,
  type Group,
} from "../../src/lib/deployment/map";
import {
  ALL_HOSTS,
  COMMON_PAGES,
  DISGUISED_PATHS,
  HOME,
  HOSTS,
  PAGES,
  REFUSED_HOSTS,
  servesGroup,
} from "../expected";

const ROOT = resolve(import.meta.dir, "../..");
const OUTPUT = resolve(ROOT, ".output");
const PORT = Number(process.env["TEST_PORT"] ?? 4390);

const target = parseDeployTarget(process.env["DEPLOY_TARGET"]);
if (!target) throw new Error("Set DEPLOY_TARGET to the target that was built.");
const group: Group | null = target === "all" ? null : target;
const home = group ? HOME[group] : "compliance.beldium.com";
const ownHosts = group ? HOSTS[group] : ALL_HOSTS;

let server: ReturnType<typeof Bun.spawn>;

interface Answer {
  status: number;
  cache: string;
  location: string;
  type: string;
}

/** node:http sends the Host and the path exactly as given, as an attacker could. */
function get(host: string, path: string, headers: Record<string, string> = {}): Promise<Answer> {
  return new Promise((done, fail) => {
    const call = request(
      { port: PORT, host: "127.0.0.1", path, headers: { host, ...headers } },
      (r) => {
        r.resume();
        r.on("end", () =>
          done({
            status: r.statusCode ?? 0,
            cache: r.headers["cache-control"] ?? "",
            location: r.headers.location ?? "",
            type: r.headers["content-type"] ?? "",
          }),
        );
      },
    );
    call.on("error", fail);
    call.end();
  });
}

/** Asks many questions, a few at a time, and returns the wrong answers. */
async function wrongAnswers(cases: { host: string; path: string; want: number }[]) {
  const wrong: string[] = [];
  const queue = [...cases];
  await Promise.all(
    Array.from({ length: 8 }, async () => {
      for (let next = queue.pop(); next; next = queue.pop()) {
        const { host, path, want } = next;
        const answer = await get(host, path);
        if (answer.status !== want) wrong.push(`${host}${path}: ${answer.status}, not ${want}`);
        if (answer.cache !== "private, no-store")
          wrong.push(`${host}${path}: cache "${answer.cache}"`);
      }
    }),
  );
  return wrong;
}

beforeAll(async () => {
  const entry = resolve(OUTPUT, "server/index.mjs");
  if (
    !existsSync(entry) ||
    !readFileSync(resolve(OUTPUT, "nitro.json"), "utf8").includes('"node-server"')
  )
    throw new Error("Build with NITRO_PRESET=node-server first.");
  server = Bun.spawn(["node", entry], {
    env: { ...process.env, PORT: String(PORT), HOST: "127.0.0.1" },
    stdout: "ignore",
    stderr: "inherit",
  });
  for (let tries = 0; tries < 100; tries++) {
    if (server.exitCode !== null) throw new Error("The server stopped while starting.");
    if (
      await get("health", "/healthz").then(
        (r) => r.status === 200,
        () => false,
      )
    )
      return;
    await Bun.sleep(100);
  }
  throw new Error("The server did not start.");
});

afterAll(async () => {
  server?.kill();
  await server?.exited;
});

test("each address opens its own pages and no others, and nothing is cached", async () => {
  const cases = ownHosts.flatMap((host) => [
    ...COMMON_PAGES.map((path) => ({ host, path, want: 200 })),
    ...Object.entries(PAGES).map(([path, hosts]) => ({
      host,
      path,
      want: !group || hosts.includes(host) ? 200 : 404,
    })),
    { host, path: "/no-such-page", want: 404 },
  ]);
  expect(await wrongAnswers(cases)).toEqual([]);
}, 60_000);

test("every page of the other groups is a 404, including internal ones", async () => {
  const paths = readdirSync(resolve(ROOT, "src/routes"))
    .map(pathOfRouteFile)
    .filter((path): path is string => path !== null && !targetServesPath(target, path))
    .map((path) => path.replace(/\$\w+/g, "test-id"));
  if (group) expect(paths.length).toBeGreaterThan(40);
  const cases = [...paths, ...(group ? DISGUISED_PATHS[group] : [])].map((path) => ({
    host: home,
    path,
    want: 404,
  }));
  expect(await wrongAnswers(cases)).toEqual([]);
}, 60_000);

test("other groups' addresses and unknown ones are refused", async () => {
  const others = GROUPS.filter((g) => !servesGroup(target, g)).flatMap((g) => HOSTS[g]);
  const cases = [...others, ...REFUSED_HOSTS, ""].flatMap((host) =>
    ["/", "/signin", "/finance/operator"].map((path) => ({ host, path, want: 403 })),
  );
  expect(await wrongAnswers(cases)).toEqual([]);
});

test("a forged forwarding header does not change the site", async () => {
  const forged = {
    "x-forwarded-host": "finance.beldium.com",
    forwarded: "host=finance.beldium.com",
  };
  expect((await get("evil.example.com", "/signin", forged)).status).toBe(403);
  if (target === "hubs" || target === "compliance")
    expect((await get(home, "/finance/operator", forged)).status).toBe(404);
});

test("the default hosting address leads to the real one", async () => {
  const answer = await get("some-project.vercel.app", "/signin?a=1");
  expect([answer.status, answer.location]).toEqual([307, `https://${home}/signin?a=1`]);
  expect(answer.cache).toBe("private, no-store");
});

test("built files keep their long cache, pages do not", async () => {
  const file = readdirSync(resolve(OUTPUT, "public/assets")).find((f) => f.endsWith(".js"));
  expect((await get(home, `/assets/${file}`)).cache).toBe("public, max-age=31536000, immutable");
  const page = await get(home, "/signin");
  expect(page.type).toContain("text/html");
  expect(page.cache).toBe("private, no-store");
});

test("the API forwarder is off", async () => {
  expect((await get(home, "/api/v1/auth/me/")).status).toBe(404);
});

test("the other groups' page files are not in the build", () => {
  const files = readdirSync(resolve(ROOT, "src/routes")).filter((f) => pathOfRouteFile(f) !== null);
  const isServed = (f: string) => targetServesPath(target, pathOfRouteFile(f) ?? "");
  const chunkName = (f: string) => f.replace(/\.tsx$/, "").replace(/\$/g, "_");
  const served = new Set(files.filter(isServed).map(chunkName));
  const built = new Set(
    readdirSync(resolve(OUTPUT, "public/assets")).map((f) => f.replace(/-[\w-]{8}\.js$/, "")),
  );
  // Names with a dot come only from src/routes; plain ones can be shared modules.
  const foreign = files
    .filter((f) => !isServed(f))
    .map(chunkName)
    .filter((name) => name.includes(".") && !served.has(name));
  if (group) expect(foreign.length).toBeGreaterThan(40);
  expect([...served].some((name) => name.includes(".") && built.has(name))).toBe(true);
  expect(foreign.filter((name) => built.has(name))).toEqual([]);
});
