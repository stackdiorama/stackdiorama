import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { AudioTrackBar, audioTrackBarStyleMeta, audioTrackBarStyles, normalizeAudioTrackBarStyle } from "../dist/AudioTrackBar.js";
const src = readFileSync(new URL("../src/AudioTrackBar.tsx", import.meta.url), "utf8");
const player = readFileSync(new URL("../src/Player.tsx", import.meta.url), "utf8");
describe("AudioTrackBar standard waveform default", () => {
  it("lists standard first among 21 styles with a clear name", () => {
    assert.equal(audioTrackBarStyles.length, 21);
    assert.equal(audioTrackBarStyles[0], "standard");
    assert.deepEqual(audioTrackBarStyleMeta.standard, ["Standard Waveform", "default tall rounded bars, grey with coral progress"]);
  });
  it("defaults and aliases resolve to standard", () => {
    assert.equal(normalizeAudioTrackBarStyle(undefined), "standard");
    assert.equal(normalizeAudioTrackBarStyle("default"), "standard");
    assert.equal(normalizeAudioTrackBarStyle("waveform"), "standard");
    assert.equal(normalizeAudioTrackBarStyle("bogus"), "standard");
    assert.match(renderToStaticMarkup(React.createElement(AudioTrackBar, { value: 12 })), /stackdiorama-audio-track--standard/);
    assert.match(player, /variant=\{trackStyle \?\? "standard"\}/);
  });
  it("draws grey tall rounded bars with solid coral progress", () => {
    assert.match(src, /standard: \["#FF5A5F", "#FF5A5F"\]/);
    assert.match(src, /rgba\(104,116,134,\$\{alpha\}\)/);
    assert.match(src, /Math\.min\(72, Math\.max\(28, W \/ 14\)\)/);
  });
  it("beat animation is opt-in by prop and requires a real analyser", () => {
    assert.match(src, /beatAnimated\?: boolean/);
    assert.match(src, /beatAnimation && Boolean\(propsRef\.current\.analyser\)/);
    assert.match(src, /analyserEnergy\(canvas, props\)/);
  });
});
