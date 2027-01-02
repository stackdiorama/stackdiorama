import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { DashboardShell } from "../dist/DashboardShell.js";
import { designTokensTheme } from "../dist/Foundations.js";

const render = (component, props, children) =>
  renderToStaticMarkup(React.createElement(component, props, children));
const css = readFileSync(new URL("../src/styles.css", import.meta.url), "utf8");
const theme = readFileSync(new URL("../src/theme.css", import.meta.url), "utf8");

describe("inspection 8 sidebar and dark preference", () => {
  it("collapsed shell is icon-only: letter glyph without an icon, footer link icon-only", () => {
    const html = render(DashboardShell, {
      expanded: false,
      nav: [{ label: "Library", href: "/library" }],
      sidebarFooter: React.createElement("p", null, "Settings"),
    }, "Content");
    assert.match(html, /stackdiorama-shell__glyph[^>]*>L</);
    assert.match(html, /stackdiorama-shell__footer/);
    assert.match(css, /\.is-collapsed \.stackdiorama-shell__footer a\.stackdiorama-shell__link \{[^}]*justify-content: center;/s);
  });

  it("expanded shell does not invent a glyph for icon-less items", () => {
    const html = render(DashboardShell, {
      expanded: true,
      nav: [{ label: "Library", href: "/library" }],
    }, "Content");
    assert.doesNotMatch(html, /stackdiorama-shell__glyph/);
  });

  it("dark variant follows prefers-color-scheme but not into a light subtree", () => {
    assert.match(theme, /@media \(prefers-color-scheme: dark\)/);
    assert.match(theme, /:not\(\[data-theme="light"\], \[data-theme="light"\] \*/);
    assert.match(String(designTokensTheme), /prefers-color-scheme: dark/);
    assert.match(css, /\[data-theme="light"\] \{\s*color-scheme: light;/);
  });
});
