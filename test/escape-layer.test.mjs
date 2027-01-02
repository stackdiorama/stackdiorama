import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (name) => readFileSync(new URL(`../src/${name}`, import.meta.url), "utf8");

describe("escape layering", () => {
  it("lets only the topmost layer answer one Escape press", () => {
    const hook = read("overlayFocus.ts");
    assert.match(hook, /export function useEscapeLayer\(/);
    assert.match(hook, /stack\.push\(entry\)/);
    assert.match(hook, /stack\[stack\.length - 1\] !== entry/);
    assert.match(hook, /event\.preventDefault\(\);\s*\n\s*handlerRef\.current\(event\);/);
  });

  it("routes Select and Popover Escape through the shared layer stack", () => {
    assert.match(read("Select.tsx"), /useEscapeLayer\(open, \(\) => updateOpen\(false\)\)/);
    assert.match(read("Popover.tsx"), /useEscapeLayer\(isOpen && closeOnEscape,/);
    for (const file of ["Select.tsx", "Popover.tsx"]) {
      assert.doesNotMatch(read(file), /addEventListener\("keydown"/, file);
    }
  });

  it("consumes Escape on the open Select trigger so a surrounding modal survives", () => {
    assert.match(
      read("Select.tsx"),
      /event\.key === "Escape" && open\) \{\s*\n(?:.*\n)*?\s*event\.stopPropagation\(\);/,
    );
  });
});
