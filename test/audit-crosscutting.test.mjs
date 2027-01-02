import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { DashboardShell } from "../dist/DashboardShell.js";

const read = (name) =>
  readFileSync(new URL(`../src/${name}`, import.meta.url), "utf8");
const shell = read("DashboardShell.tsx");
const equalizer = read("Equalizer.tsx");
const trackBar = read("AudioTrackBar.tsx");
const css = read("styles.css");

describe("cross-cutting: sidebar, theme, movement", () => {
  it("DashboardShell is closed by default on mobile widths only", () => {
    assert.match(shell, /window\.matchMedia\("\(max-width: 45rem\)"\)\.matches/);
    assert.match(shell, /defaultExpanded \?\?/);
    assert.doesNotMatch(shell, /defaultExpanded = true/);
    // Server render (no window) keeps the expanded desktop default.
    const html = renderToStaticMarkup(
      React.createElement(DashboardShell, {
        nav: [{ label: "Home", href: "#home" }],
      }, "Body"),
    );
    assert.match(html, /data-expanded="true"/);
    // An explicit default still wins on every width.
    const closed = renderToStaticMarkup(
      React.createElement(DashboardShell, {
        nav: [{ label: "Home", href: "#home" }],
        defaultExpanded: false,
      }, "Body"),
    );
    assert.match(closed, /data-expanded="false"/);
  });

  it("dark accents follow prefers-color-scheme without data-theme", () => {
    for (const selector of [
      ".stackdiorama-button--soft",
      ".stackdiorama-icon-btn[aria-pressed=\"true\"]",
      ".stackdiorama-hero",
      ".stackdiorama-bottom-nav a.is-active",
    ]) {
      const media = new RegExp(
        `@media \\(prefers-color-scheme: dark\\) \\{[\\s\\S]*?:root:not\\(\\[data-theme="light"\\]\\)[^}]*${selector.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`,
      );
      assert.match(css, media, selector);
    }
    assert.match(css, /--stackdiorama-space-4: 1rem/);
  });

  it("playing equalizer and waveform move only with a real analyser", () => {
    assert.match(equalizer, /real beat only/);
    assert.doesNotMatch(
      equalizer,
      /shouldAnimate[\s\S]{0,200}!!stateRef\.current\.analyser/,
    );
    assert.match(trackBar, /Only a live analyser animates/);
    assert.match(trackBar, /propsRef\.current\.playing && beatAnimation && Boolean\(propsRef\.current\.analyser\)/);
    assert.match(
      trackBar,
      /const live = propsRef\.current\.playing && beatAnimation && Boolean\(propsRef\.current\.analyser\) && !reduced;/,
    );
  });
});
