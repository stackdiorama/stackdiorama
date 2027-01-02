import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Avatar, Badge, Button, Card, Input, Sidebar, Switch, initialsFromName, stackdioColors } from "../dist/index.js";

describe("Stackdiorama components", () => {
  it("renders a solid button by default", () => {
    const html = renderToStaticMarkup(React.createElement(Button, null, "Play"));
    assert.match(html, /background:var\(--stackdiorama-coral\)/); assert.match(html, /h-\[2\.75rem\]/); assert.match(html, /inline-flex/);
    assert.match(html, />Play</);
  });

  it("renders a loading button as disabled and busy", () => {
    const html = renderToStaticMarkup(React.createElement(Button, { loading: true }, "Saving"));
    assert.match(html, /disabled=""/);
    assert.match(html, /aria-busy="true"/);
    assert.match(html, /stackdiorama-spinner/);
  });

  it("renders card and badge content", () => {
    const html = renderToStaticMarkup(
      React.createElement(Card, null, React.createElement(Badge, { tone: "teal" }, "Live")),
    );
    assert.match(html, /rounded-\[0\.875rem\]/);
    assert.match(html, /--stackdiorama-teal/);
    assert.match(html, />Live</);
  });

  it("links an input label and error message", () => {
    const html = renderToStaticMarkup(
      React.createElement(Input, { id: "email", label: "Email", error: "Email is required" }),
    );
    assert.match(html, /for="email"/);
    assert.match(html, /aria-invalid="true"/);
    assert.match(html, /Email is required/);
  });

  it("renders an avatar fallback from initials", () => {
    assert.equal(initialsFromName("Stackdio Artist"), "SA");
    const html = renderToStaticMarkup(React.createElement(Avatar, { alt: "Stackdio Artist" }));
    assert.match(html, />SA</);
  });

  it("renders switch state accessibly", () => {
    const html = renderToStaticMarkup(React.createElement(Switch, { checked: true, label: "Automation" }));
    assert.match(html, /role="switch"/);
    assert.match(html, /aria-checked="true"/);
    assert.match(html, /aria-label="Automation"/);
  });

  it("exports Stackdio brand tokens", () => {
    assert.equal(stackdioColors.coral, "#FF5A5F");
    assert.equal(stackdioColors.teal, "#147A6B");
  });
});

describe("Orbit and icons", () => {
  it("exports Orbit with per-component types", async () => {
    const { Orbit } = await import("../dist/Orbit.js");
    assert.equal(typeof Orbit, "function");
    assert.ok(existsSync(new URL("../dist/Orbit.d.ts", import.meta.url)));
  });
  it("keeps icons per-file and out of the main entry", async () => {
    const { PlayIcon } = await import("../dist/Icons/PlayIcon.js");
    assert.equal(typeof PlayIcon, "function");
    assert.ok(existsSync(new URL("../dist/Icons/PlayIcon.d.ts", import.meta.url)));
    const main = await import("../dist/index.js");
    assert.equal(main.PlayIcon, undefined);
  });
});

describe("Sidebar categories", () => {
  it("renders the Space header, welcome row, and collapsible categories", () => {
    const html = renderToStaticMarkup(
      React.createElement(Sidebar, {
        title: "Components",
        home: { label: "Welcome / Overview", href: "./", badge: "Start", active: true },
        categories: [
          {
            label: "Foundations",
            icon: "layers",
            items: [
              { label: "Typography", href: "foundations/typography/" },
              { label: "Color", href: "foundations/color/", active: true },
            ],
          },
          {
            label: "Primitives",
            icon: "bolt",
            items: [{ label: "Button", href: "components/button/" }],
          },
        ],
      }),
    );
    assert.match(html, /Components/);
    assert.match(html, /3 \u00B7 2 categories/);
    assert.match(html, /Welcome \/ Overview/);
    assert.match(html, />Start</);
    assert.match(html, /aria-expanded="true"/);
    assert.match(html, /aria-expanded="false"/);
    // The category holding the active slug starts expanded; others stay shut.
    assert.match(html, /foundations\/color\//);
    assert.doesNotMatch(html, /components\/button\//);
  });
});
