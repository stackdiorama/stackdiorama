import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { DeviceFrameWatch } from "../dist/DeviceFrame.js";
import { TrackStyles, trackRowStyles, trackStylePickerStyles } from "../dist/TrackStyles.js";

const read = (name) => readFileSync(new URL(`../src/${name}`, import.meta.url), "utf8");
const tracks = [
  { id: "1", title: "Kawaranai Rizumu", artist: "ORU", duration: "3:46", artwork: "a.webp" },
  { id: "2", title: "Garasu no Tou", artist: "ORU", duration: "3:01", artwork: "b.webp" },
];

describe("audit95 slice D", () => {
  it("watch face matches the Space: rings, full-width artwork, prev/play/next", () => {
    const html = renderToStaticMarkup(React.createElement(DeviceFrameWatch, {
      track: tracks[0], onTogglePlay() {}, onPrevious() {}, onNext() {},
    }));
    assert.match(html, /stackdiorama-device__rings/);
    assert.match(html, /width:100%;height:36px/);
    assert.match(html, /aria-label="Previous track"/);
    assert.match(html, /aria-label="Play"/);
    assert.match(html, /aria-label="Next track"/);
    assert.ok(html.indexOf("THU 31 DEC") < html.indexOf("11:15") || html.indexOf("Thu 31 Dec") < html.indexOf("11:15"));
  });

  it("AiChatBox controlled draft, IME enter, external stop, inert closed panel", () => {
    const source = read("AiChatBox.tsx");
    assert.match(source, /if \(value === undefined\) setDraft\(next\)/);
    assert.match(source, /!event\.nativeEvent\.isComposing/);
    assert.match(source, /if \(phase === "idle"\) return;/);
    assert.match(source, /inert: true/);
  });

  it("Messenger search matches preview and message text", () => {
    const source = read("Messenger.tsx");
    assert.match(source, /previewOf\(item\)\.toLowerCase\(\)\.includes\(needle\)/);
    assert.match(source, /item\.messages\.some/);
  });

  it("AudioBar publishes a media session after playback starts", () => {
    const source = read("AudioBar.tsx");
    assert.match(source, /mediaSession = true/);
    assert.match(source, /new MediaMetadata/);
    assert.match(source, /setSessionActive\(true\)/);
    assert.match(source, /"seekto"/);
  });

  it("TrackStyles offers the twelve Space row styles with viz and radio badge", () => {
    assert.equal(trackStylePickerStyles.length, 12);
    for (const style of trackStylePickerStyles) assert.ok(trackRowStyles.includes(style), style);
    const thunder = renderToStaticMarkup(React.createElement(TrackStyles, {
      tracks, variant: "thunder", activeId: "1", playing: true, progress: 50,
    }));
    assert.match(thunder, /stackdiorama-track-styles__viz/);
    assert.match(thunder, /class="done"/);
    const radio = renderToStaticMarkup(React.createElement(TrackStyles, {
      tracks, variant: "radio-row", activeId: "1", playing: true,
    }));
    assert.match(radio, /ON AIR/);
    const loading = renderToStaticMarkup(React.createElement(TrackStyles, {
      tracks, variant: "radio-row", activeId: "1", loadingId: "1",
    }));
    assert.match(loading, /LOADING/);
    const picker = renderToStaticMarkup(React.createElement(TrackStyles, {
      tracks, showStylePicker: true,
    }));
    for (const label of ["Thunder", "Laser", "Dot", "Cubic", "Particle", "Waveform", "Comfortable", "Radio Row"]) {
      assert.match(picker, new RegExp(label), label);
    }
  });
});
