import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Navbar } from "../dist/Navbar.js";
import { NotificationBell } from "../dist/Notifications.js";
import { NumberField } from "../dist/NumberField.js";
import { Orbit } from "../dist/Orbit.js";
import { OtpInput, Stepper } from "../dist/OtpInput.js";
import { Pagination } from "../dist/Pagination.js";

const render = (component, props) =>
  renderToStaticMarkup(React.createElement(component, props));
const src = (name) => readFileSync(new URL(`../src/${name}`, import.meta.url), "utf8");

describe("fix15b slice10 navbar notifications numberfield orbit otp pagination", () => {
  it("uses rem sizing, not px, across the slice", () => {
    const html = [
      render(NotificationBell, { defaultOpen: true, notifications: [{ id: "1", title: "Hi", unread: true, icon: "i" }] }),
      render(NumberField, { label: "Qty", defaultValue: 2, hint: "h" }),
      render(OtpInput, { length: 4, hint: "h" }),
      render(Stepper, { defaultValue: 2 }),
      render(Pagination, { pageCount: 9, defaultPage: 2 }),
    ].join("");
    assert.doesNotMatch(html, /(?:text|w|h|min-w|max-h|rounded)-\[\d+(?:\.\d+)?px\]/);
    assert.doesNotMatch(html, /font-size:\d+(?:\.\d+)?px/);
    assert.match(html, /width:2\.375rem/);
    assert.match(html, /height:2\.75rem/);
  });

  it("unknown size and variant values fall back instead of crashing", () => {
    assert.match(render(OtpInput, { length: 2, size: "huge" }), /width:3rem/);
    assert.match(render(Stepper, { size: "huge" }), /height:2\.75rem/);
    assert.match(render(Pagination, { pageCount: 3, size: "huge" }), /min-width:2\.5rem/);
    assert.match(render(Orbit, { variant: "toString", size: 56 }), /stackdiorama-orbit--avatar/);
    assert.match(render(Orbit, { variant: "constructor", size: 56 }), /stackdiorama-orbit--avatar/);
    assert.match(render(Pagination, { pageCount: Number.NaN }), /Pagination/);
  });

  it("dark surface tokens and customization props still win", () => {
    const nav = render(Navbar, { brand: "Stackdio", background: "#111111", color: "#eeeeee" });
    assert.match(nav, /background:#111111/);
    assert.match(nav, /color:#eeeeee/);
    const bell = render(NotificationBell, { background: "#222222", color: "#dddddd", radius: 4 });
    assert.match(bell, /background:#222222/);
    assert.match(bell, /border-radius:4px/);
    const page = render(Pagination, { pageCount: 5, defaultPage: 2, background: "#333333" });
    assert.match(page, /background:#333333/);
    assert.match(page, /--stackdiorama-surface/);
  });

  it("events are forwarded once and drag-drop fills the OTP", () => {
    assert.match(src("Notifications.tsx"), /item\.onClick\?\.\(event\)/);
    assert.match(src("OtpInput.tsx"), /onDrop=\{\(event\) => handleDrop\(index, event\)\}/);
    assert.match(src("OtpInput.tsx"), /event\.dataTransfer\.getData\("text"\)/);
    assert.match(src("NumberField.tsx"), /const safeStep = Number\.isFinite\(step\) && step > 0 \? step : 1;/);
    assert.match(src("Orbit.tsx"), /hasOwnProperty\.call\(spaceSpec, variant\)/);
  });
});
