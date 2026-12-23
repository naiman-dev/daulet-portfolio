import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
test("public metadata", () => {
  for (const file of ["logo.svg", "robots.txt", "sitemap.xml", "404.html"])
    assert.ok(fs.statSync("public/" + file).size);
});
test("both viewports for each case", () => {
  for (let i = 0; i < 3; i++)
    for (let type of ["desktop", "mobile"])
      assert.ok(fs.statSync("public/" + i + type + ".webp").size > 10000);
});
