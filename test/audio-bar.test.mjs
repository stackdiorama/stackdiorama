import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { AudioBar } from "../dist/index.js";

const source = readFileSync(new URL("../src/AudioBar.tsx", import.meta.url), "utf8");

describe("AudioBar audit", () => {
  it("declares customizable, variant, size, children and attributes props", () => {
    for (const prop of [
      "color", "background", "gradient", "gradientFrom", "gradientTo", "radius",
      "variant", "progressVariant", "buttonVariant", "size", "buttonSize",
      "children", "attributes",
    ]) {
      assert.match(source, new RegExp(`\\b${prop}\\?:`), prop);
    }
  });

  it("declares the full audio and control event set", () => {
    for (const name of [
      "onTogglePlay", "onPlayPause", "onPlay", "onPause", "onPlaying", "onEnded",
      "onTimeUpdate", "onBuffering", "onBuffer", "onWaiting", "onCanPlay",
      "onCanPlayThrough", "onLoadedMetadata", "onLoadedData", "onDurationChange",
      "onProgress", "onStalled", "onSeeking", "onSeeked", "onRateChange",
      "onLoadStart", "onError", "onNext", "onPrevious", "onSeek", "onChange",
      "onSeekStart", "onSeekEnd", "onVolumeChange", "onVolume",
    ]) {
      assert.match(source, new RegExp(`${name}\\?:`), name);
    }
  });

  it("renders gradient, color, radius, size, attributes and children", () => {
    const html = renderToStaticMarkup(React.createElement(AudioBar, {
      title: "Song",
      gradient: true, gradientFrom: "#111111", gradientTo: "#222222",
      color: "#333333", radius: 6, size: "lg",
      attributes: { "data-testid": "bar", className: "extra", style: { opacity: 0.9 } },
    }, React.createElement("span", null, "extra-child")));
    assert.match(html, /linear-gradient\(135deg, #111111, #222222\)/);
    assert.match(html, /color:#333333/);
    assert.match(html, /border-radius:6px/);
    assert.match(html, /opacity:0.9/);
    assert.match(html, /data-testid="bar"/);
    assert.match(html, /stackdiorama-audio-bar[^"]*extra/);
    assert.match(html, /width:56px;height:56px/);
    assert.match(html, /extra-child/);
  });

  it("gradient off uses the solid background", () => {
    const html = renderToStaticMarkup(React.createElement(AudioBar, {
      title: "Song", gradient: false, background: "#444444",
      gradientFrom: "#111111", gradientTo: "#222222",
    }));
    assert.match(html, /background:#444444/);
    assert.doesNotMatch(html, /linear-gradient\(135deg/);
  });

  it("uses track src and artworkAlt, and renders next/previous", () => {
    const html = renderToStaticMarkup(React.createElement(AudioBar, {
      track: { title: "Song", artwork: "/a.jpg", artworkAlt: "Cover", src: "/song.ogg" },
      onNext() {}, onPrevious() {},
    }));
    assert.match(html, /<audio[^>]+src="\/song\.ogg"/);
    assert.match(html, /alt="Cover"/);
    assert.match(html, /aria-label="Next track"/);
    assert.match(html, /aria-label="Previous track"/);
  });
});
