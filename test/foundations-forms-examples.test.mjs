import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { foundationsFormsExamples } from "../dist/examples/FoundationsFormsExamples.js";
import { foundationsFormsExampleCode } from "../dist/examples/FoundationsFormsExampleCode.js";
import { MonthYearPicker } from "../dist/MonthYearPicker.js";
import { Stepper, OtpInput } from "../dist/OtpInput.js";
import { TextField } from "../dist/Input.js";
import { Radius } from "../dist/Foundations.js";

describe("foundations and forms examples", () => {
  it("renders every foundations and forms example with full code", () => {
    const names = Object.keys(foundationsFormsExamples);
    assert.equal(names.length, 16);
    assert.deepEqual(Object.keys(foundationsFormsExampleCode), names);
    for (const name of names) {
      const html = renderToStaticMarkup(React.createElement(foundationsFormsExamples[name]));
      const code = foundationsFormsExampleCode[name];
      assert.ok(html.length > 80, name);
      assert.match(code, /import .* from "@stackdio\/stackdiorama(\/[^"]*)?";/, name);
      assert.match(code, /import "@stackdio\/stackdiorama\/styles\.css";/, name);
      assert.match(code, /export function Example\(\)/, name);
      assert.match(code, /return \(|return </, name);
      assert.ok(code.split("\n").length >= 8, name);
    }
  });

  it("keeps rendered form labels in the exact code example", () => {
    const checks = [
      ["TextField", ["Artist name", "Email", "Password", "Search tracks", "Username", ".stackdio.id"]],
      ["TextField \u00b7 validation states", ["Release title *", "ISRC", "Artist ID (read-only)", "Royalty split (disabled)"]],
      ["Textarea", ["Artist bio", "Lyrics (disabled)", "maxLength={280}"]],
      ["Stepper \u00b7 OtpInput", ["Ticket quantity", "6-digit verification code", "Rp75,000"]],
      ["DatePicker \u00b7 Calendar", ["Gradient selected", "Today outline", "Release date"]],
      ["Combobox \u00b7 Autocomplete", ["Featured artist", "Quick picks", "Sinta Laras"]],
      ["MediaUpload \u00b7 Dropzone", ["Simulate a sample upload", "kawaranai-rizumu.ogg"]],
    ];
    for (const [name, labels] of checks) {
      const html = renderToStaticMarkup(React.createElement(foundationsFormsExamples[name]));
      for (const label of labels) {
        assert.ok(html.includes(label) || foundationsFormsExampleCode[name].includes(label), `${name}: ${label}`);
        assert.ok(foundationsFormsExampleCode[name].includes(label), `${name} code: ${label}`);
      }
    }
  });

  it("matches the old Space Stepper and OtpInput sizes", () => {
    const stepper = renderToStaticMarkup(React.createElement(Stepper, { defaultValue: 2 }));
    assert.match(stepper, /height:2\.75rem/);
    assert.match(stepper, /border-radius:0\.5625rem/);
    assert.match(stepper, /width:max\(3\.5rem/);
    assert.doesNotMatch(stepper, /border-radius:999/);
    const otp = renderToStaticMarkup(React.createElement(OtpInput, { defaultValue: "12" }));
    assert.match(otp, /width:3rem/);
    assert.match(otp, /height:3\.5rem/);
    assert.match(otp, /font-size:1\.375rem/);
    assert.match(otp, /border-radius:0\.625rem/);
  });

  it("renders clear month and year picker controls", () => {
    const html = renderToStaticMarkup(
      React.createElement(MonthYearPicker, {
        value: new Date(2027, 0, 1),
        onChange: () => {},
        min: new Date(2026, 5, 1),
        max: new Date(2028, 5, 30),
      }),
    );
    assert.match(html, />January</);
    assert.match(html, />2027</);
    assert.match(html, />Jan</);
    assert.match(html, />Dec</);
    assert.doesNotMatch(html, /<select/);
  });

  it("renders a clear button and measured suffix space for TextField", () => {
    const html = renderToStaticMarkup(
      React.createElement(TextField, {
        label: "Username",
        defaultValue: "oru",
        clearable: true,
        suffix: React.createElement("span", null, ".stackdio.id"),
      }),
    );
    assert.match(html, /aria-label="Clear"/);
    assert.match(html, /\.stackdio\.id/);
  });

  it("renders Radius as the old colored blocks", () => {
    const html = renderToStaticMarkup(React.createElement(Radius, { showTitle: false }));
    assert.match(html, /w-\[3\.5rem\]/);
    assert.match(html, /6 chip/);
    assert.match(html, /9 button\/input/);
    assert.match(html, /16 hero\/modal/);
  });
});
