import { expect, test } from "bun:test";
import { resolve } from "node:path";

const ROOT = resolve(import.meta.dir, "../..");

/** Lints code with the project's own ESLint settings, as if it were in `file`. */
async function crossings(file: string, code: string): Promise<number> {
  const child = Bun.spawn(
    [
      "node",
      "node_modules/eslint/bin/eslint.js",
      "--stdin",
      "--stdin-filename",
      file,
      "-f",
      "json",
    ],
    { cwd: ROOT, stdin: new Blob([code]), stdout: "pipe", stderr: "pipe" },
  );
  const report = JSON.parse(await new Response(child.stdout).text()) as {
    messages: { ruleId: string; severity: number }[];
  }[];
  return (report[0]?.messages ?? []).filter(
    (m) => m.ruleId === "beldium/no-cross-group-imports" && m.severity === 2,
  ).length;
}

const every = (target: string) =>
  `import { a } from "${target}";\nexport { b } from "${target}";\nexport const c = import("${target}");\n`;

test("hub, compliance, money and shared code cannot import across groups", async () => {
  const found = await Promise.all([
    crossings(
      "src/verticals/export/x.ts",
      every("@/verticals/finance/x") + 'import "../governance/x";\n',
    ),
    crossings(
      "src/verticals/finance/x.ts",
      every("@/verticals/export/x") + 'import "./compliance/x";\n',
    ),
    crossings(
      "src/verticals/governance/x.ts",
      every("@/verticals/insurance/x") + 'import "../export/x";\n',
    ),
    crossings("src/lib/x.ts", every("@/verticals/finance/x") + 'import "../verticals/export/x";\n'),
  ]);
  expect(found).toEqual([4, 4, 4, 4]);
}, 30_000);

test("shared code and a group's own code stay importable", async () => {
  const code = every("@/shared/sectors/x") + 'import "./y";\n';
  expect(await crossings("src/verticals/finance/x.ts", code)).toBe(0);
}, 30_000);
