import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { DashboardShell } from "../dist/DashboardShell.js";
import { ProgressBar } from "../dist/ProgressBar.js";

const src = (name) => readFileSync(new URL(`../src/${name}`, import.meta.url), "utf8");
const css = src("styles.css");
const theme = src("theme.css");

describe("audit all2 slice 15: drag, seek, volume, buffering, sidebar, dark, rem", () => {
  it("ProgressBar seek drag previews, commits on release, chains attributes", () => {
    const bar = src("ProgressBar.tsx");
    assert.match(bar, /onSeekStart\?: \(value: number\) => void;/);
    assert.match(bar, /onSeekPreview\?: \(value: number\) => void;/);
    assert.match(bar, /onSeekEnd\?: \(value: number\) => void;/);
    assert.equal(bar.match(/onSeekStart\?:/g).length, 1);
    assert.equal(bar.match(/const draggingRef = useRef\(false\);/g).length, 1);
    assert.match(bar, /attributes\?\.onPointerDown\?\.\(event/);
    assert.match(bar, /attributes\?\.onPointerMove\?\.\(event/);
    assert.match(bar, /attributes\?\.onKeyDown\?\.\(event/);
    assert.doesNotMatch(bar, /touchAction: seekable[^}]*"pan-y"/);
    const html = renderToStaticMarkup(React.createElement(ProgressBar, {
      value: 40, onSeek() {}, label: "Seek", color: "#123456", radius: 4,
      attributes: { "aria-label": "Custom seek", "data-testid": "seek" },
    }));
    assert.match(html, /aria-label="Custom seek"/);
    assert.match(html, /data-testid="seek"/);
    assert.match(html, /height:0\.625rem/);
    assert.match(html, /width:40%/);
  });

  it("EqSliders fires onChangeEnd once with the pending preset values", () => {
    const eq = src("EqSliders.tsx");
    assert.equal(eq.match(/onPointerCancel=\{endChange\}/g).length, 1);
    assert.match(eq, /if \(!dirtyRef\.current \|\| !pending\) return;/);
    assert.match(eq, /onChangeEnd\?\.\(pending\.values, pending\.preset\)/);
    assert.match(eq, /touchAction: "none"/);
  });

  it("DynamicIsland exposes load/seek events and reports buffering reset", () => {
    const island = src("DynamicIsland.tsx");
    for (const name of ["onLoadStart", "onSeeking", "onSeeked", "onBuffering", "onBuffer"]) {
      assert.match(island, new RegExp(`${name}\\?:`), name);
    }
    assert.match(island, /onLoadStart\?\.\(\)/);
    assert.match(island, /onSeeking\?\.\(event\.currentTarget\.currentTime\)/);
    assert.match(island, /onSeeked\?\.\(event\.currentTarget\.currentTime\)/);
    assert.match(island, /setBufferingState\(false\);\s*seekDragRef\.current = null;\s*setSeekPreview\(null\);/);
    assert.match(island, /buffering\s*\? <span className="stackdiorama-spinner/);
  });

  it("closed DashboardShell sidebar is icon-only with an accessible name", () => {
    const html = renderToStaticMarkup(React.createElement(DashboardShell, {
      expanded: false,
      nav: [{ label: "Analytics", href: "#a" }],
    }, "Body"));
    assert.match(html, /is-collapsed/);
    assert.match(html, /aria-label="Analytics"/);
    assert.match(html, /stackdiorama-shell__glyph[^>]*>A</);
    assert.match(css, /\.stackdiorama-shell\.is-collapsed \.stackdiorama-shell__sidebar nav a \{\s*gap: 0;\s*justify-content: center;/);
  });

  it("closed app sidebar stays icon-only on mobile widths", () => {
    assert.match(css, /@media \(max-width: 45rem\) \{[\s\S]*?\.stackdiorama-sidebar\.is-app\.is-collapsed \{\s*width: 4\.5rem;/);
    assert.match(css, /\.stackdiorama-sidebar\.is-app\.is-collapsed nav a span:not\(\.stackdiorama-sidebar__glyph\)[\s\S]*?display: none;/);
  });

  it("dark follows prefers-color-scheme and explicit light subtree wins", () => {
    assert.match(css, /@media \(prefers-color-scheme: dark\) \{\s*:root:not\(\[data-theme="light"\]\) \{/);
    assert.match(css, /\[data-theme="light"\] \{\s*color-scheme: light;/);
    assert.match(theme, /@media \(prefers-color-scheme: dark\)/);
    assert.match(theme, /\*:not\(\[data-theme="light"\], \[data-theme="light"\] \*/);
    assert.match(theme, /\[data-theme="dark"\], \[data-theme="dark"\] \*/);
  });

  it("media breakpoints and theme breakpoints use rem, not px", () => {
    assert.doesNotMatch(css, /@media \([a-z-]+: [0-9.]+px\)/);
    assert.match(css, /@media \(max-width: 45rem\)/);
    assert.match(theme, /--breakpoint-stackdiorama-md: 45rem;/);
    assert.doesNotMatch(theme, /--breakpoint-stackdiorama-[a-z]+: [0-9]+px;/);
    assert.match(css, /--stackdiorama-icon-md: 1\.25rem;/);
  });

  it("slider and volume fill follow the thumb centre", () => {
    assert.match(src("Slider.tsx"), /--fill" as string\]: `calc\(0\.75rem/);
    // Volume thumb is 1.5rem, so its centre offset is 0.75rem.
    assert.match(src("Player.tsx"), /--fill" as string\]: `calc\(0\.75rem \+ \(100% - 1\.5rem\)/);
    assert.match(src("AudioBar.tsx"), /--fill" as string\]: `calc\(0\.75rem \+ \(100% - 1\.5rem\)/);
    assert.doesNotMatch(src("Player.tsx"), /onInput=\{\(event\) => changeVolume/);
    assert.match(src("AudioBar.tsx"), /buffering\s*\? <span className="stackdiorama-spinner/);
  });
});
