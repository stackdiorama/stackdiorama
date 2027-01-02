import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { CommandPalette } from "../dist/CommandPalette.js";

const items = [
  { id: "alpha", label: "Alpha", group: "Recent" },
  { id: "beta", label: "Beta", disabled: true },
  { id: "gamma", label: "Gamma" },
];

describe("command palette", () => {
  it("renders prefixed classes, placeholder, labels and children footer", () => {
    const html = renderToStaticMarkup(React.createElement(
      CommandPalette,
      {
        open: true,
        items,
        placeholder: "Find...",
        label: "Find things",
        searchLabel: "Find input",
        className: "extra",
      },
      "Custom footer",
    ));
    assert.match(html, /stackdiorama-command-palette[ "]/);
    assert.match(html, /stackdiorama-command-palette__backdrop/);
    assert.match(html, /stackdiorama-command-palette__input/);
    assert.match(html, /stackdiorama-command-palette__list/);
    assert.match(html, /stackdiorama-command-palette__item/);
    assert.match(html, /placeholder="Find\.\.\."/);
    assert.match(html, /aria-label="Find things"/);
    assert.match(html, /aria-label="Find input"/);
    assert.match(html, /extra/);
    assert.match(html, /Custom footer/);
  });

  it("applies color, gradient, radius, style and attributes", () => {
    const html = renderToStaticMarkup(React.createElement(CommandPalette, {
      open: true,
      items,
      color: "#111111",
      gradient: true,
      gradientFrom: "#222222",
      gradientVia: "#333333",
      gradientTo: "#444444",
      gradientAngle: 90,
      radius: 20,
      attributes: { id: "palette", className: "from-attributes", "data-testid": "palette" },
    }));
    assert.match(html, /color:#111111/);
    assert.match(html, /linear-gradient\(90deg, #222222, #333333 55%, #444444\)/);
    assert.match(html, /border-radius:20px/);
    assert.match(html, /id="palette"/);
    assert.match(html, /from-attributes/);
    assert.match(html, /data-testid="palette"/);
  });

  it("lets an explicit style background win over the gradient", () => {
    const html = renderToStaticMarkup(React.createElement(CommandPalette, {
      open: true,
      items,
      gradient: true,
      style: { background: "#555555" },
    }));
    assert.match(html, /background:#555555/);
    assert.doesNotMatch(html, /linear-gradient/);

    const solid = renderToStaticMarkup(React.createElement(CommandPalette, {
      open: true,
      items,
      background: "#666666",
    }));
    assert.match(solid, /background:#666666/);
  });

  it("renders nothing while closed and honors query and maxResults", () => {
    assert.equal(renderToStaticMarkup(React.createElement(CommandPalette, { items })), "");
    const html = renderToStaticMarkup(React.createElement(CommandPalette, {
      open: true,
      items,
      query: "alp",
    }));
    assert.match(html, /value="alp"/);
    const capped = renderToStaticMarkup(React.createElement(CommandPalette, {
      open: true,
      maxResults: 2,
      items: [1, 2, 3, 4].map((n) => ({ id: String(n), label: `Item ${n}` })),
    }));
    assert.equal((capped.match(/stackdiorama-command-palette__item/g) || []).length, 2);
  });

  it("shows the clear button only for the real recent group", () => {
    const plain = renderToStaticMarkup(React.createElement(CommandPalette, {
      open: true,
      items,
    }));
    assert.doesNotMatch(plain, />Clear</);
    const recent = renderToStaticMarkup(React.createElement(CommandPalette, {
      open: true,
      items,
      recentIds: ["gamma"],
    }));
    assert.match(recent, />Clear</);
  });

  it("filters by the initial controlled query and clamps caps", () => {
    const html = renderToStaticMarkup(React.createElement(CommandPalette, {
      open: true,
      items,
      query: "alp",
    }));
    assert.match(html, /Alpha/);
    assert.doesNotMatch(html, /Gamma/);
    const negative = renderToStaticMarkup(React.createElement(CommandPalette, {
      open: true,
      items,
      maxResults: -1,
    }));
    assert.doesNotMatch(negative, /stackdiorama-command-palette__item/);
    const recent = renderToStaticMarkup(React.createElement(CommandPalette, {
      open: true,
      items,
      recentIds: ["gamma", "gamma", "alpha"],
      recentLimit: 1,
    }));
    assert.equal((recent.match(/>Gamma</g) || []).length, 1);
  });

  it("hides footer and shortcut hints that are turned off", () => {
    const html = renderToStaticMarkup(React.createElement(CommandPalette, {
      open: true,
      items,
      footer: null,
      closeOnEscape: false,
      shortcut: false,
    }));
    assert.doesNotMatch(html, /stackdiorama-command-palette__footer/);
    assert.doesNotMatch(html, />esc</);
    assert.doesNotMatch(html, /\+ K/);
  });

  it("does not repeat a group heading after score sorting", () => {
    const html = renderToStaticMarkup(React.createElement(CommandPalette, {
      open: true,
      query: "play",
      items: [
        { id: "a", label: "Play alpha", group: "Audio" },
        { id: "b", label: "Play beta", group: "Video" },
        { id: "c", label: "Replay gamma", group: "Audio" },
      ],
    }));
    assert.equal((html.match(/>Audio</g) || []).length, 1);
    assert.equal((html.match(/>Video</g) || []).length, 1);
  });

  it("declares the event and customization props", () => {
    const source = readFileSync(new URL("../src/CommandPalette.tsx", import.meta.url), "utf8");
    for (const prop of [
      "onOpen", "onClose", "onOpenChange", "onSelect", "onChange", "onSearch",
      "onActiveChange", "onClearRecent", "onRecentChange", "query", "defaultQuery",
      "placeholder", "closeOnBackdrop", "closeOnEscape", "maxResults", "recentLimit",
      "color", "background", "gradient", "gradientFrom", "gradientTo", "radius",
      "variant", "size", "icon", "onClick",
      "className", "style", "attributes", "children",
    ]) {
      assert.match(source, new RegExp(`^\\s+${prop}\\?:`, "m"), `missing ${prop}`);
    }
    assert.ok([...source].every((char) => char.charCodeAt(0) < 128), "source is not ASCII");
    assert.doesNotMatch(source, /\dpx/, "spacing and sizes use rem, not px");
    assert.doesNotMatch(source, /data-theme|color-scheme:\s*light/, "no forced light theme");
    assert.match(source, /onChange=\{\(event\) => updateQuery\(event\.target\.value\)\}/);
    assert.doesNotMatch(source, /\bsetQuery\b/);
  });
  it("renders variant, size and custom or hidden search icon", () => {
    const html = renderToStaticMarkup(React.createElement(CommandPalette, {
      open: true, items, variant: "outline", size: "lg",
      icon: React.createElement("span", null, "GO"),
    }));
    assert.match(html, /stackdiorama-command-palette--outline/);
    assert.match(html, /stackdiorama-command-palette--lg/);
    assert.match(html, /stackdiorama-command-palette__icon/);
    assert.match(html, />GO</);
    const hidden = renderToStaticMarkup(React.createElement(CommandPalette, {
      open: true, items, icon: null,
    }));
    assert.doesNotMatch(hidden, /stackdiorama-command-palette__icon/);
    const gradient = renderToStaticMarkup(React.createElement(CommandPalette, {
      open: true, items, variant: "gradient", gradientFrom: "#111111", gradientTo: "#222222",
    }));
    assert.match(gradient, /linear-gradient/);
    const solid = renderToStaticMarkup(React.createElement(CommandPalette, {
      open: true, items, variant: "gradient", gradient: false, background: "#333333",
    }));
    assert.doesNotMatch(solid, /linear-gradient/);
    assert.match(solid, /background:#333333/);
  });
});
