import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { AudioTrackBar } from "../dist/AudioTrackBar.js";

const styles = readFileSync(new URL("../src/styles.css", import.meta.url), "utf8");
const player = readFileSync(new URL("../src/Player.tsx", import.meta.url), "utf8");

describe("Player touch drag seek without Tailwind", () => {
  it("styles.css owns touch-action for the audio track", () => {
    // Base track: vertical page scroll wins, taps still seek.
    assert.match(styles, /\.stackdiorama-audio-track \{\s*touch-action: pan-y;/);
    // Draggable track owns the whole gesture, so the browser cannot
    // take the drag over as a scroll and fire pointercancel mid-seek.
    assert.match(
      styles,
      /\.stackdiorama-audio-track\[data-draggable\]:not\(\[data-disabled\]\) \{\s*touch-action: none;/,
    );
  });

  it("rendered track carries the data attributes the CSS keys on", () => {
    const draggable = renderToStaticMarkup(React.createElement(AudioTrackBar, { value: 12 }));
    assert.match(draggable, /data-draggable="true"/);
    assert.doesNotMatch(draggable, /data-disabled/);

    const disabled = renderToStaticMarkup(
      React.createElement(AudioTrackBar, { value: 12, disabled: true }),
    );
    assert.match(disabled, /data-disabled="true"/);

    const tapOnly = renderToStaticMarkup(
      React.createElement(AudioTrackBar, { value: 12, draggable: false }),
    );
    assert.doesNotMatch(tapOnly, /data-draggable/);
  });

  it("seek before metadata is held and applied when duration is known", () => {
    assert.match(player, /pendingSeekRef = useRef<\{ src: string; percent: number \} \| null>\(null\)/);
    // changeSeek holds the percent instead of dropping it when the
    // element duration is still unknown.
    assert.match(player, /pendingSeekRef\.current = \{ src: audioSrc, percent: next \}/);
    // Applied from both metadata events, only for the same source.
    assert.match(player, /function applyPendingSeek\(audio: HTMLAudioElement\)/);
    assert.match(player, /if \(!pending \|\| pending\.src !== audioSrc\) return;/);
    assert.equal(player.match(/applyPendingSeek\(event\.currentTarget\)/g).length, 2);
    // A track change, stop, or a seek that lands clears the held seek
    // so it can never fire against the wrong track or position.
    assert.ok(player.match(/pendingSeekRef\.current = null;/g).length >= 4);
  });
});
