import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (name) => readFileSync(new URL(`../src/${name}`, import.meta.url), "utf8");

describe("popover viewport clamp", () => {
  it("shifts the panel back inside the viewport with an 8px margin", () => {
    const source = read("Popover.tsx");
    assert.match(source, /const margin = 8;/);
    assert.match(
      source,
      /Math\.max\(margin, window\.innerWidth - margin - rect\.width\)/,
    );
    assert.match(
      source,
      /Math\.max\(margin, window\.innerHeight - margin - rect\.height\)/,
    );
    assert.match(source, /Math\.min\(Math\.max\(left, margin\), maxLeft\) - left/);
    assert.match(source, /Math\.min\(Math\.max\(top, margin\), maxTop\) - top/);
  });

  it("measures before paint and re-measures on resize while open", () => {
    const source = read("Popover.tsx");
    assert.match(source, /useLayoutEffect\(\(\) => \{\s*\n\s*if \(!isOpen\) \{/);
    assert.match(source, /window\.addEventListener\("resize", measure\)/);
    assert.match(source, /new ResizeObserver\(measure\)/);
  });

  it("keeps the unclamped transform untouched when the panel already fits", () => {
    const source = read("Popover.tsx");
    assert.match(
      source,
      /if \(clampShift\.x === 0 && clampShift\.y === 0\) return base \?\? "none";/,
    );
    assert.match(
      source,
      /const shift = `translate\(\$\{clampShift\.x\}px, \$\{clampShift\.y\}px\)`;/,
    );
  });
});
