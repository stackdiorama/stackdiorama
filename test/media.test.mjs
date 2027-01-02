import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import {
  AudioTrackBar, BrowserFrame, DashboardShell, DynamicIsland, Equalizer, Lyrics, NotificationBell, Player, FullPlayer, ProgressBar, TrackList, audioTrackBarStyles,
} from "../dist/index.js";
import { CodeEditor } from "../dist/CodeEditor.js";

describe("Stackdiorama media components", () => {
  it("renders a real Player with seek, like, and play controls", () => {
    const html = renderToStaticMarkup(React.createElement(Player, {
      title: "Kawaranai", artist: "ORU", defaultProgress: 38, defaultLiked: true,
    }));
    assert.match(html, /stackdiorama-player/);
    assert.match(html, /Kawaranai/);
    assert.match(html, /aria-label="Play"/);
    assert.match(html, /aria-label="Seek Kawaranai"/);
    assert.match(html, /aria-pressed="true"/);
    assert.ok(existsSync(new URL("../dist/Player.d.ts", import.meta.url)));
  });

  it("renders a loading Player with a spinning play button", () => {
    const html = renderToStaticMarkup(React.createElement(Player, { title: "Kawaranai", loading: true }));
    assert.match(html, /aria-label="Loading"/);
    assert.match(html, /stackdiorama-spinner/);
  });

  it("keeps DynamicIsland hidden when idle and renders player state", () => {
    assert.equal(renderToStaticMarkup(React.createElement(DynamicIsland, { state: "idle" })), "");
    const html = renderToStaticMarkup(React.createElement(DynamicIsland, {
      state: "player", title: "Kawaranai", subtitle: "ORU",
    }));
    assert.match(html, /stackdiorama-island--player/);
    assert.match(html, /Kawaranai/);
    assert.ok(existsSync(new URL("../dist/DynamicIsland.d.ts", import.meta.url)));
  });

  it("renders DynamicIsland audio, seek, next/previous, and customization", () => {
    const html = renderToStaticMarkup(React.createElement(DynamicIsland, {
      state: "player", title: "Kawaranai", subtitle: "ORU", src: "/kawaranai.mp3",
      progress: 40, onNext: () => {}, onPrevious: () => {}, onSeek: () => {},
      gradient: true, gradientFrom: "#111111", gradientTo: "#222222",
      color: "#eeeeee", radius: 20, className: "custom-island",
      style: { background: "#333333" },
      attributes: { "data-track": "kawaranai" },
    }, "Lyrics sheet"));
    assert.match(html, /<audio[^>]*src="\/kawaranai\.mp3"/);
    assert.match(html, /stackdiorama-island__audio/);
    assert.match(html, /role="slider"[^>]*aria-label="Seek Kawaranai"/);
    assert.match(html, /aria-valuenow="40"/);
    assert.match(html, /aria-label="Previous track"/);
    assert.match(html, /aria-label="Next track"/);
    assert.match(html, /custom-island/);
    assert.match(html, /data-track="kawaranai"/);
    // Explicit style wins over the gradient background.
    assert.match(html, /background:#333333/);
    assert.match(html, /color:#eeeeee/);
    assert.match(html, /border-radius:20px/);
    const gradient = renderToStaticMarkup(React.createElement(DynamicIsland, {
      state: "notification", title: "Saved", gradient: true,
      gradientFrom: "#111111", gradientTo: "#222222", background: "#000000",
    }));
    assert.match(gradient, /linear-gradient\(135deg, #111111, #222222\)/);
    const solid = renderToStaticMarkup(React.createElement(DynamicIsland, {
      state: "notification", title: "Saved", background: "#123456",
    }));
    assert.match(solid, /background:#123456/);
  });

  it("renders DashboardShell with nav groups and inverse top nav", () => {
    const html = renderToStaticMarkup(React.createElement(DashboardShell, {
      brand: "Stackdio",
      nav: [
        { label: "Dashboard", href: "#dashboard", active: true, group: "Main menu" },
        { label: "Radio", href: "#radio", badge: "Live" },
      ],
    }, "Content"));
    assert.match(html, /stackdiorama-shell--floating/);
    assert.match(html, /is-expanded/);
    assert.match(html, /Main menu/);
    assert.match(html, /aria-current="page"/);
    assert.ok(existsSync(new URL("../dist/DashboardShell.d.ts", import.meta.url)));
  });

  it("renders Lyrics, Equalizer, ProgressBar, and TrackList", () => {
    const lyrics = renderToStaticMarkup(React.createElement(Lyrics, {
      lines: [{ time: 0, text: "First" }, { time: 12, text: "Second" }], currentTime: 13,
    }));
    assert.match(lyrics, /aria-current="true"/);
    assert.match(renderToStaticMarkup(React.createElement(Equalizer, { levels: [0.2, 0.9] })), /stackdiorama-equalizer/);
    const progress = renderToStaticMarkup(React.createElement(ProgressBar, { value: 62, variant: "thunder" }));
    assert.match(progress, /stackdiorama-progress--thunder/);
    assert.match(progress, /aria-valuenow="62"/);
    const lightning = renderToStaticMarkup(React.createElement(ProgressBar, { value: 62, variant: "lightning" }));
    assert.match(lightning, /stackdiorama-audio-track--lightning/);
    const tracks = renderToStaticMarkup(React.createElement(TrackList, {
      tracks: [{ id: "a", title: "Kawaranai", artist: "ORU", duration: "3:46" }],
      activeId: "a", playing: true,
    }));
    assert.match(tracks, /stackdiorama-track[^"]*is-active/);
    assert.match(tracks, /aria-label="Pause Kawaranai"/);
  });
});

describe("Ordered Stackdiorama additions", () => {
  it("exports 21 audio track styles and draggable canvas", () => {
    assert.equal(audioTrackBarStyles.length, 21);
    const html = renderToStaticMarkup(React.createElement(AudioTrackBar, { value: 38, variant: "minimal-line" }));
    assert.match(html, /role="slider"/);
    assert.match(html, /data-draggable="true"/);
  });
  it("renders CodeEditor and BrowserFrame shells", () => {
    assert.match(renderToStaticMarkup(React.createElement(CodeEditor, { fileName: "Publish.tsx" })), /Publish\.tsx/);
    const editor = renderToStaticMarkup(React.createElement(CodeEditor, {
      file: "AudioTrackBar.tsx", language: "tsx", defaultValue: "const a = 1;\n", copyable: true, resettable: true,
    }));
    assert.match(editor, /AudioTrackBar\.tsx/);
    assert.match(editor, /CodeMirror 6/);
    assert.match(editor, /TypeScript React/);
    assert.match(editor, /Ln 1, Col 1/);
    assert.match(editor, /Copy code/);
    assert.match(editor, /Reset/);
    assert.match(renderToStaticMarkup(React.createElement(BrowserFrame, { url: "stackdiorama.github.io" }, "Content")), /stackdiorama\.github\.io/);
  });
  it("renders notification dropdown list when open", () => {
    const html = renderToStaticMarkup(React.createElement(NotificationBell, {
      defaultOpen: true,
      notifications: [{ id: "1", title: "Release approved", unread: true }],
    }));
    assert.match(html, /Release approved/);
    assert.match(html, /role="menu"/);
  });
});

describe("CodeEditor languages", () => {
  it("lazy-loads every CodeMirror language by name", async () => {
    const { codeEditorLanguages } = await import("../dist/CodeEditor.js");
    assert.ok(codeEditorLanguages.length >= 140, codeEditorLanguages.length);
    for (const name of ["PHP", "Python", "Rust", "Go", "SQL", "HTML", "CSS", "JSON", "YAML", "Markdown", "Shell", "TSX"]) {
      assert.ok(codeEditorLanguages.includes(name), name);
    }
  });
});

describe("Player playlist", () => {
  it("renders tracks, audio src, next controls, and Up Next", () => {
    const html = renderToStaticMarkup(React.createElement(FullPlayer, {
      tracks: [
        { id: "a", title: "First Song", artist: "ORU", src: "/first.ogg", duration: "3:46" },
        { id: "b", title: "Second Song", artist: "ORU", album: "Mada Ikiteiru", src: "/second.ogg", duration: "3:11" },
      ],
    }));
    assert.match(html, /First Song/);
    assert.match(html, /<audio[^>]+src="\/first\.ogg"/);
    assert.match(html, /aria-label="Next track"/);
    assert.match(html, /aria-label="Previous track"/);
    assert.match(html, /Up Next/);
    assert.match(html, /Second Song/);
    assert.match(html, /3:11/);
  });
});
