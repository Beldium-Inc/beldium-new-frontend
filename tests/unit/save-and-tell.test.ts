import { expect, test } from "bun:test";
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";

import { saveAndTell } from "../../src/lib/save-and-tell";

function recorder() {
  const said: string[] = [];
  return {
    said,
    tell: {
      saved: () => void said.push("saved"),
      failed: (reason: string) => void said.push(`failed: ${reason}`),
    },
  };
}

test("says saved only after the server has answered", async () => {
  const { said, tell } = recorder();
  let answer: () => void = () => {};
  const pending = saveAndTell(() => new Promise<void>((resolve) => (answer = resolve)), tell);
  expect(said).toEqual([]);
  answer();
  expect(await pending).toBe(true);
  expect(said).toEqual(["saved"]);
});

test("a refusal shows the server's reason and never says saved", async () => {
  const { said, tell } = recorder();
  const refused = await saveAndTell(() => Promise.reject(new Error("Not allowed.")), tell);
  expect(refused).toBe(false);
  expect(said).toEqual(["failed: Not allowed."]);
});

test("an error thrown before anything is sent counts as a failure", async () => {
  const { said, tell } = recorder();
  const sent = await saveAndTell(() => {
    throw new Error("This record isn't loaded yet.");
  }, tell);
  expect(sent).toBe(false);
  expect(said).toEqual(["failed: This record isn't loaded yet."]);
});

test("a failure without a message still tells the person", async () => {
  const { said, tell } = recorder();
  await saveAndTell(() => Promise.reject("x"), tell);
  expect(said).toEqual(["failed: Please try again in a moment."]);
});

// --- the whole source: the two ways a button used to report a made up success

const SRC = path.resolve(import.meta.dir, "../../src");
const files = (readdirSync(SRC, { recursive: true }) as string[])
  .filter((file) => /\.tsx?$/.test(file))
  .map((file) => ({ file, text: readFileSync(path.join(SRC, file), "utf8") }));

test("no button only shows a success message and does nothing else", () => {
  const found = files
    .filter(({ text }) => /on(Click|Select)=\{\(\) => toast\.success\(/.test(text))
    .map(({ file }) => file);
  expect(found).toEqual([]);
});

test("the sector stores hand every save back to the screen that asked for it", () => {
  // Marking a notification read and editing an allocation claim no success.
  const quiet = /void (markNotificationReadFor|markReadFor|setAllocationFor)\.mutateAsync/g;
  const found = files
    .filter(({ file }) => /store\.tsx?$/.test(file))
    .filter(({ text }) => /void \w+\.mutateAsync/.test(text.replace(quiet, "")))
    .map(({ file }) => file);
  expect(found).toEqual([]);
});
