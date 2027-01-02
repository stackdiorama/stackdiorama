import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const read = (name) => readFileSync(new URL(`../src/${name}`, import.meta.url), "utf8");
describe("retry 7 slice 7 guards", () => {
  it("empty accept rules accept, limits are floored and finite-checked", () => {
    const src = read("FileUpload.tsx");
    assert.match(src, /if \(rules\.length === 0\) return true;/);
    assert.match(src, /Math\.max\(0, Math\.floor\(maxFiles\)\)/);
    assert.match(src, /Number\.isFinite\(minSize\)/);
    assert.match(src, /Number\.isFinite\(maxSize\)/);
  });
  it("retry does not start a second upload while uploading", () => {
    assert.match(read("FileUpload.tsx"), /if \(current\?\.status === "uploading"\) return;/);
  });
  it("Icon box, glyph and pace reject non-finite or non-positive numbers", () => {
    const src = read("Icon.tsx");
    assert.match(src, /!Number\.isFinite\(value\) \|\| value <= 0/);
    assert.match(src, /Number\.isFinite\(speed\) && speed > 0/);
    assert.match(src, /Number\.isFinite\(size\) && size > 0/);
  });
  it("IconButton numeric size falls back to 44 when invalid", () => {
    assert.match(read("IconButton.tsx"), /Number\.isFinite\(size\) && size > 0\s*\? size\s*: 44/);
  });
});
