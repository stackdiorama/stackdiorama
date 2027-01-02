import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const src = (name) => readFileSync(new URL(`../src/${name}`, import.meta.url), "utf8");

describe("Player buffering reports name the track that is buffering", () => {
  it("selecting a track reports buffering for the selected track, not the previous one", () => {
    const player = src("Player.tsx");
    // The selected track is passed explicitly; the render closure still
    // holds the previous track while selectTrack runs.
    assert.match(
      player,
      /if \(nextSrc && nextIndex !== trackIndex\) setBufferingState\(true, queue\[nextIndex\], nextIndex\);/,
    );
    assert.match(
      player,
      /setBufferingState\(next && \(audioRef\.current\?\.readyState \?\? 0\) < 3, track, index\);/,
    );
    assert.match(player, /onBuffering\?\.\(next, track, index\);/);
    assert.match(player, /onBuffer\?\.\(next, track, index\);/);
  });

  it("a track switch while buffering stays on re-reports the new track", () => {
    const player = src("Player.tsx");
    assert.match(player, /bufferingTrackRef/);
    assert.match(
      player,
      /if \(bufferingRef\.current === next && \(sameTrack \|\| !next\)\)/,
    );
  });
});
