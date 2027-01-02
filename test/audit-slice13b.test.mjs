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
  const outfile = join(cacheDir, `stackdiorama-slice13b-${name}-${process.pid}.mjs`);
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

const { AudioTrackBar } = await load("AudioTrackBar");
const { Player } = await load("Player");
const { Sidebar } = await load("Sidebar");
const render = (component, props, children) =>
  renderToStaticMarkup(React.createElement(component, props, children));
const source = (name) => readFileSync(new URL(`src/${name}`, root), "utf8");

describe("audit slice 13b: drag seek volume buffering sidebar dark rem", () => {
  it("renders seek track and player art in rem at pixel equivalents", () => {
    const track = render(AudioTrackBar, { value: 40, showLabels: true });
    assert.match(track, /height:3\.5rem/);
    assert.match(track, /mt-\[0\.3125rem\]/);
    assert.match(track, /\[font-size:0\.71875rem\]/);
    assert.match(track, /\[touch-action:(pan-y|none)\]/); assert.match(track, /cursor-grab/);
    assert.doesNotMatch(track, /mt-\[5px\]|\[font-size:12px\]/);

    const player = render(Player, { title: "Song", artist: "Artist", variant: "full" });
    assert.match(player, /w-\[5\.25rem\] h-\[5\.25rem\] rounded-\[0\.6875rem\]/);
    assert.doesNotMatch(player, /w-\[84px\]/);
  });

  it("keeps drag preview separate from seek commit and volume live", () => {
    const track = source("AudioTrackBar.tsx");
    assert.match(track, /onSeekPreview\?\.\(toValue\(next\)\)/);
    assert.match(track, /draggingRef\.current = true/);
    assert.match(track, /setPointerCapture/);
    const player = source("Player.tsx");
    assert.match(player, /onSeekPreview=\{\(value\) => \{ setSeekPreview\(value\); onSeekPreview\?\.\(value\); \}\}/);
    assert.match(player, /stackdiorama-player__volume-slider/);
    assert.match(player, /--stackdiorama-slider-from/);
  });

  it("shows buffering spinner state and fires buffering events", () => {
    for (const name of ["Player.tsx", "AudioBar.tsx", "DynamicIsland.tsx"]) {
      const text = source(name);
      assert.match(text, /onBuffering\?\.\(next/, name);
      assert.match(text, /aria-busy=\{[^}]*buffering/, name);
      assert.match(text, /stackdiorama-spinner/, name);
      assert.match(text, /onWaiting=\{\([^)]*\) => \{ if \((isPlaying|playing)/, name);
    }
  });

  it("renders dark and custom sidebar schemes with events wired", () => {
    const dark = render(Sidebar, {
      colorScheme: "dark",
      collapsed: true,
      nav: [{ label: "Home", href: "/home", badge: "3", active: true }],
    });
    assert.match(dark, /data-color-scheme="dark"/);
    assert.match(dark, /is-collapsed/);
    assert.match(dark, /<em>3<\/em>/);
    assert.match(dark, /aria-label="Home"/);

    const custom = render(Sidebar, {
      colorScheme: "custom",
      customColor: "#147a6b",
      background: "#101418",
      color: "#ffffff",
      radius: "1rem",
      className: "mine",
      attributes: { id: "side", "data-testid": "sidebar" },
      nav: [{ label: "Home", href: "/home" }],
    });
    assert.match(custom, /data-color-scheme="custom"/);
    assert.match(custom, /--stackdiorama-sb-custom:#147a6b/);
    assert.match(custom, /id="side"/);
    assert.match(custom, /data-testid="sidebar"/);
    assert.match(custom, /mine/);

    const sidebar = source("Sidebar.tsx");
    assert.match(sidebar, /item\.onClick\?\.\(item, event\)/);
    assert.match(sidebar, /onNavigate\(href, item\)/);
    assert.match(sidebar, /onCategoryToggle\?\.\(label, expanded\)/);
    assert.match(sidebar, /onExpandedChange\?\.\(label, expanded\)/);
  });
});
