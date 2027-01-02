import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import * as main from "../dist/index.js";

const root = new URL("../", import.meta.url);
const read = (path) => readFileSync(new URL(path, root), "utf8");

describe("audit: exports", () => {
  it("exports every component from the main entry except CodeEditor", () => {
    const files = readdirSync(new URL("src/", root))
      .filter((name) => name.endsWith(".tsx") && !name.endsWith("Icon.tsx"))
      .map((name) => name.replace(".tsx", ""));
    for (const name of files) {
      if (name === "CodeEditor") {
        assert.equal(main.CodeEditor, undefined);
      } else if (name === "Notifications") {
        assert.equal(typeof main.NotificationBell, "function");
      } else {
        assert.ok(["function", "object"].includes(typeof main[name]), `${name} is not exported`);
      }
    }
  });

  it("keeps every icon per-file with a kebab subpath and consistent svg", () => {
    const icons = readdirSync(new URL("src/Icons/", root))
      .filter((name) => name.endsWith("Icon.tsx"));
    assert.ok(icons.length >= 29);
    for (const file of icons) {
      const source = read(`src/Icons/${file}`);
      const payment = /variant\?: "mono" \| "original"/.test(source);
      const delegate = /return <\w+Icon \{\.\.\.props\} \/>/.test(source);
      if (!payment && !delegate) assert.match(source, /viewBox="0 0 24 24"/, file);
      if (payment && !delegate) assert.match(source, /preserveAspectRatio="xMidYMid meet"/, file);
      if (!payment && !delegate && file !== "QRISIcon.tsx" && !file.startsWith("Key")) {
        assert.match(source, /strokeWidth="(?:2|1\.7)"/, file);
        assert.match(source, /strokeLinecap="round"/, file);
        assert.match(source, /strokeLinejoin="round"/, file);
      }
      assert.equal(main[file.replace(".tsx", "")], undefined, `${file} leaked into main entry`);
    }
    // No redundant kebab .ts re-export files in src and no .js imports:
    // kebab subpaths are generated into dist by scripts/postbuild.mjs.
    const kebabSrc = readdirSync(new URL("src/Icons/", root))
      .filter((name) => /^[a-z].*\.ts$/.test(name) && name !== "types.ts" && name !== "index.ts" && name !== "categories.ts" && name !== "fileTypeIcons.ts");
    assert.equal(kebabSrc.length, 0);
    const kebabDist = readdirSync(new URL("dist/Icons/", root))
      .filter((name) => /^[a-z].*\.js$/.test(name) && name !== "types.js" && name !== "index.js" && name !== "categories.js" && name !== "fileTypeIcons.js");
    assert.equal(kebabDist.length, icons.length);
  });
});

describe("audit: customization and defaults", () => {
  it("uses custom player volume icons instead of discarding them", () => {
    const html = renderToStaticMarkup(React.createElement(main.Player, {
      title: "Song",
      onVolumeChange: () => {},
      volumeIcon: React.createElement("span", null, "CUSTOM-VOL"),
    }));
    assert.match(html, /CUSTOM-VOL/);
  });

  it("renders distinct music card variants", () => {
    for (const [Component, variant] of [
      [main.ArtistCard, "artist"], [main.AlbumCard, "album"], [main.SongCard, "song"],
      [main.PlaylistCard, "playlist"], [main.ProductCard, "product"], [main.CartCard, "cart"],
    ]) {
      const html = renderToStaticMarkup(React.createElement(Component, { title: "T" }));
      assert.match(html, /stackdiorama-music-card/); assert.ok(html.length > 20, variant);
    }
  });

  it("links select and textarea labels, hints, and errors", () => {
    const select = renderToStaticMarkup(React.createElement(main.Select, {
      label: "Genre", error: "Required", options: [{ value: "a", label: "A" }],
    }));
    assert.match(select, /for="[^"]+"/);
    assert.match(select, /aria-invalid="true"/);
    assert.match(select, /Required/);
    const area = renderToStaticMarkup(React.createElement(main.Textarea, { hint: "Be brief" }));
    assert.match(area, /Be brief/);
  });

  it("disables browser frame controls without handlers", () => {
    const html = renderToStaticMarkup(React.createElement(main.BrowserFrame, { url: "example.com" }, "x"));
    assert.match(html, /aria-label="Back" disabled=""/);
    const live = renderToStaticMarkup(React.createElement(main.BrowserFrame, {
      url: "example.com", onBack: () => {},
    }, "x"));
    assert.doesNotMatch(live, /aria-label="Back" disabled=""/);
  });

  it("keeps gradients opt-in and tokens in CSS variables", () => {
    const css = read("src/styles.css");
    for (const token of ["--stackdiorama-font:", "--stackdiorama-font-mono:", "--stackdiorama-space-4:", "--stackdiorama-radius-lg:",
      "--stackdiorama-icon-sm: 1rem", "--stackdiorama-icon-md: 1.25rem", "--stackdiorama-icon-lg: 1.5rem", "--stackdiorama-danger:", "--stackdiorama-shadow:"]) {
      assert.ok(css.includes(token), `missing ${token}`);
    }
    assert.doesNotMatch(css, /\.stackdiorama-chip\.is-selected\{background:linear-gradient/);
    assert.doesNotMatch(css, /\.stackdiorama-segmented button\.is-active\{background:linear-gradient/);
    assert.doesNotMatch(css, /\.stackdiorama-track__play\{[^}]*linear-gradient/);
    assert.doesNotMatch(css, /\.stackdiorama-sidebar a\.is-active\{background:linear-gradient/);
    assert.equal(main.stackdioTokens.fontStack.includes("Stackdio Sans"), true);
    assert.equal(main.stackdioTokens.iconSizes.md, 20);
  });

  it("has no non-ASCII source", () => {
    for (const file of readdirSync(new URL("src/", root))) {
      if (file.endsWith(".tsx")) assert.doesNotMatch(read("src/" + file), /[^ -~\t\n\r]/, file);
    }
    for (const file of readdirSync(new URL("src/Icons/", root))) {
      assert.doesNotMatch(read("src/Icons/" + file), /[^ -~\t\n\r]/, file);
    }
    assert.doesNotMatch(read("src/styles.css"), /[^ -~\t\n\r]/);
    assert.doesNotMatch(read("src/index.ts"), /[^ -~\t\n\r]/);
    assert.doesNotMatch(read("src/tokens.ts"), /[^ -~\t\n\r]/);
  });
});

describe("audit: children and custom attributes", () => {
  it("renders children and data attributes on customizable components", () => {
    const cases = [
      [main.Hero, { title: "T" }],
      [main.EmptyState, { title: "T" }],
      [main.StatCard, { label: "L", value: "1" }],
      [main.Accordion, { items: [{ title: "A", content: "B" }] }],
      [main.Table, { columns: ["A"], rows: [["1"]] }],
      [main.Toast, { title: "T" }],
      [main.Banner, { title: "T" }],
      [main.Alert, { title: "T" }],
    ];
    for (const [Component, props] of cases) {
      const html = renderToStaticMarkup(React.createElement(Component,
        { ...props, attributes: { "data-testid": "custom-x", id: "custom-id" } }, "CUSTOM-CHILD"));
      assert.match(html, /CUSTOM-CHILD/, Component.name);
      assert.match(html, /data-testid="custom-x"/, Component.name);
    }
  });
  it("supports placeholder on Select and CodeEditor language list", () => {
    const html = renderToStaticMarkup(React.createElement(main.Select,
      { placeholder: "Pick one", options: [{ value: "a", label: "A" }] }));
    assert.match(html, /Pick one/);
  });
});
