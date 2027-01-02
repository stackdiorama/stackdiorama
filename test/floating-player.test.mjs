import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { FloatingPlayer, MiniPlayerBar } from "../dist/index.js";

const source = readFileSync(new URL("../src/Player.tsx", import.meta.url), "utf8");

describe("FloatingPlayer customizable props and events", () => {
  it("applies color, gradient, radius, size, attributes and children to the root", () => {
    const html = renderToStaticMarkup(React.createElement(FloatingPlayer, {
      title: "Song",
      artist: "ORU",
      artwork: "/cover.jpg",
      artworkAlt: "Cover art",
      color: "#123456",
      gradient: true,
      gradientFrom: "#111111",
      gradientTo: "#222222",
      radius: 7,
      size: "lg",
      buttonVariant: "outline",
      attributes: { "data-testid": "floating", className: "extra-class" },
    }, React.createElement("span", null, "child-slot")));
    assert.match(html, /stackdiorama-player--floating/);
    assert.match(html, /stackdiorama-player--button-outline/);
    assert.match(html, /color:#123456/);
    assert.match(html, /linear-gradient\(135deg, #111111, #222222\)/);
    assert.match(html, /border-radius:0\.4375rem/);
    assert.match(html, /width:4\.5rem;height:4\.5rem/);
    assert.match(html, /data-testid="floating"/);
    assert.match(html, /extra-class/);
    assert.match(html, /alt="Cover art"/);
    assert.match(html, /child-slot/);
  });

  it("gradient off uses the solid background", () => {
    const html = renderToStaticMarkup(React.createElement(FloatingPlayer, {
      title: "Song",
      gradient: false,
      gradientFrom: "#111111",
      gradientTo: "#222222",
      background: "#333333",
    }));
    assert.match(html, /background:#333333/);
    assert.doesNotMatch(html, /style="[^"]*linear-gradient\(135deg, #111111/);
  });

  it("renders move, expand and close panel controls with custom icon slots", () => {
    const html = renderToStaticMarkup(React.createElement(FloatingPlayer, {
      title: "Song",
      moveIcon: React.createElement("span", null, "move-slot"),
      collapseIcon: React.createElement("span", null, "collapse-slot"),
      closeIcon: React.createElement("span", null, "close-slot"),
      onExpand() {},
      onCollapse() {},
      onClose() {},
      onMove() {},
    }));
    assert.match(html, /stackdiorama-player__panel-bar/);
    assert.match(html, /aria-label="Move player"/);
    assert.match(html, /aria-label="Collapse player"[^>]*aria-expanded="true"|aria-expanded="true"[^>]*aria-label="Collapse player"/);
    assert.match(html, /aria-label="Close player"/);
    assert.match(html, /move-slot/);
    assert.match(html, /collapse-slot/);
    assert.match(html, /close-slot/);
    assert.match(html, /data-expanded="true"/);
  });

  it("collapsed keeps header and controls but hides track and children", () => {
    const html = renderToStaticMarkup(React.createElement(FloatingPlayer, {
      title: "Song",
      defaultExpanded: false,
      expandIcon: React.createElement("span", null, "expand-slot"),
    }, React.createElement("span", null, "child-slot")));
    assert.match(html, /is-collapsed/);
    assert.match(html, /data-expanded="false"/);
    assert.match(html, /aria-label="Expand player"/);
    assert.match(html, /expand-slot/);
    assert.match(html, /aria-label="Play"/);
    assert.doesNotMatch(html, /stackdiorama-player__track/);
    assert.doesNotMatch(html, /child-slot/);
  });

  it("closed panel renders nothing and position offsets the panel", () => {
    const closed = renderToStaticMarkup(React.createElement(FloatingPlayer, {
      title: "Song",
      open: false,
    }));
    assert.equal(closed, "");
    const moved = renderToStaticMarkup(React.createElement(FloatingPlayer, {
      title: "Song",
      defaultPosition: { x: 12, y: -8 },
    }));
    assert.match(moved, /transform:translate\(0\.75rem, -0\.5rem\)/);
    const controlled = renderToStaticMarkup(React.createElement(FloatingPlayer, {
      title: "Song",
      position: { x: 3, y: 4 },
      style: { transform: "scale(1.1)" },
    }));
    assert.match(controlled, /transform:scale\(1\.1\)/);
  });

  it("toolbar buttons can be hidden and MiniPlayerBar has no panel bar", () => {
    const html = renderToStaticMarkup(React.createElement(FloatingPlayer, {
      title: "Song",
      movable: false,
      showExpand: false,
      showClose: false,
    }));
    assert.doesNotMatch(html, /stackdiorama-player__panel-bar/);
    const mini = renderToStaticMarkup(React.createElement(MiniPlayerBar, { title: "Song" }));
    assert.doesNotMatch(mini, /stackdiorama-player__panel-bar/);
  });

  it("declares panel and player events and wires the grip handlers", () => {
    for (const name of [
      "expanded", "defaultExpanded", "onExpand", "onCollapse", "onExpandedChange",
      "open", "defaultOpen", "onClose", "onOpenChange",
      "position", "defaultPosition", "movable",
      "onMoveStart", "onMove", "onMoveEnd", "onPositionChange",
      "showMove", "showExpand", "showClose",
      "closeIcon", "expandIcon", "collapseIcon", "moveIcon",
      "color", "background", "gradient", "gradientFrom", "gradientTo", "radius",
      "children", "attributes", "buttonVariant", "size",
      "onClick", "onPlayPause", "onPlay", "onPause", "onSeek", "onNext",
      "onPrevious", "onLike", "onEnded", "onTimeUpdate", "onVolumeChange",
    ]) {
      assert.match(source, new RegExp(`${name}\\?:`), name);
    }
    assert.match(source, /onPointerDown=\{onGripPointerDown\}/);
    assert.match(source, /onKeyDown=\{onGripKeyDown\}/);
    assert.match(source, /attributes\?\.onClick\?\.\(event\); onClick\?\.\(event\)/);
    assert.match(source, /export type FloatingPlayerProps/);
  });
});
