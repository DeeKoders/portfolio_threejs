import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

test("project URLs are served by the app on Vercel", () => {
  const { rewrites } = JSON.parse(readFileSync("vercel.json", "utf8"));
  assert.deepEqual(rewrites, [{ source: "/projects/(.*)", destination: "/index.html" }]);
});
