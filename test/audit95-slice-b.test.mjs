import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Alert } from "../dist/Alert.js";
import { BottomNav } from "../dist/BottomNav.js";
import { CircularProgress } from "../dist/CircularProgress.js";
import { ColorPicker } from "../dist/ColorPicker.js";
import { MultiSelect } from "../dist/MultiSelect.js";
import { Pagination } from "../dist/Pagination.js";
import { RadioCardGroup } from "../dist/RadioCardGroup.js";
import { RatingStars } from "../dist/Rating.js";
import { Select } from "../dist/Select.js";
import { Slider } from "../dist/Slider.js";
import { Tabs } from "../dist/Tabs.js";
import { Toast } from "../dist/Toast.js";

const render = (component, props, children) =>
  renderToStaticMarkup(React.createElement(component, props, children));
const styles = readFileSync(new URL("../src/styles.css", import.meta.url), "utf8");

describe("audit95 slice B selection", () => {
  it("native Select chevron paints once inline, never tiles", () => {
    const html = render(Select, {
      label: "Genre",
      options: ["Indie Pop", "Rock"],
      defaultValue: "Indie Pop",
    });
    assert.match(html, /background-repeat:no-repeat/);
    assert.match(html, /background-size:1rem 1rem/);
    assert.match(html, /background-position:right 0\.875rem center/);
    const gradient = render(Select, {
      options: ["A"],
      gradient: true,
      gradientFrom: "#111111",
      gradientTo: "#222222",
    });
    assert.match(gradient, /data:image\/svg\+xml/);
    assert.match(gradient, /linear-gradient/);
    assert.match(gradient, /background-repeat:no-repeat/);
  });

  it("custom Select has no invented option icon", () => {
    const html = render(Select, {
      variant: "custom",
      options: ["Indie Pop", "Rock"],
      defaultValue: "Indie Pop",
    });
    assert.doesNotMatch(html, /MusicIcon|music/);
  });

  it("Slider fill and thumb are solid by default, gradient on request", () => {
    const solid = render(Slider, { label: "Volume", defaultValue: 65 });
    assert.match(solid, /--stackdiorama-slider-from:var\(--stackdiorama-coral\)/);
    assert.match(solid, /--stackdiorama-slider-to:var\(--stackdiorama-coral\)/);
    const gradient = render(Slider, { label: "Volume", defaultValue: 65, gradient: true });
    assert.match(gradient, /--stackdiorama-slider-to:var\(--stackdiorama-orange\)/);
    assert.match(styles, /\.stackdiorama-slider::-webkit-slider-thumb,[\s\S]*?width: 1\.5rem;[\s\S]*?background: var\(--stackdiorama-slider-thumb/);
  });

  it("RatingStars is a real radiogroup with roving tabindex", () => {
    const html = render(RatingStars, { label: "Track rating", defaultValue: 3 });
    assert.match(html, /role="radiogroup"/);
    assert.equal((html.match(/role="radio"/g) || []).length, 5);
    assert.match(html, /aria-checked="true"/);
    assert.doesNotMatch(html, /[0-9]px/);
  });

  it("ColorPicker matches the Space swatches and offers a custom picker", () => {
    const html = render(ColorPicker, { label: "Accent color" });
    assert.match(html, /width:2\.375rem;height:2\.375rem/);
    assert.match(html, /Coral/);
    // Origin spectrum UI wins over the slice toggle pad: the spectrum
    // and hue slider are always visible and Custom is the native input.
    assert.match(html, /stackdiorama-color-picker__spectrum/);
    assert.match(html, /type="color"/);
    assert.match(html, />Custom</);
    const source = readFileSync(new URL("../src/ColorPicker.tsx", import.meta.url), "utf8");
    assert.match(source, /Color spectrum, saturation and brightness/);
    assert.match(source, /aria-label="Hue"/);
    assert.match(source, /pickSpectrum/);
  });

  it("MultiSelect searches inside the box like the Space", () => {
    const html = render(MultiSelect, {
      label: "Genre & mood",
      options: ["Indie Pop", "Rock", "Jazz"],
      defaultValue: ["Indie Pop"],
      maxSelected: 5,
    });
    assert.match(html, /stackdiorama-multi-select__search/);
    assert.match(html, /Remove Indie Pop/);
    assert.doesNotMatch(html, /1 selected/);
  });

  it("RadioCardGroup accepts label and renders card titles", () => {
    const html = render(RadioCardGroup, {
      options: [
        { value: "mono", label: "Mono", description: "One color" },
        { value: "original", label: "Original Logo", description: "Brand artwork" },
      ],
      defaultValue: "mono",
    });
    assert.match(html, />Mono</);
    assert.match(html, />Original Logo</);
    assert.match(html, /grid-cols-3/);
  });
});

describe("audit95 slice B feedback", () => {
  it("Alert resolves teal/gold tones and defaults to the Space icon", () => {
    const teal = render(Alert, { tone: "teal", title: "Saved" }, "Done.");
    assert.match(teal, /stackdiorama-alert--success/);
    assert.match(teal, /#E7F5F1/);
    assert.match(teal, /<svg/);
    const gold = render(Alert, { tone: "gold", title: "Status" }, "Ready.");
    assert.match(gold, /stackdiorama-alert--warning/);
    assert.match(gold, /#FFF6E5/);
  });

  it("Toast swipe is bounded by a clipping wrapper", () => {
    const html = render(Toast, { title: "Added", onDismiss: () => {} });
    assert.match(html, /stackdiorama-toast-clip/);
    assert.match(styles, /\.stackdiorama-toast-clip\.is-swiping \{\s*overflow: clip;/);
    const fixed = render(Toast, {
      title: "Added",
      onDismiss: () => {},
      style: { position: "fixed", right: "1rem", bottom: "1rem" },
    });
    assert.doesNotMatch(fixed, /stackdiorama-toast-clip/);
  });

  it("CircularProgress defaults to the Space 84 ring in rem", () => {
    const html = render(CircularProgress, { value: 72 });
    assert.match(html, /width:5\.25rem;height:5\.25rem/);
    assert.match(html, /72%/);
    assert.match(html, /var\(--stackdiorama-coral\)/);
    assert.doesNotMatch(html, /coral-strong/);
  });
});

describe("audit95 slice B navigation", () => {
  it("Tabs default to the Space segmented control", () => {
    const html = render(Tabs, { options: ["Tracks", "Album", "Video"] });
    assert.match(html, /stackdiorama-tabs--segmented/);
    assert.match(html, /surface-2/);
    const pill = render(Tabs, { variant: "pill", options: ["Tracks"] });
    assert.match(pill, /stackdiorama-tabs--pill/);
  });

  it("Pagination current page is Space coral at 2.5rem", () => {
    const html = render(Pagination, { defaultPage: 2, pageCount: 9 });
    assert.match(html, /aria-current="page"/);
    assert.match(html, /background:var\(--stackdiorama-coral\)/);
    assert.match(html, /min-width:2\.5rem;height:2\.5rem/);
  });

  it("BottomNav blocks script-scheme hrefs", () => {
    const html = render(BottomNav, {
      nav: [
        { label: "Home", href: "/" },
        { label: "Bad", href: "javascript:alert(1)" },
      ],
      active: "/",
    });
    assert.doesNotMatch(html, /javascript:/);
    assert.match(html, /Home/);
  });
});
