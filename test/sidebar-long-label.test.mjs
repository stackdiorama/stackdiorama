import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const css = readFileSync(new URL("../src/styles.css", import.meta.url), "utf8");

// Long nav labels used to size the implicit grid column to their full
// nowrap width, pushing badges and counts past the clipped sidebar edge.
describe("sidebar long labels", () => {
  it("pins sidebar and shell nav grids to the sidebar width", () => {
    for (const selector of [
      ".stackdiorama-sidebar nav",
      ".stackdiorama-shell__sidebar nav",
      ".stackdiorama-sidebar nav.stackdiorama-sidebar__categories",
      ".stackdiorama-sidebar__items",
      ".stackdiorama-sidebar__item-wrap",
    ]) {
      const escaped = selector.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      assert.match(
        css,
        new RegExp(`${escaped} \\{[^}]*grid-template-columns: minmax\\(0, 1fr\\);`),
        selector,
      );
    }
  });

  it("lets labels shrink with an ellipsis so badges stay visible", () => {
    assert.match(
      css,
      /\.stackdiorama-sidebar\.is-app nav a > span:not\(\.stackdiorama-sidebar__glyph\),[\s\S]*?min-width: 0;[\s\S]*?text-overflow: ellipsis;/,
    );
    assert.match(
      css,
      /\.stackdiorama-sidebar__items a span \{\s*min-width: 0;/,
    );
    assert.match(
      css,
      /\.stackdiorama-sidebar__category-toggle span \{\s*min-width: 0;/,
    );
    assert.match(
      css,
      /\.stackdiorama-shell__label \{\s*min-width: 0;[\s\S]*?text-overflow: ellipsis;/,
    );
  });
});
