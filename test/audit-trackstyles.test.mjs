import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { TrackStyles } from "../dist/TrackStyles.js";

const tracks = [
  { id: "1", title: "Kawaranai", artist: "ORU", album: "First", duration: "3:34", plays: "1.2M", explicit: true },
  { id: "2", title: "Second Song", artist: "ORU", duration: "4:01", disabled: true },
];

describe("TrackStyles audit", () => {
  it("renders rows with variant, size, and state classes", () => {
    const html = renderToStaticMarkup(React.createElement(TrackStyles, {
      tracks, variant: "detailed", size: "lg", activeId: "1", playing: true, showLike: true,
    }));
    assert.match(html, /stackdiorama-track-styles--detailed/);
    assert.match(html, /stackdiorama-track-styles--lg/);
    assert.match(html, /stackdiorama-track-styles__row--detailed/);
    assert.match(html, /is-playing/);
    assert.match(html, /aria-label="Pause Kawaranai"/);
    assert.match(html, /1\.2M plays/);
    assert.match(html, /aria-disabled="true"/);
  });

  it("applies color, gradient, radius, className, style, attributes, children", () => {
    const html = renderToStaticMarkup(React.createElement(TrackStyles, {
      tracks, color: "#123456", gradient: true, gradientFrom: "#111111", gradientVia: "#222222",
      gradientTo: "#333333", radius: 20, className: "extra-class",
      style: { marginTop: 8 }, attributes: { id: "track-box", "data-kind": "demo" },
    }, React.createElement("span", null, "Footer note")));
    assert.match(html, /linear-gradient\(135deg, #111111, #222222, #333333\)/);
    assert.match(html, /border-radius:20px/);
    assert.match(html, /extra-class/);
    assert.match(html, /margin-top:8px/);
    assert.match(html, /id="track-box"/);
    assert.match(html, /data-kind="demo"/);
    assert.match(html, /Footer note/);
  });

  it("uses background when gradient is off and falls back for a bad variant", () => {
    const html = renderToStaticMarkup(React.createElement(TrackStyles, {
      tracks, background: "#abcdef", variant: "bogus", size: "sm",
    }));
    assert.match(html, /background:#abcdef/);
    assert.match(html, /stackdiorama-track-styles--row/);
    assert.match(html, /stackdiorama-track-styles--sm/);
  });

  it("renders the style picker and empty state", () => {
    const picker = renderToStaticMarkup(React.createElement(TrackStyles, {
      tracks, showStylePicker: true, header: "Tracks",
    }));
    assert.match(picker, /aria-label="Track row style"/);
    assert.match(picker, /aria-pressed="true"/);
    const empty = renderToStaticMarkup(React.createElement(TrackStyles, { tracks: [] }));
    assert.match(empty, /No tracks/);
  });
});
