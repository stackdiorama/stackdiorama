import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { DashboardShell } from "../dist/DashboardShell.js";
import { designTokensTheme } from "../dist/Foundations.js";

const src = (name) => readFileSync(new URL(`../src/${name}`, import.meta.url), "utf8");

describe("collapsed shell, dark island, and disabled drag", () => {
  it("collapsed brand glyph is not hidden by the brand label rule", () => {
    const html = renderToStaticMarkup(React.createElement(DashboardShell, {
      brand: "Stackdio",
      expanded: false,
      nav: [{ label: "Library", href: "/library" }],
      sidebarFooter: React.createElement("p", null, "Settings"),
    }, "Content"));
    assert.match(html, /stackdiorama-shell__glyph[^>]*>S</);
    assert.match(html, /<div class="stackdiorama-shell__footer"><p>Settings<\/p><\/div>/);
    assert.match(
      src("styles.css"),
      /\.is-collapsed \.stackdiorama-shell__brand > span:not\(\.stackdiorama-shell__glyph\)/,
    );
  });

  it("exported dark variant stops at a light island, like theme.css", () => {
    const lightIsland = '[data-theme="dark"] *:not([data-theme="light"], [data-theme="light"] *)';
    assert.ok(String(designTokensTheme).includes(lightIsland));
    assert.ok(src("theme.css").includes(lightIsland));
  });

  it("disabling mid-drag ends the gesture instead of sticking the preview", () => {
    const track = src("AudioTrackBar.tsx");
    assert.equal(track.match(/if \(disabled\) \{ cancelDrag\(event\); return; \}/g)?.length, 2);
    assert.match(track, /function cancelDrag\(event: PointerEvent<HTMLCanvasElement>\) \{/);
    assert.match(track, /onSeekEnd\?\.\(toValue\(previewRef\.current\)\)/);
  });
});
