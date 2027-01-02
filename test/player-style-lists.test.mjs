import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (name) => readFileSync(new URL(`../src/${name}`, import.meta.url), "utf8");
const equalizer = read("Equalizer.tsx");
const track = read("AudioTrackBar.tsx");
const progress = read("ProgressBar.tsx");
const player = read("Player.tsx");
const eqSliders = read("EqSliders.tsx");
const index = read("index.ts");

describe("player style lists and real-beat animation", () => {
  it("exports every equalizer variant and both modes", () => {
    for (const variant of ["bars", "mirror", "dots", "wave", "radial", "circular", "thunder", "ribbon", "particles"]) {
      assert.match(equalizer, new RegExp(`"${variant}"`));
    }
    assert.match(equalizer, /equalizerModes = \["animated", "stacked"\]/);
    assert.match(index, /equalizerVariants, equalizerModes/);
  });

  it("animated equalizer requires a real analyser and has no synthetic levels", () => {
    assert.match(equalizer, /stateRef\.current\.mode === "animated"/);
    assert.match(equalizer, /Boolean\(stateRef\.current\.analyser\)/);
    assert.doesNotMatch(equalizer, /synthesize moving|beatPulse|Math\.sin\(t \* 2\.6/);
  });

  it("static track peaks never pulse without an analyser", () => {
    assert.doesNotMatch(track, /const pulse|0\.86 \+ 0\.14 \* Math\.sin/);
    assert.match(track, /Boolean\(propsRef\.current\.analyser\)/);
  });

  it("exports all native progress and audio track variants", () => {
    assert.match(progress, /progressBarVariants = \[\.\.\.progressBarStyles, \.\.\.audioTrackBarStyles\]/);
    assert.match(index, /progressBarVariants/);
  });

  it("uses standard leading button sizes: sm 56, md 64, lg 72", () => {
    assert.match(player, /sizePixels[^=]*= \{ sm: 56, md: 64, lg: 72 \}/);
    assert.match(player, /: namedPlaySize;/);
    assert.match(player, /\? rawPlaySize : 64;/);
  });

  it("stacked FullPlayer side keeps the old 440px lyrics height", () => {
    assert.match(player, /h-\[27\.5rem\] min-\[56\.2501rem\]:h-auto/);
    assert.match(player, /grid-template-columns:minmax\(0,1\.02fr\)_minmax\(20rem,\.98fr\)/);
  });

  it("progress thunder and wave scale with real beat energy", () => {
    assert.match(progress, /\(7 \+ beat \* 43\)/);
    assert.match(progress, /\(6 \+ beat \* 16\)/);
    assert.match(track, /320 - x \* 320/);
  });

  it("EqSliders defaults match the old Space bands, step and four presets", () => {
    assert.match(eqSliders, /defaultEqBands = \["60 Hz", "250 Hz", "1 kHz", "4 kHz", "12 kHz"\]/);
    assert.match(eqSliders, /step = 0\.1/);
    assert.match(eqSliders, /\{ name: "Bass boost", values: \[8, 5, 0, -1, 0\] \}/);
    assert.match(eqSliders, /\{ name: "Rock", values: \[5, 2, -1, 3, 6\] \}/);
    assert.doesNotMatch(eqSliders, /Treble Boost|Dance/);
  });
});
