import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { SearchField } from "../dist/SearchField.js";
import { Stepper, OtpInput } from "../dist/OtpInput.js";
import { DatePicker } from "../dist/DatePicker.js";
import { Calendar } from "../dist/Calendar.js";
import { SegmentedControl } from "../dist/SegmentedControl.js";
import { Chip } from "../dist/Chip.js";
import { Avatar } from "../dist/Avatar.js";
import { ProgressBar } from "../dist/ProgressBar.js";
import { ColorPalette } from "../dist/Foundations.js";

const render = (component, props) =>
  renderToStaticMarkup(React.createElement(component, props));

describe("audit95 slice A", () => {
  it("SearchField reserves icon and shortcut space in rem", () => {
    const html = render(SearchField, { placeholder: "Title, artist, or album" });
    assert.match(html, /padding-left:2\.625rem/);
    assert.match(html, /Ctrl K|Cmd K/);
    assert.match(html, /whitespace-nowrap/);
    assert.doesNotMatch(html, /[0-9]px/);
  });

  it("Stepper is compact with the Space radius, never a full pill", () => {
    const html = render(Stepper, { label: "Ticket quantity", defaultValue: 2, min: 1, max: 10 });
    assert.match(html, /w-fit/);
    assert.match(html, /border-radius:0\.5625rem/);
    assert.match(html, /width:max\(3\.5rem, /);
    assert.doesNotMatch(html, /999/);
  });

  it("OtpInput uses the Space 48x56 boxes", () => {
    const html = render(OtpInput, { length: 6, defaultValue: "12" });
    assert.match(html, /width:3rem;height:3\.5rem/);
    assert.match(html, /is-filled/);
  });

  it("DatePicker and Calendar expose a month and year picker title", () => {
    const picker = render(DatePicker, { defaultValue: "2027-01-15", defaultOpen: true });
    assert.match(picker, /Choose month and year/);
    assert.match(picker, /January 2027/);
    const calendar = render(Calendar, { defaultValue: "2027-01-15" });
    assert.match(calendar, /Choose month and year/);
    assert.match(calendar, /data-day=/);
  });

  it("SegmentedControl shrinks to its options", () => {
    const html = render(SegmentedControl, { options: ["All", "Album"], defaultValue: "All" });
    assert.match(html, /w-fit max-w-full/);
    assert.match(html, /aria-pressed="true"/);
  });

  it("Chip and ProgressBar work uncontrolled", () => {
    assert.match(render(Chip, { label: "Indie", defaultSelected: true }), /aria-pressed="true"/);
    const bar = render(ProgressBar, { defaultValue: 40, label: "Progress" });
    assert.match(bar, /role="slider"/);
    assert.match(bar, /aria-valuenow="40"/);
  });

  it("Avatar and ColorPalette render real content", () => {
    assert.match(render(Avatar, { alt: "Sinta Prameswari" }), />SP</);
    const palette = render(ColorPalette, {});
    assert.match(palette, /Copy Coral/);
    assert.match(palette, /aria-pressed="false"/);
  });
});
