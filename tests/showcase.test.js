import test from "node:test";
import assert from "node:assert/strict";
import { readdirSync, statSync } from "node:fs";
import { basename, dirname, join } from "node:path";
import { showcase, findProject } from "../src/constants/showcase.js";

test("the showcase projects exist in order", () => {
  assert.deepEqual(showcase.map((p) => p.slug), ["sprintyard", "kharcha-warcha", "restaurant-pos", "gym-manager", "cookpit", "labreceipt"]);
});

test("unknown slug finds nothing", () => {
  assert.equal(findProject("nope"), undefined);
  assert.equal(findProject("cookpit").name, "Cookpit");
});

test("every page section is filled", () => {
  for (const p of showcase) {
    for (const key of ["name", "platform", "tagline", "summary", "overview"]) assert.ok(p[key], `${p.slug}.${key}`);
    assert.equal(p.features.length, 6);
    assert.equal(p.gallery.length, 6);
    assert.equal(p.underTheHood.length, 4);
    for (const i of [p.hero, ...p.gallery]) assert.ok(i.alt && i.caption, i.src);
  }
});

// Exact-name lookup: Vercel is case-sensitive, macOS is not.
test("every referenced file exists with matching case", () => {
  for (const p of showcase) {
    for (const url of [p.pdf, p.hero.src, ...p.gallery.map((i) => i.src)]) {
      assert.ok(url.startsWith(`/showcase/${p.slug}/`), url);
      const file = join("public", url);
      assert.ok(readdirSync(dirname(file)).includes(basename(file)), url);
      assert.ok(statSync(file).size > 10_000, url);
    }
  }
});
