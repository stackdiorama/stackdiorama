import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (name) => readFileSync(new URL(`../src/${name}`, import.meta.url), "utf8");
const player = read("Player.tsx");
const island = read("DynamicIsland.tsx");
const equalizer = read("Equalizer.tsx");
const trackBar = read("AudioTrackBar.tsx");

describe("media session and waveform audit (agent 98)", () => {
  it("Player publishes to the OS only after playback first starts", () => {
    assert.match(player, /const \[sessionActive, setSessionActive\] = useState\(false\)/);
    assert.match(player, /mediaSession && sessionActive && Boolean\(audioSrc\)/);
    assert.match(player, /onPlay=\{\(\) => \{ setSessionActive\(true\);/);
  });

  it("Player rewinds the element when the current track is re-selected", () => {
    assert.match(player, /nextIndex === trackIndex && audioRef\.current\) audioRef\.current\.currentTime = 0/);
  });

  it("DynamicIsland exposes onPlaying/onStalled/onCanPlayThrough and gates its session", () => {
    for (const name of ["onPlaying", "onStalled", "onCanPlayThrough"]) {
      assert.match(island, new RegExp(`${name}\\?:`), name);
      assert.match(island, new RegExp(`${name}\\?\\.\\(\\)`), name);
    }
    assert.match(island, /!mediaSession \|\| !playsAudio \|\| !sessionActive/);
    assert.match(island, /Number\.isFinite\(duration\) && duration > 0/);
  });

  it("Equalizer does not draw before visibility is known or on hidden resize", () => {
    assert.match(equalizer, /let visible = typeof IntersectionObserver === "undefined"/);
    assert.match(equalizer, /!animating && visible && !document\.hidden/);
  });

  it("AudioTrackBar survives NaN peaks and a closed analyser", () => {
    assert.match(trackBar, /Number\.isFinite\(v\) \? Math\.max\(0, Math\.min\(1, v\)\) : 0/);
    assert.match(trackBar, /catch \{[\s\S]*?closed or detached analyser/);
  });
});
