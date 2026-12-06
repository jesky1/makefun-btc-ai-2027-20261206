import { test } from "node:test";
import assert from "node:assert/strict";
import { LINE } from "./main.ts";

test("prediction is one line within 180 characters and names Bitcoin, AI, 2027", () => {
  assert.ok([...LINE].length >= 1 && [...LINE].length <= 180);
  assert.ok(!LINE.includes("\n"));
  assert.match(LINE, /2027/);
  assert.match(LINE, /Bitcoin/);
  assert.match(LINE, /AI agent/);
  console.log(LINE);
});
