import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const src = (name) => readFileSync(new URL(`../src/${name}`, import.meta.url), "utf8");
const slice = [
  "Select.tsx",
  "Sidebar.tsx",
  "Skeleton.tsx",
  "Slider.tsx",
  "SortableList.tsx",
  "Spinner.tsx",
  "Splitter.tsx",
];

describe("slice 12 audit", () => {
  it("uses rem spacing, not px, across the slice", () => {
    for (const name of slice) {
      const code = src(name);
      assert.doesNotMatch(code, /(?:gap|p)-\[\d+(?:\.\d+)?px\]/, name);
      assert.doesNotMatch(code, /\[padding:[^\]]*px/, name);
    }
    assert.match(src("SortableList.tsx"), /0\.5rem 0\.625rem/);
  });

  it("Select selected row follows prefers-color-scheme, not only data-theme", () => {
    const code = src("Select.tsx");
    assert.doesNotMatch(code, /dark:\[background:#33222a\]/);
    assert.match(code, /color-mix\(in_srgb,var\(--stackdiorama-coral\)/);
    assert.match(code, /--stackdiorama-coral-text/);
  });

  it("theme tokens flip under prefers-color-scheme and spacing tokens are rem", () => {
    const css = src("styles.css");
    assert.match(css, /@media \(prefers-color-scheme: dark\)/);
    assert.match(css, /:root:not\(\[data-theme="light"\]\)/);
    assert.match(css, /--stackdiorama-space-4: 1rem/);
  });

  it("app sidebar closed state is a rem rail on mobile, open state capped", () => {
    const css = src("styles.css");
    const mobile = css.slice(css.indexOf("@media (max-width: 45rem)"));
    assert.match(mobile, /\.stackdiorama-sidebar\.is-app \{\s*width: min\(14\.5rem, 80vw\)/);
    assert.match(mobile, /\.stackdiorama-sidebar\.is-app\.is-collapsed \{\s*width: 4\.5rem/);
    assert.doesNotMatch(css, /is-app\.is-collapsed \{\s*width: (232px|14\.5rem)/);
  });

  it("slice sizes are rem and custom Select forwards consumer handlers", () => {
    for (const name of slice) {
      assert.doesNotMatch(src(name), /h-\[46px\]|max-\[720px\]|min-h-\[42px\]|w-\[5px\]/, name);
    }
    assert.match(src("Select.tsx"), /h-\[2\.875rem\]/);
    assert.match(src("Select.tsx"), /props\.onClick\?\.\(event as never\)/);
    assert.match(src("Select.tsx"), /props\.onKeyDown\?\.\(event as never\)/);
    assert.match(src("Skeleton.tsx"), /diameter = width \?\? height \?\? "1rem"/);
    assert.match(src("Spinner.tsx"), /"2\.375rem"/);
    assert.match(src("Spinner.tsx"), /"0\.25rem"/);
    assert.match(src("Splitter.tsx"), /height: "20rem"/);
    assert.match(src("SortableList.tsx"), /disabled \|\| item\.disabled \|\| !dragId/);
    assert.match(src("SortableList.tsx"), /target\.disabled/);
  });
});
