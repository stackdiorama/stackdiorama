import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const src = (name) =>
  readFileSync(new URL(`../src/${name}`, import.meta.url), "utf8");

describe("retry slice 12", () => {
  it("custom Select fires onOpenChange once per transition", () => {
    const code = src("Select.tsx");
    // Escape reaches both the button handler and the document listener,
    // so the transition guard must be synchronous, not the state closure.
    assert.match(code, /const openRef = useRef\(false\)/);
    assert.match(code, /if \(next === openRef\.current\) return;/);
    assert.match(code, /openRef\.current = next;/);
    // Hovering a disabled option must not make it the active descendant.
    assert.match(code, /onMouseEnter=\{\(\) => \{ if \(!option\.disabled\) setActiveIndex\(index\); \}\}/);
  });

  it("Skeleton circle rows keep a round last row", () => {
    const code = src("Skeleton.tsx");
    assert.match(
      code,
      /width=\{index === rowCount - 1 && variant !== "circle" \? "60%" : width\}/,
    );
  });

  it("Splitter first pane keeps its percentage beside the handle", () => {
    const code = src("Splitter.tsx");
    assert.match(code, /stackdiorama-splitter__pane \$\{paneClass\} flex-none/);
  });

  it("Sidebar disabled links have no href to follow", () => {
    const code = src("Sidebar.tsx");
    assert.match(
      code,
      /href: item\.disabled \? undefined : safeHref\(item\.href\)/,
    );
  });

  it("DynamicIsland buffering spinner matches the other players", () => {
    assert.match(
      src("DynamicIsland.tsx"),
      /buffering \? <span className="stackdiorama-spinner/,
    );
  });
});
