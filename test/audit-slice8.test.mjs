import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { FullCard } from "../dist/FullCard.js";
import { Hero } from "../dist/Hero.js";
import { HoverCard } from "../dist/HoverCard.js";
import { IconButton } from "../dist/IconButton.js";
import { Input } from "../dist/Input.js";
import { LoadingIcon } from "../dist/Icon.js";

const render = (component, props, children) =>
  renderToStaticMarkup(React.createElement(component, props, children));
const spacingPx = /(?:^|[\s"])(?:gap(?:-x|-y)?|p|px|py|pt|pb|pl|pr|m|mt|mb|ml|mr)-\[\d+(?:\.\d+)?px\]/;

describe("slice 8 audit", () => {
  it("uses rem spacing, not px, across the slice", () => {
    const html = [
      render(FullCard, { title: "Song", subtitle: "ORU", artwork: "/cover.jpg", onPlay: () => {} }),
      render(Hero, { badge: "New", title: "Stackdio", primaryAction: { label: "Install" } }),
      render(HoverCard, { trigger: "Hover", defaultOpen: true }, "Summary"),
      render(IconButton, { "aria-label": "Search", variant: "soft" }, "S"),
      render(Input, { label: "Name", hint: "Your name" }),
      render(LoadingIcon, { variant: "bars" }),
    ].join("");
    assert.doesNotMatch(html, spacingPx);
    assert.match(html, /rem/);
  });

  it("FullCard docs artwork alias renders the cover image", () => {
    const html = render(FullCard, { title: "Mada Ikiteiru", artwork: "/oru.webp" });
    assert.match(html, /<img src="\/oru\.webp"/);
  });

  it("IconButton soft variant and aria-label fallback work", () => {
    const html = render(IconButton, { "aria-label": "Search", variant: "soft" }, "S");
    assert.match(html, /aria-label="Search"/);
    assert.match(html, /stackdiorama-icon-btn--soft/);
    assert.match(html, /--stackdiorama-surface-2/);
  });

  it("Input aria-describedby only references the rendered message", () => {
    const html = render(Input, { id: "email", hint: "Hint", error: "Bad" });
    assert.match(html, /aria-describedby="email-error"/);
    assert.doesNotMatch(html, /email-hint/);
  });

  it("Hero badge background adapts to the theme instead of fixed light pink", () => {
    const html = render(Hero, { badge: "New", title: "Stackdio" });
    assert.doesNotMatch(html, /#FFE9E9/i);
    assert.match(html, /color-mix/);
  });

  it("equalizer and pulse keyframes exist so bars actually move", () => {
    const css = readFileSync(new URL("../src/styles.css", import.meta.url), "utf8");
    assert.match(css, /@keyframes stackdiorama-eq/);
    assert.match(css, /@keyframes stackdiorama-pulse/);
    assert.match(render(LoadingIcon, { variant: "bars" }), /stackdiorama-eq/);
  });
});
