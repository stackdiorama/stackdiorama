import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { AudioTrackBar } from "../dist/AudioTrackBar.js";
import { FullPlayer } from "../dist/Player.js";
import { Sidebar } from "../dist/Sidebar.js";

const read = (name) => readFileSync(new URL(`../src/${name}`, import.meta.url), "utf8");
const css = read("styles.css");
const player = read("Player.tsx");
const trackBar = read("AudioTrackBar.tsx");

describe("slice4 drag volume seek buffering sidebar dark rem events", () => {
  it("seek canvas drags without page scroll, grab cursor, preview then release", () => {
    const html = renderToStaticMarkup(React.createElement(AudioTrackBar, { value: 40 }));
    assert.match(html, /\[touch-action:none\]/);
    const disabled = renderToStaticMarkup(React.createElement(AudioTrackBar, { value: 40, disabled: true }));
    assert.match(disabled, /\[touch-action:pan-y\]/);
    assert.match(html, /cursor-grab/);
    assert.match(trackBar, /setPointerCapture/);
    assert.match(trackBar, /onSeekPreview\?\.\(toValue\(next\)\)/);
    assert.match(trackBar, /draggingRef\.current = false/);
  });

  it("volume is a native range, solid accent, surface thumb, no double event", () => {
    const html = renderToStaticMarkup(React.createElement(FullPlayer, {
      title: "Song", src: "/song.ogg", showVolume: true, volume: 70,
      volumeColor: "#147a6b", onVolumeChange() {},
    }));
    assert.match(html, /stackdiorama-player__volume-slider/);
    assert.match(html, /\[touch-action:none\]/);
    assert.match(html, /height:2\.25rem/);
    assert.match(html, /--stackdiorama-slider-from:#147a6b/);
    assert.doesNotMatch(player, /onInput=\{\(event\) => changeVolume/);
    assert.match(css, /\.stackdiorama-player__volume-slider::-webkit-slider-thumb \{[\s\S]*?width: 1\.25rem;\s+height: 1\.25rem;\s+border-radius: 50%;\s+margin-top: -0\.4375rem;\s+background: #fff;\s+border: 0\.125rem solid var\(--stackdiorama-slider-from/);
    assert.match(css, /volume-slider::-moz-range-thumb \{\s+width: 1\.25rem;/);
    assert.match(player, /calc\(0\.75rem \+ \(100% - 1\.5rem\)/);
    assert.match(read("AudioBar.tsx"), /calc\(0\.75rem \+ \(100% - 1\.5rem\)/);
    assert.doesNotMatch(css, /^\s*comment \./m);
    // Icon sizing rule stays a clean selector list.
    assert.match(css, /\.stackdiorama-accordion button svg,\s+\.stackdiorama-rating button svg \{/);
  });

  it("buffering only while playing and not ready, clears on canplay", () => {
    assert.match(player, /setBufferingState\(next && \(audioRef\.current\?\.readyState \?\? 0\) < 3, track, index\)/);
    for (const name of ["onLoadStart", "onWaiting", "onStalled"]) {
      assert.match(player, new RegExp(`${name}=\\{\\(event\\) => \\{ if \\(isPlaying && event\\.currentTarget\\.readyState < 3\\) setBufferingState\\(true\\)`), name);
    }
    assert.match(player, /onCanPlay=\{\(\) => \{ setBufferingState\(false\)/);
    assert.match(player, /onPlaying=\{\(\) => \{ setBufferingState\(false\)/);
  });

  it("sidebar schemes and dark follow the Space tokens, rem sizes", () => {
    const dark = renderToStaticMarkup(React.createElement(Sidebar, {
      brand: "Stackdio", colorScheme: "dark",
      nav: [{ label: "Home", href: "#home", active: true }],
    }));
    assert.match(dark, /data-color-scheme="dark"/);
    assert.match(css, /\[data-color-scheme="dark"\] \{\s+--stackdiorama-sb-bg: var\(--stackdiorama-slate\)/);
    assert.match(css, /@media \(prefers-color-scheme: dark\)/);
    assert.match(css, /color-scheme: light dark/);
    assert.doesNotMatch(player, /rounded-\[\d+px\]|max-\[\d+px\]/);
  });
});
