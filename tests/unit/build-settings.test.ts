import { expect, test } from "bun:test";
import { resolve } from "node:path";

const ROOT = resolve(import.meta.dir, "../..");

/** Starts a real build with these settings. Each stops while reading them, before building. */
async function build(settings: Record<string, string>) {
  const env: Record<string, string | undefined> = { ...process.env };
  for (const name of [
    "DEPLOY_TARGET",
    "DEPLOY_ENV",
    "API_FORWARDER",
    "STAFF_STEP_UP",
    "VERCEL",
    "LOVABLE_SANDBOX",
    "NODE_ENV",
  ])
    delete env[name];
  const child = Bun.spawn(["node", "node_modules/vite/bin/vite.js", "build"], {
    cwd: ROOT,
    env: { ...env, VITE_API_URL: "http://localhost:8000", ...settings },
    stdout: "pipe",
    stderr: "pipe",
  });
  const [out, error, code] = await Promise.all([
    new Response(child.stdout).text(),
    new Response(child.stderr).text(),
    child.exited,
  ]);
  return { failed: code !== 0, output: out + error };
}

test.each([
  ["a missing target", {}, "DEPLOY_TARGET is missing"],
  [
    "an unknown target",
    { DEPLOY_TARGET: "finance" },
    'DEPLOY_TARGET is "finance", which is not valid',
  ],
  [
    "an unknown environment",
    { DEPLOY_TARGET: "money", DEPLOY_ENV: "live" },
    'DEPLOY_ENV is "live"',
  ],
  [
    "the forwarder on the hubs",
    { DEPLOY_TARGET: "hubs", API_FORWARDER: "on" },
    "only for the compliance and money targets",
  ],
  [
    "a misspelt switch",
    { DEPLOY_TARGET: "money", API_FORWARDER: "yes" },
    'Set it to "on" or "off"',
  ],
])(
  "a build stops on %s",
  async (_name, settings, message) => {
    const { failed, output } = await build(settings as Record<string, string>);
    expect(output).toContain(message);
    expect(failed).toBe(true);
  },
  30_000,
);
