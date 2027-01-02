import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { TrackList, TrackRow } from "../dist/TrackList.js";

const tracks = [
  { id: "a", title: "Kawaranai", artist: "ORU", duration: "3:46", genre: "Rock", format: "MP3", bitrate: 320 },
  { id: "b", title: "Second Song", artist: "ORU", duration: "4:01" },
];

function rowElement(props) {
  // TrackRow uses hooks (buffering transitions), so capture its element
  // from inside a harness render instead of calling it directly.
  let captured;
  function Harness() {
    captured = TrackRow({ track: tracks[0], ...props });
    return captured;
  }
  renderToStaticMarkup(React.createElement(Harness));
  return captured;
}

function clickRow(props) {
  const element = rowElement(props);
  element.props.onClick({ defaultPrevented: false });
}

function clickButton(props) {
  const element = rowElement(props);
  const button = React.Children.toArray(element.props.children)[0];
  button.props.onClick({ stopPropagation() {} });
}

describe("audit TrackList", () => {
  it("fires onSelect, onTrackChange, and onPlay for a new track", () => {
    const calls = [];
    clickRow({
      onSelect: (track) => calls.push(["select", track.id]),
      onTrackChange: (track) => calls.push(["change", track.id]),
      onPlay: (track) => calls.push(["play", track.id]),
      onPause: (track) => calls.push(["pause", track.id]),
    });
    assert.deepEqual(calls, [["select", "a"], ["change", "a"], ["play", "a"]]);
  });

  it("fires onPause without onTrackChange for the active playing track", () => {
    const calls = [];
    clickButton({
      active: true,
      playing: true,
      onSelect: (track) => calls.push(["select", track.id]),
      onTrackChange: (track) => calls.push(["change", track.id]),
      onPlay: (track) => calls.push(["play", track.id]),
      onPause: (track) => calls.push(["pause", track.id]),
    });
    assert.deepEqual(calls, [["select", "a"], ["pause", "a"]]);
  });

  it("passes the previous track to onTrackChange from TrackList", () => {
    const calls = [];
    const element = TrackList({
      tracks,
      activeId: "a",
      onTrackChange: (track, previous) => calls.push([track.id, previous?.id]),
    });
    const rows = React.Children.toArray(element.props.children);
    rows[1].props.onTrackChange(tracks[1]);
    assert.deepEqual(calls, [["b", "a"]]);
  });

  it("does not activate while loading and composes attributes.onClick", () => {
    const calls = [];
    clickRow({
      loading: true,
      onPlay: () => calls.push("play"),
      attributes: { onClick: () => calls.push("attributes") },
    });
    assert.deepEqual(calls, ["attributes"]);
    const html = renderToStaticMarkup(React.createElement(TrackRow, {
      track: tracks[0], loading: true, onPlay() {},
    }));
    assert.match(html, /disabled=""/);
    assert.match(html, /aria-label="Loading Kawaranai"/);
    assert.match(html, /stackdiorama-spinner/);
  });

  it("applies color, background, gradient, radius, className, style, and attributes", () => {
    const solid = renderToStaticMarkup(React.createElement(TrackRow, {
      track: tracks[0],
      color: "#123456",
      background: "#abcdef",
      radius: "4px",
      className: "my-row",
      attributes: { id: "row-a", "data-testid": "row", className: "attr-row" },
    }));
    assert.match(solid, /--stackdiorama-track-accent:#123456/);
    assert.match(solid, /background:#abcdef/);
    assert.match(solid, /border-radius:4px/);
    assert.match(solid, /my-row/);
    assert.match(solid, /attr-row/);
    assert.match(solid, /id="row-a"/);
    assert.match(solid, /data-testid="row"/);

    const gradient = renderToStaticMarkup(React.createElement(TrackList, {
      tracks,
      gradient: true,
      gradientFrom: "#111111",
      gradientTo: "#222222",
      className: "my-list",
      style: { maxWidth: 480 },
      attributes: { "data-testid": "list" },
    }, React.createElement("span", null, "list child")));
    assert.match(gradient, /stackdiorama-track-list/);
    assert.match(gradient, /linear-gradient\(120deg, #111111, #FF8A47 55%, #222222\)/);
    assert.match(gradient, /my-list/);
    assert.match(gradient, /max-width:480px/);
    assert.match(gradient, /data-testid="list"/);
    assert.match(gradient, /list child/);
  });

  it("supports variant and icon, with playIcon/pauseIcon winning per state", () => {
    for (const variant of ["default", "compact", "card", "plain"]) {
      const html = renderToStaticMarkup(React.createElement(TrackList, { tracks, variant }));
      assert.match(html, new RegExp(`stackdiorama-track-list--${variant}`), variant);
      assert.match(html, new RegExp(`stackdiorama-track--${variant}`), variant);
    }
    const compact = renderToStaticMarkup(React.createElement(TrackRow, {
      track: tracks[0], variant: "compact",
    }));
    assert.match(compact, /min-h-\[48px\]/);

    const icon = React.createElement("span", null, "custom-icon");
    const idle = renderToStaticMarkup(React.createElement(TrackRow, { track: tracks[0], icon }));
    assert.match(idle, /custom-icon/);
    const paused = renderToStaticMarkup(React.createElement(TrackRow, {
      track: tracks[0], icon, active: true, playing: true,
      pauseIcon: React.createElement("span", null, "pause-icon"),
    }));
    assert.match(paused, /pause-icon/);
    assert.doesNotMatch(paused, /custom-icon/);
  });

  it("never re-fires onPlay for the active playing row without onPause", () => {
    const calls = [];
    clickButton({
      active: true,
      playing: true,
      onPlay: (track) => calls.push(["play", track.id]),
    });
    assert.deepEqual(calls, []);
  });

  it("does not activate when an interactive child owns the click", () => {
    const calls = [];
    const element = rowElement({ onPlay: () => calls.push("play") });
    element.props.onClick({
      defaultPrevented: false,
      target: { closest: (selector) => (selector.includes("button") ? {} : null) },
    });
    assert.deepEqual(calls, []);
  });

  it("passes onBuffering and onBuffer through TrackList to every row", () => {
    const onBuffering = () => {};
    const onBuffer = () => {};
    const element = TrackList({ tracks, loadingId: "a", onBuffering, onBuffer });
    const rows = React.Children.toArray(element.props.children);
    assert.equal(rows[0].props.onBuffering, onBuffering);
    assert.equal(rows[0].props.onBuffer, onBuffer);
    assert.equal(rows[0].props.loading, true);
    assert.equal(rows[1].props.loading, false);
  });

  it("marks the active row and renders track metadata", () => {
    const html = renderToStaticMarkup(React.createElement(TrackList, {
      tracks, activeId: "a", playing: true,
    }, null));
    assert.match(html, /stackdiorama-track--active/);
    assert.match(html, /is-active/);
    assert.match(html, /aria-current="true"/);
    assert.match(html, /aria-label="Pause Kawaranai"/);
    assert.match(html, /Rock/);
    assert.match(html, /MP3 320 kbps/);
    assert.match(html, /3:46/);
  });
});
