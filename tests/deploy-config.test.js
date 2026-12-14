import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";

test("Vercel builds on a supported Node version", () => {
  const { engines } = JSON.parse(readFileSync("package.json", "utf8"));
  assert.equal(engines?.node, "26.x");
});

// react-tilt still declares React 16, so a plain "npm install" refuses React 18.
test("a fresh install tolerates the react-tilt peer conflict", () => {
  assert.ok(existsSync(".npmrc"));
  assert.match(readFileSync(".npmrc", "utf8"), /^legacy-peer-deps=true$/m);
});
