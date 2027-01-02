import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { MusicCard } from "../dist/MusicCard.js";
import { NotificationBell } from "../dist/Notifications.js";
import { NumberField } from "../dist/NumberField.js";
import { Orbit } from "../dist/Orbit.js";
import { OtpInput, Stepper } from "../dist/OtpInput.js";
import { Pagination } from "../dist/Pagination.js";

const render = (component, props) =>
  renderToStaticMarkup(React.createElement(component, props));
const src = (name) =>
  readFileSync(new URL(`../src/${name}`, import.meta.url), "utf8");

describe("retry slice 10", () => {
  it("unknown MusicCard size falls back instead of crashing", () => {
    assert.match(render(MusicCard, { title: "Song", size: "huge" }), /Song/);
  });

  it("non-finite numeric props do not hang or render NaN sizes", () => {
    assert.doesNotMatch(
      render(NotificationBell, { size: Number.NaN }),
      /NaNrem/,
    );
    assert.match(render(Pagination, { pageCount: Infinity }), /Pagination/);
    assert.match(
      render(Pagination, {
        pageCount: 9,
        siblingCount: Infinity,
        boundaryCount: Infinity,
      }),
      /Page 1/,
    );
    const orbit = render(Orbit, {
      variant: "avatar",
      size: Number.NaN,
      speed: Infinity,
      count: Infinity,
    });
    assert.doesNotMatch(orbit, /NaN|Infinity/);
    assert.equal((render(OtpInput, { length: Infinity }).match(/<input/g) || []).length, 6);
    assert.doesNotMatch(
      render(NumberField, { defaultValue: 2, precision: Infinity }),
      /NaN/,
    );
    assert.doesNotMatch(render(Stepper, { defaultValue: 2, step: Number.NaN }), /NaN/);
  });

  it("OTP autofill keeps the full code, type-over still strips one char", () => {
    assert.match(src("OtpInput.tsx"), /raw\.length === 2 && code\[index\]/);
    assert.doesNotMatch(src("OtpInput.tsx"), /raw\.length > 1 && code\[index\]/);
  });

  it("MultiSelect keyboard handling does not hijack chip or search controls", () => {
    const code = src("MultiSelect.tsx");
    assert.match(
      code,
      /event\.target !== triggerRef\.current && event\.target !== searchRef\.current/,
    );
    assert.match(code, /"Home" && isOpen && event\.target !== searchRef\.current/);
    assert.match(code, /"End" && isOpen && event\.target !== searchRef\.current/);
  });

  it("Stepper uses a safe positive step everywhere", () => {
    const code = src("OtpInput.tsx");
    assert.doesNotMatch(code, /current [+-] step\)/);
    assert.match(code, /const safeStep = Number\.isFinite\(step\) && step > 0 \? step : 1;/);
  });
});
