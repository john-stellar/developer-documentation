import assert from "node:assert/strict";
import test from "node:test";
import { check, extract } from "./check.mjs";

test("only opted-in top-level fences are collected", () => {
  const source = [
    "~~~~md",
    "```ts test",
    "not code here",
    "```",
    "~~~~",
    '```js title="do not test"',
    "title only",
    "```",
    "```ts test test-skip",
    "opted out",
    "```",
    "~~~typescript test",
    "const n = 1;",
    "~~~",
  ].join("\r\n");
  assert.deepEqual(extract(source), [
    { extension: "mts", line: 13, source: "const n = 1;" },
  ]);
  assert.equal(extract(source, true).length, 2);
  assert.throws(() => extract("```ts test\nconst n = 1;"), /line 1/);
});

test("checks against the pinned real SDK without executing code", () => {
  const source = [
    'import { rpc } from "@stellar/stellar-sdk";',
    'const server = new rpc.Server("https://example.invalid");',
    "const health = await server.getHealth();",
    "const status: string = health.status;",
    'throw new Error("this code must not run");',
  ].join("\n");
  assert.deepEqual(check({ extension: "mts", line: 12, source }), []);
});

test("reports SDK misuse at the original Markdown line for TS and JS", () => {
  const source = [
    'import { rpc } from "@stellar/stellar-sdk";',
    'const server = new rpc.Server("https://example.invalid");',
    'server.getHealth("unexpected argument");',
  ].join("\n");
  for (const extension of ["mts", "mjs"]) {
    const results = check({ extension, line: 10, source });
    assert.deepEqual(
      results.map(({ code, line }) => [code, line]),
      [[2554, 12]],
    );
  }
});
