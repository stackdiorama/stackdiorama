import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { AudioBar, DynamicIsland, FullPlayer, MiniPlayer } from "../dist/index.js";

const playerSource = readFileSync(new URL("../src/Player.tsx", import.meta.url), "utf8");
const audioBarSource = readFileSync(new URL("../src/AudioBar.tsx", import.meta.url), "utf8");
const islandSource = readFileSync(new URL("../src/DynamicIsland.tsx", import.meta.url), "utf8");

describe("audio events", () => {
  it("Player exposes the full audio event set", () => {
    for (const name of [
      "onPlay", "onPause", "onPlaying", "onBuffering", "onBuffer", "onWaiting",
      "onCanPlay", "onCanPlayThrough", "onLoadedMetadata", "onLoadedData",
      "onDurationChange", "onProgress", "onError", "onStalled", "onSeeking",
      "onSeeked", "onRateChange", "onLoadStart", "onEnded", "onTimeUpdate",
      "onSeek", "onNext", "onPrevious", "onTrackChange", "onTrackSelect",
    ]) {
      assert.match(playerSource, new RegExp(`${name}\\?:`), name);
    }
    // Audio element forwards buffering/metadata/error to the callbacks.
    assert.match(playerSource, /onWaiting=\{\(event\) => \{ if \(isPlaying && event\.currentTarget\.readyState < 3\) setBufferingState\(true\); onWaiting\?\.\(currentTrack, trackIndex\)/);
    assert.match(playerSource, /onLoadedMetadata\?\.\(duration/);
    assert.match(playerSource, /onError\?\.\(event\.currentTarget\.error/);
  });

  it("FullPlayer and MiniPlayer render the audio element for src/tracks", () => {
    const full = renderToStaticMarkup(React.createElement(FullPlayer, {
      tracks: [{ title: "Song", src: "/song.ogg" }],
      onPlay() {}, onPause() {}, onBuffering() {}, onError() {},
    }));
    assert.match(full, /<audio[^>]+src="\/song\.ogg"/);
    const mini = renderToStaticMarkup(React.createElement(MiniPlayer, {
      title: "Song", src: "/mini.ogg",
    }));
    assert.match(mini, /<audio[^>]+src="\/mini\.ogg"/);
  });

  it("AudioBar exposes play/pause/next/previous and audio events", () => {
    for (const name of [
      "onPlay", "onPause", "onEnded", "onTimeUpdate", "onBuffering", "onBuffer",
      "onWaiting", "onCanPlay", "onLoadedMetadata", "onError", "onNext", "onPrevious",
    ]) {
      assert.match(audioBarSource, new RegExp(`${name}\\?:`), name);
    }
    const html = renderToStaticMarkup(React.createElement(AudioBar, {
      title: "Song", src: "/bar.ogg", onNext() {}, onPrevious() {},
    }));
    assert.match(html, /<audio[^>]+src="\/bar\.ogg"/);
    assert.match(html, /aria-label="Next track"/);
    assert.match(html, /aria-label="Previous track"/);
  });

  it("DynamicIsland exposes onPlay/onPause/onExpand/onCollapse", () => {
    for (const name of ["onPlay", "onPause", "onExpand", "onCollapse", "onPlayPause", "onToggle", "onClose"]) {
      assert.match(islandSource, new RegExp(`${name}\\?:`), name);
    }
    const html = renderToStaticMarkup(React.createElement(DynamicIsland, {
      state: "player", title: "Song", onPlay() {}, onPause() {},
    }));
    assert.match(html, /Song/);
  });
});
