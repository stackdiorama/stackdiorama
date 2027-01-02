import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { MiniPlayerBar } from "../dist/index.js";

const source = readFileSync(new URL("../src/Player.tsx", import.meta.url), "utf8");

describe("MiniPlayerBar customizable props and events", () => {
  it("applies color, gradient, radius, attributes and children to the root", () => {
    const html = renderToStaticMarkup(React.createElement(MiniPlayerBar, {
      title: "Song",
      artist: "ORU",
      artwork: "/cover.jpg",
      artworkAlt: "Cover art",
      color: "#123456",
      gradient: true,
      gradientFrom: "#111111",
      gradientTo: "#222222",
      radius: 7,
      attributes: { "data-testid": "mini", className: "extra-class" },
    }, React.createElement("span", null, "child-slot")));
    assert.match(html, /stackdiorama-player--mini/);
    assert.match(html, /color:#123456/);
    assert.match(html, /linear-gradient\(135deg, #111111, #222222\)/);
    assert.match(html, /border-radius:0\.4375rem/);
    assert.match(html, /data-testid="mini"/);
    assert.match(html, /extra-class/);
    assert.match(html, /alt="Cover art"/);
    assert.match(html, /child-slot/);
  });

  it("gradient off uses the solid background", () => {
    const html = renderToStaticMarkup(React.createElement(MiniPlayerBar, {
      title: "Song",
      gradient: false,
      gradientFrom: "#111111",
      gradientTo: "#222222",
      background: "#333333",
    }));
    assert.match(html, /background:#333333/);
    assert.doesNotMatch(html, /style="[^"]*linear-gradient\(135deg, #111111/);
  });

  it("renders prevIcon, volumeColor and size-scaled controls", () => {
    const html = renderToStaticMarkup(React.createElement(MiniPlayerBar, {
      title: "Song",
      size: "lg",
      buttonVariant: "outline",
      progressColor: "#445566",
      volumeColor: "#778899",
      showVolume: true,
      onPrevious() {},
      onNext() {},
      prevIcon: React.createElement("span", null, "prev-slot"),
      nextIcon: React.createElement("span", null, "next-slot"),
    }));
    assert.match(html, /prev-slot/);
    assert.match(html, /next-slot/);
    assert.match(html, /accent-color:#778899/);
    // lg play button is 4.5rem (72px); previous/next keep the 52px scaled controls.
    assert.match(html, /width:4\.5rem;height:4\.5rem/);
    assert.match(html, /width:3\.25rem;height:3\.25rem/);
  });

  it("wires progressColor to the track and exposes root onClick plus player events", () => {
    assert.match(source, /color=\{trackColor \?\? progressColor \?\? color/);
    assert.match(source, /attributes\?\.onClick\?\.\(event\); onClick\?\.\(event\)/);
    for (const name of [
      "onClick", "onPlayPause", "onPlay", "onPause", "onSeek", "onNext",
      "onPrevious", "onLike", "onEnded", "onTimeUpdate", "onVolumeChange",
      "progressColor", "volumeColor", "prevIcon", "artworkAlt",
    ]) {
      assert.match(source, new RegExp(`${name}\\?:`), name);
    }
  });
});
