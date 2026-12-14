import test from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const files = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? files(path) : /\.jsx?$/.test(path) ? [path] : [];
  });

// A "./file" URL resolves against the page address, so on /projects/<slug> it breaks.
test("files in public/ are requested from the site root", () => {
  const relative = readdirSync("public").flatMap((entry) =>
    files("src").flatMap((file) =>
      readFileSync(file, "utf8")
        .split("\n")
        .filter((line) => !line.trimStart().startsWith("import ") && line.includes(`"./${entry}`))
        .map((line) => `${file}: ${line.trim()}`)
    )
  );
  assert.deepEqual(relative, []);
});
