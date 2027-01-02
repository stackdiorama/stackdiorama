import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { MultiSelect } from "../dist/MultiSelect.js";
import { MusicCard } from "../dist/MusicCard.js";
import { Navbar } from "../dist/Navbar.js";
import { NotificationBell } from "../dist/Notifications.js";
import { NumberField } from "../dist/NumberField.js";
import { Orbit } from "../dist/Orbit.js";
import { OtpInput } from "../dist/OtpInput.js";

const render = (component, props) =>
  renderToStaticMarkup(React.createElement(component, props));
const spacingPx = /(?:gap|p|px|py|pt|pb|m|mt|mb|ml|mr)-\[\d+(?:\.\d+)?px\]/;

describe("slice 10 audit", () => {
  it("uses rem spacing, not px, across the slice", () => {
    const html = [
      render(MultiSelect, { options: ["A"], defaultValue: ["A"], label: "Pick" }),
      render(MusicCard, { title: "Song", subtitle: "Artist", duration: "3:00" }),
      render(Navbar, { brand: "Stackdio" }),
      render(NotificationBell, { defaultOpen: true, notifications: [{ id: "1", title: "Hi", unread: true }] }),
      render(NumberField, { label: "Qty", defaultValue: 2 }),
      render(OtpInput, { length: 4 }),
    ].join("");
    assert.doesNotMatch(html, spacingPx);
    assert.match(html, /rem/);
  });

  it("Navbar brand is keyboard operable and themed by surface tokens", () => {
    const html = render(Navbar, { brand: "Stackdio", onBrandClick: () => {} });
    assert.match(html, /role="button"/);
    assert.match(html, /tabindex="0"/);
    assert.match(html, /--stackdiorama-surface/);
    assert.match(html, /--stackdiorama-text/);
  });

  it("Orbit falls back on unknown variants instead of crashing", () => {
    const html = render(Orbit, { variant: "rings", size: 56 });
    assert.match(html, /stackdiorama-orbit--avatar/);
  });

  it("Orbit equalizer bars render and SMIL motion pauses when paused", () => {
    const eq = render(Orbit, { variant: "equalizer", size: 92 });
    assert.equal((eq.match(/stackdiorama-orbit__eq-bar/g) || []).length, 16);
    const moving = render(Orbit, { variant: "satellite" });
    assert.match(moving, /animateMotion/);
    const paused = render(Orbit, { variant: "satellite", paused: true });
    assert.doesNotMatch(paused, /animateMotion/);
    const reduced = render(Orbit, { variant: "planet", reducedMotion: true });
    assert.doesNotMatch(reduced, /animateMotion/);
  });

  it("customization props still win in the slice", () => {
    const nav = render(Navbar, { background: "#111111", color: "#eeeeee", radius: 4 });
    assert.match(nav, /background:#111111/);
    assert.match(nav, /color:#eeeeee/);
    const card = render(MusicCard, { title: "Song", background: "#222222", radius: 6 });
    assert.match(card, /background:#222222/);
    assert.match(card, /border-radius:6px/);
  });

  it("docs Orbit preview only uses real library variants", () => {
    const app = readFileSync(
      new URL("../../stackdiorama-docs-jekyll/docs-src/app.tsx", import.meta.url),
      "utf8",
    );
    assert.doesNotMatch(app, /"default", "rings", "satellite", "pulse"/);
    assert.match(app, /"ring", "planet", "satellite", "vinyl", "avatar", "logo", "particle", "equalizer"/);
  });
});
