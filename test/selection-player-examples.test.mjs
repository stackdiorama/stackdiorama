import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { AudioTrackBar, audioTrackBarStyles, normalizeAudioTrackBarStyle } from "../dist/AudioTrackBar.js";
import { ColorPicker } from "../dist/ColorPicker.js";
import { RatingStars } from "../dist/Rating.js";
import { Select } from "../dist/Select.js";

const render = (component, props) =>
  renderToStaticMarkup(React.createElement(component, props));

describe("selection and player defaults match the old Space", () => {
  it("standard is the first and default audio track style", () => {
    assert.equal(audioTrackBarStyles.length, 21);
    assert.equal(audioTrackBarStyles[0], "standard");
    assert.equal(normalizeAudioTrackBarStyle(undefined), "standard");
    assert.equal(normalizeAudioTrackBarStyle("unknown"), "standard");
    const html = render(AudioTrackBar, { value: 38 });
    assert.match(html, /data-variant="standard"/);
  });

  it("rating stars are gold when filled and muted when empty", () => {
    const html = render(RatingStars, { label: "Your rating", defaultValue: 4 });
    assert.match(html, /--stackdiorama-gold/);
    assert.match(html, /--stackdiorama-border-2/);
    assert.match(html, /aria-label="4 of 5"/);
  });

  it("native select chevron never tiles", () => {
    const html = render(Select, {
      label: "Category",
      variant: "native",
      options: [{ value: "primitives", label: "Primitives" }],
    });
    assert.match(html, /background-repeat:no-repeat/);
    assert.match(html, /background-position:right 0\.875rem center/);
    assert.match(html, /background-size:1rem/);
  });

  it("color picker has eight square brand swatches and a real custom picker", () => {
    const html = render(ColorPicker, { label: "Accent color" });
    assert.equal((html.match(/role="radio"/g) ?? []).length, 8);
    assert.match(html, /width:2\.375rem;height:2\.375rem/);
    assert.match(html, /border-radius:0\.5625rem/);
    assert.match(html, /type="color"/);
    assert.match(html, /Pick a custom color/);
    assert.match(html, />Coral</);
    assert.match(html, />Custom</);
  });
});
