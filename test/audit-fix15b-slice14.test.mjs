import assert from "node:assert/strict";
import { mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { buildSync } from "esbuild";

const root = new URL("../", import.meta.url);
const cacheDir = join(root.pathname, "node_modules", ".cache");
mkdirSync(cacheDir, { recursive: true });

async function load(name) {
  const outfile = join(cacheDir, `stackdiorama-fix15b14-${name}-${process.pid}.mjs`);
  buildSync({
    entryPoints: [new URL(`src/${name}.tsx`, root).pathname],
    bundle: true,
    format: "esm",
    platform: "node",
    external: ["react"],
    outfile,
    logLevel: "silent",
  });
  return import(pathToFileURL(outfile).href);
}

const { Sidebar } = await load("Sidebar");
const { Toast } = await load("Toast");
const { Drawer } = await load("Drawer");
const { Slider } = await load("Slider");
const { AudioBar } = await load("AudioBar");
const src = (name) => readFileSync(new URL(`src/${name}`, root), "utf8");
const render = (component, props, children) =>
  renderToStaticMarkup(React.createElement(component, props, children));

describe("fix15b slice 14: drag volume seek buffering sidebar dark rem events customizable", () => {
  it("buffering spinner follows readyState on seek/wait in every player", () => {
    for (const file of ["Player.tsx", "AudioBar.tsx", "DynamicIsland.tsx"]) {
      const code = src(file);
      assert.match(code, /onSeeking=\{\(event\) => \{ if \([^)]*readyState < 3\) setBufferingState\(true\)/, file);
      assert.match(code, /onSeeked=\{\(event\) => \{ if \(![^)]*readyState >= 3\) setBufferingState\(false\)/, file);
      assert.match(code, /onWaiting=\{\(event\) => \{ if \([^)]*readyState < 3\) setBufferingState\(true\)/, file);
      assert.match(code, /onBuffering/, file);
      assert.match(code, /stackdiorama-spinner/, file);
    }
  });

  it("volume and seek drag preview with fill ending at the thumb centre", () => {
    const slider = render(Slider, { value: 30, label: "Level", showValue: true });
    assert.match(slider, /--fill:calc\(0\.75rem \+ \(100% - 1\.5rem\) \* 0\.3\)/);
    assert.match(slider, /\[touch-action:none\]/);
    const bar = render(AudioBar, { title: "Song", volume: 40 });
    assert.match(bar, /--fill:calc\(0\.75rem \+ \(100% - 1\.5rem\) \* 0\.4\)/);
    assert.match(src("AudioBar.tsx"), /volumePreview \?\? volume/);
    assert.match(src("AudioBar.tsx"), /onSeekPreview=\{\(next\) => \{ setSeekPreview\(next\)/);
    assert.match(src("Player.tsx"), /const rawLevel = volumePreview \?\? volume/);
    assert.match(src("Player.tsx"), /onSeekPreview/);
    assert.match(render(AudioBar, { title: "Song", volume: Number.NaN }), /value="70"/);
    assert.match(render(AudioBar, { title: "Song", volume: 140 }), /\* 1\)/);
  });

  it("sidebar items, home, quick links and categories keep attributes, style and events", () => {
    const html = render(Sidebar, {
      colorScheme: "dark",
      customColor: "#123456",
      background: "#101418",
      color: "#eeeeee",
      radius: "0.5rem",
      home: {
        label: "Welcome", href: "#welcome", disabled: true,
        className: "home-extra", style: { opacity: 0.7 },
        attributes: { "data-testid": "home-link", className: "home-attr" },
      },
      quickLinks: [{
        label: "Install", href: "#install", className: "quick-extra",
        attributes: { "data-testid": "quick-link" },
      }],
      categories: [{
        label: "Media", defaultOpen: true, className: "cat-extra",
        style: { marginTop: "0.25rem" },
        attributes: { "data-testid": "category", className: "cat-attr" },
        items: [{
          label: "Player", href: "#player", active: true,
          className: "item-extra", style: { fontWeight: 700 },
          attributes: {
            "data-testid": "nav-item", className: "item-attr",
            style: { letterSpacing: "0.01em" }, title: "Open player",
          },
        }],
      }],
    });
    assert.match(html, /data-color-scheme="dark"/);
    assert.match(html, /--stackdiorama-sb-custom:#123456/);
    assert.match(html, /data-testid="home-link"[^>]*class="stackdiorama-sidebar__home is-disabled home-attr home-extra"/);
    assert.match(html, /aria-disabled="true"[^>]*tabindex="-1"|tabindex="-1"[^>]*aria-disabled="true"/);
    assert.match(html, /data-testid="quick-link"[^>]*quick-extra/);
    assert.match(html, /data-testid="category"[^>]*cat-attr cat-extra/);
    assert.match(html, /margin-top:0\.25rem/);
    assert.match(html, /data-testid="nav-item"[^>]*class="is-active item-attr item-extra"/);
    assert.match(html, /font-weight:700/);
    assert.match(html, /letter-spacing:0\.01em/);
    assert.match(html, /title="Open player"/);
    const code = src("Sidebar.tsx");
    assert.match(code, /item\.attributes\?\.onClick\?\.\(event\);\s*item\.onClick\?\.\(item, event\)/);
  });

  it("sidebar dark scheme, collapsed glyph and rem widths stay in CSS", () => {
    const css = src("styles.css");
    assert.match(css, /\.stackdiorama-sidebar\[data-color-scheme="dark"\] \{[^}]*--stackdiorama-sb-bg: var\(--stackdiorama-slate\)/);
    assert.match(css, /\.stackdiorama-sidebar\.is-app \{[^}]*width: 14\.5rem/);
    assert.match(css, /\.stackdiorama-sidebar\.is-app\.is-collapsed \{[^}]*width: 4\.5rem/);
    assert.match(css, /is-collapsed nav a span\.stackdiorama-sidebar__glyph/);
    assert.match(css, /@media \(prefers-color-scheme: dark\)/);
  });

  it("drawer and toast drag track one pointer, end on lost capture, use rem", () => {
    const drawer = render(Drawer, { open: true, title: "Menu", width: 320, onClose() {} }, "Body");
    assert.match(drawer, /width:20rem/);
    assert.match(drawer, /\[width:min\(16\.375rem,92vw\)\]/);
    const toast = render(Toast, { title: "Saved", onDismiss() {} });
    assert.match(toast, /gap-\[0\.6875rem\]/);
    assert.match(toast, /rounded-\[0\.6875rem\]/);
    assert.match(toast, /\[max-width:min\(22\.5rem,calc\(100vw_-_2rem\)\)\]/);
    assert.doesNotMatch(toast, /\[(?:padding|max-width|font-size|margin)[^\]]*\dpx/);
    for (const file of ["Drawer.tsx", "Toast.tsx"]) {
      const code = src(file);
      assert.match(code, /pointerId/, file);
      assert.match(code, /onLostPointerCapture/, file);
      assert.match(code, /event\.pointerType === "mouse" && event\.button !== 0/, file);
    }
    // End-of-swipe reads the ref value, not possibly stale state.
    assert.match(src("Toast.tsx"), /const x = state\.x;/);
  });
});
