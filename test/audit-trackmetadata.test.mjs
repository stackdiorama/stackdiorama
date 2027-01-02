import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { TrackMetadata, formatTrackDuration } from "../dist/TrackMetadata.js";

const render = (props, children) =>
  renderToStaticMarkup(React.createElement(TrackMetadata, props, children));

describe("audit: TrackMetadata", () => {
  it("renders track data, formatted duration, artwork and children by default", () => {
    const html = render(
      {
        track: { title: "Song", artist: "Artist", album: "Album", duration: 225, format: "FLAC", artwork: "/a.jpg" },
        rows: [{ label: "ISRC", value: "ABC123" }],
        className: "extra-class",
      },
      React.createElement("p", null, "Notes"),
    );
    assert.match(html, /stackdiorama-track-metadata--card/);
    assert.match(html, /stackdiorama-track-metadata--size-md/);
    assert.match(html, /data-variant="card"/);
    assert.match(html, /data-size="md"/);
    assert.match(html, /aria-label="Track metadata for Song"/);
    assert.match(html, /extra-class/);
    assert.match(html, /src="\/a\.jpg" alt="Artwork for Song"/);
    assert.match(html, /width:96px;height:96px;border-radius:10px/);
    assert.match(html, /Artist - Album/);
    assert.match(html, />3:45</);
    assert.match(html, />FLAC</);
    assert.match(html, />ABC123</);
    assert.match(html, />Notes</);
    assert.match(html, /border-radius:14px;padding:16px;gap:16px/);
  });

  it("individual fields override the track object and album shows without artist", () => {
    const html = render({ track: { title: "Old", album: "Only Album" }, title: "New" });
    assert.match(html, /Track metadata for New/);
    assert.match(html, /stackdiorama-track-metadata__subtitle[^>]*>Only Album</);
    assert.doesNotMatch(html, />Old</);
  });

  it("applies color, background, gradient, radius and lets style win", () => {
    const gradient = render({
      title: "Song", color: "#111111", background: "#222222",
      gradient: true, gradientFrom: "#333333", gradientTo: "#444444", radius: 4,
    });
    assert.match(gradient, /background:linear-gradient\(135deg, #333333, #444444\)/);
    assert.match(gradient, /color:#111111/);
    assert.match(gradient, /border-radius:4px/);

    const styled = render({
      title: "Song", background: "#222222", radius: 4,
      style: { background: "#555555", borderRadius: 9 },
    });
    assert.match(styled, /background:#555555/);
    assert.match(styled, /border-radius:9px/);
  });

  it("attributes supply aria-label, data hooks, class and style, props win over them", () => {
    const html = render({
      title: "Song",
      attributes: {
        "aria-label": "Custom label",
        "data-variant": "custom",
        "data-testid": "meta",
        className: "from-attributes",
        style: { borderRadius: 3, padding: 5 },
      },
    });
    assert.match(html, /aria-label="Custom label"/);
    assert.match(html, /data-variant="custom"/);
    assert.match(html, /data-testid="meta"/);
    assert.match(html, /from-attributes/);
    assert.match(html, /border-radius:3px;padding:5px/);

    const overridden = render({
      title: "Song", radius: 7,
      attributes: { style: { borderRadius: 3 } },
    });
    assert.match(overridden, /border-radius:7px/);
  });

  it("variant and size change layout, surface and scale", () => {
    const compact = render({ title: "Song", variant: "compact", size: "lg" });
    assert.match(compact, /stackdiorama-track-metadata--compact/);
    assert.match(compact, /width:56px;height:56px/);
    assert.match(compact, /padding:10px;gap:10px/);

    const stacked = render({ title: "Song", variant: "stacked", size: "sm", artwork: "/a.jpg" });
    assert.match(stacked, /flex-col/);
    assert.match(stacked, /width:100%;height:96px/);
    assert.match(stacked, /padding:12px;gap:12px/);

    const plain = render({ title: "Song", variant: "plain", size: "lg" });
    assert.match(plain, /background:transparent/);
    assert.match(plain, /border:none/);
    assert.match(plain, /padding:0;gap:20px/);
    assert.match(plain, /width:128px;height:128px/);

    const plainBackground = render({ title: "Song", variant: "plain", background: "#123456" });
    assert.match(plainBackground, /background:#123456/);
  });

  it("icon replaces the placeholder, null empties it, artworkRadius applies", () => {
    const custom = render({ title: "Song", icon: React.createElement("span", null, "ICON"), artworkRadius: 22 });
    assert.match(custom, />ICON</);
    assert.match(custom, /border-radius:22px/);

    const empty = render({ title: "Song", icon: null });
    assert.doesNotMatch(empty, /<svg/);

    const hidden = render({ title: "Song", showArtwork: false });
    assert.doesNotMatch(hidden, /stackdiorama-track-metadata__artwork/);
  });

  it("wires root, artwork and row events, with keyboard row activation", () => {
    const calls = [];
    const element = TrackMetadata({
      title: "Song",
      artwork: "/a.jpg",
      rows: [{ label: "Genre", value: "Rock" }],
      onClick: () => calls.push("root"),
      onMouseEnter: () => calls.push("enter"),
      onMouseLeave: () => calls.push("leave"),
      onArtworkClick: () => calls.push("artwork"),
      onRowClick: (row, index) => calls.push(`row:${row.label}:${index}`),
    });
    element.props.onClick({});
    element.props.onMouseEnter({});
    element.props.onMouseLeave({});
    const [artwork, body] = element.props.children;
    assert.equal(artwork.type, "button");
    assert.equal(artwork.props.type, "button");
    assert.equal(artwork.props["aria-label"], "Artwork for Song");
    artwork.props.onClick({});
    const rows = body.props.children[2].props.children;
    const genre = rows[rows.length - 1];
    assert.equal(genre.props.role, "button");
    assert.equal(genre.props.tabIndex, 0);
    genre.props.onClick({});
    let prevented = false;
    genre.props.onKeyDown({ key: "Enter", preventDefault: () => { prevented = true; } });
    genre.props.onKeyDown({ key: "x", preventDefault: () => { prevented = false; } });
    assert.equal(prevented, true);
    assert.deepEqual(calls, ["root", "enter", "leave", "artwork", "row:Genre:1", "row:Genre:1"]);
  });

  it("falls back to attribute handlers when event props are absent", () => {
    const calls = [];
    const element = TrackMetadata({
      title: "Song",
      attributes: { onClick: () => calls.push("attribute") },
    });
    element.props.onClick({});
    assert.deepEqual(calls, ["attribute"]);
    assert.match(element.props.className, /cursor-pointer/);
  });

  it("handles duplicate labels, empty values and invalid durations", () => {
    const html = render({
      title: "Song",
      duration: Number.NaN,
      rows: [
        { label: "Tag", value: "One" },
        { label: "Tag", value: "Two" },
        { label: "Empty", value: "" },
        { label: "Zero", value: 0 },
      ],
    });
    assert.match(html, />One</);
    assert.match(html, />Two</);
    assert.doesNotMatch(html, />Empty</);
    assert.match(html, />0</);
    assert.match(html, />0:00</);
    assert.equal(formatTrackDuration(3725), "1:02:05");
    assert.equal(formatTrackDuration(-5), "0:00");
    assert.equal(formatTrackDuration(Infinity), "0:00");
    assert.equal(formatTrackDuration("3:45"), "3:45");
  });

  it("omits the rows list when there is no metadata", () => {
    const html = render({ showArtwork: false });
    assert.doesNotMatch(html, /<dl/);
    assert.match(html, /aria-label="Track metadata"/);
    assert.match(html, /stackdiorama-track-metadata__empty[^>]*>No track metadata</);

    const custom = render({ showArtwork: false, emptyLabel: "Nothing here" });
    assert.match(custom, />Nothing here</);

    const hidden = render({ showArtwork: false, emptyLabel: null });
    assert.doesNotMatch(hidden, /stackdiorama-track-metadata__empty/);

    const withChildren = render(
      { showArtwork: false },
      React.createElement("p", null, "Notes"),
    );
    assert.doesNotMatch(withChildren, /stackdiorama-track-metadata__empty/);
    assert.match(withChildren, />Notes</);
  });
});
