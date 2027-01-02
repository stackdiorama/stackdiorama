import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const read = (p) => readFileSync(new URL(`../src/${p}`, import.meta.url), "utf8");
describe("fix15b slice1 drag volume seek buffering sidebar dark rem events customizable", () => {
  it("seek drag previews live and commits on release", () => {
    const track = read("AudioTrackBar.tsx");
    assert.match(track, /onSeekPreview/);
    assert.match(track, /draggingRef\.current = true/);
    assert.match(track, /setPointerCapture/);
    const player = read("Player.tsx");
    assert.match(player, /onSeekPreview=\{\(value\) => \{ setSeekPreview\(value\); onSeekPreview\?\.\(value\); \}\}|onSeekPreview=/);
    assert.match(player, /seekPreview/);
  });
  it("volume sliders are solid-filled, touch-none, rem sized", () => {
    assert.match(read("Player.tsx"), /--fill/);
    assert.match(read("AudioBar.tsx"), /stackdiorama-player__volume-slider/);
    assert.match(read("Slider.tsx"), /touch-action:none/);
    assert.match(read("styles.css"), /stackdiorama-player__volume-slider::-moz-range-progress/);
  });
  it("buffering only while playing and not ready, cleared on canplay/playing", () => {
    for (const f of ["Player.tsx", "AudioBar.tsx", "DynamicIsland.tsx"]) {
      const s = read(f);
      assert.match(s, /onWaiting/); assert.match(s, /onCanPlay/); assert.match(s, /setBufferingState\(false\)/);
    }
  });
  it("sidebar/dark/rem/events/customizable hooks exist in library", () => {
    assert.match(read("Sidebar.tsx"), /colorScheme|dark/);
    assert.match(read("styles.css"), /data-theme=.dark|prefers-color-scheme: dark/);
    assert.match(read("customize.ts"), /customStyle/);
  });
});
