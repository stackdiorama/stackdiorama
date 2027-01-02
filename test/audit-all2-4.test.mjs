import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { DashboardShell } from "../dist/DashboardShell.js";
import { Sidebar } from "../dist/Sidebar.js";

const src = (name) => readFileSync(new URL(`../src/${name}`, import.meta.url), "utf8");

describe("all2 slice 4 buffering cleanup and icon-only brand", () => {
  it("collapsed shell keeps a brand glyph and renders without nav", () => {
    const html = renderToStaticMarkup(
      React.createElement(DashboardShell, { brand: "Stackdio", expanded: false }, "Body"),
    );
    assert.match(html, /stackdiorama-shell__glyph[^>]*>S</);
    assert.match(html, /is-collapsed/);
    const iconBrand = renderToStaticMarkup(
      React.createElement(
        DashboardShell,
        {
          brand: React.createElement(
            React.Fragment,
            null,
            React.createElement("svg", { "aria-hidden": "true" }),
            React.createElement("span", null, "Stackdio"),
          ),
          expanded: false,
          nav: [{ label: "Home", href: "#home" }],
        },
        "Body",
      ),
    );
    // The icon is a direct brand child, not inside the hidden text span.
    assert.match(iconBrand, /stackdiorama-shell__brand"><svg/);
    assert.match(iconBrand, /stackdiorama-shell__glyph[^>]*>H</);
    assert.match(iconBrand, /aria-label="Home"/);
  });

  it("collapsed sidebar keeps a brand glyph, labels hidden by CSS", () => {
    const html = renderToStaticMarkup(
      React.createElement(Sidebar, {
        brand: "Stackdio",
        collapsed: true,
        nav: [{ label: "Dashboard", href: "#d", badge: "12" }],
      }),
    );
    assert.match(html, /stackdiorama-sidebar__brand"><span class="stackdiorama-sidebar__glyph"[^>]*>S</);
    const css = src("styles.css");
    assert.match(css, /\.stackdiorama-sidebar__brand span\.stackdiorama-sidebar__glyph/);
    assert.match(css, /brand span:not\(\.stackdiorama-sidebar__glyph\)/);
  });

  it("buffering clears when the audio element unmounts or play is refused", () => {
    assert.match(src("Player.tsx"), /if \(!isOpen \|\| !audioSrc\) \{ setBufferingState\(false\); return; \}/);
    assert.match(src("Player.tsx"), /NotSupportedError"\)\) \{\s*setBufferingState\(false\);/);
    assert.match(src("AudioBar.tsx"), /if \(!src\) \{ setBufferingState\(false\); return; \}/);
    assert.match(src("DynamicIsland.tsx"), /if \(!playsAudio\) setBufferingState\(false\);/);
  });

  it("explicit light theme wins over device dark", () => {
    const css = src("styles.css");
    assert.match(css, /\[data-theme="light"\] \{\s*color-scheme: light;/);
    assert.match(css, /@media \(prefers-color-scheme: dark\)/);
  });
});
