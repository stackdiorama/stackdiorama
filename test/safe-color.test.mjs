import assert from "node:assert/strict";
import { customStyle, safeColor } from "../dist/customize.js";

describe("safeColor", () => {
  it("keeps plain colors, positions and color functions", () => {
    for (const color of [
      "#ff5a5f",
      "#f55",
      "red",
      "transparent",
      "currentColor",
      "red 50%",
      "rgb(255 90 95 / 0.5)",
      "hsl(357 100% 68%)",
      "oklch(0.7 0.15 20)",
      "var(--stackdiorama-coral, #ff5a5f)",
      "color-mix(in srgb, var(--brand) 60%, white)",
      "light-dark(#ffffff, #111111)",
    ]) {
      assert.equal(safeColor(color, "fallback"), color, color);
    }
  });

  it("falls back for empty and missing values", () => {
    assert.equal(safeColor(undefined, "fallback"), "fallback");
    assert.equal(safeColor("", "fallback"), "fallback");
    assert.equal(safeColor("   ", "fallback"), "fallback");
  });

  it("rejects values that break out of the gradient", () => {
    for (const color of [
      'red), url("https://example.com/pwn.png"), linear-gradient(135deg, red',
      "red, url(https://example.com/pwn.png)",
      "url(https://example.com/pwn.png)",
      "red; background-image: url(https://example.com/pwn.png)",
      "var(--brand)), url(https://example.com/pwn.png)",
      "rgb(255, 0, 0",
      "image-set(url(https://example.com/pwn.png) 1x)",
      "red !important",
    ]) {
      assert.equal(safeColor(color, "fallback"), "fallback", color);
    }
  });

  it("keeps an injected gradient color out of customStyle", () => {
    const style = customStyle(undefined, {
      gradient: true,
      gradientFrom:
        'red), url("https://example.com/pwn.png"), linear-gradient(135deg, red',
      gradientTo: "#123456",
    });
    assert.equal(
      style.background,
      "linear-gradient(135deg, var(--stackdiorama-coral, #ff5a5f), #123456)",
    );
    assert.ok(!style.background.includes("url("));
  });
});

import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import {
  optionalColor,
  safeBackground,
  safeGradient,
  safePaint,
  safeStyleValue,
} from "../dist/customize.js";
import { Avatar } from "../dist/Avatar.js";
import { Badge } from "../dist/Badge.js";
import { Chip } from "../dist/Chip.js";
import { Divider } from "../dist/Divider.js";
import { Slider } from "../dist/Slider.js";

describe("safeBackground / safeGradient / optionalColor", () => {
  const evil = "red), url(https://evil.example/x.png), linear-gradient(blue";

  it("keeps legit colors and gradients, drops fetched layers", () => {
    assert.equal(safeBackground("#ff5a5f"), "#ff5a5f");
    assert.equal(
      safeBackground("linear-gradient(90deg, #f59e0b, #ef4444)"),
      "linear-gradient(90deg, #f59e0b, #ef4444)",
    );
    assert.equal(
      safeBackground("radial-gradient(circle, #000 1px, transparent 1px) 0 0 / 20px 20px"),
      "radial-gradient(circle, #000 1px, transparent 1px) 0 0 / 20px 20px",
    );
    assert.equal(safeBackground("url(https://evil.example/x.png)"), undefined);
    assert.equal(safeBackground(evil), undefined);
    assert.equal(safeBackground("image-set(url(https://evil.example/x.png) 1x)"), undefined);
    assert.equal(safeBackground(undefined), undefined);
    assert.equal(
      safeBackground('url("data:image/svg+xml,%3Csvg%3E"), linear-gradient(90deg, #111111, #222222)'),
      'url("data:image/svg+xml,%3Csvg%3E"), linear-gradient(90deg, #111111, #222222)',
    );
    assert.equal(safeBackground(42), undefined);
  });

  it("strips fetched layers from a painted gradient, keeps legit ones", () => {
    const legit = "linear-gradient(135deg, #0ea5e9, #22c55e)";
    assert.equal(safeGradient(legit), legit);
    assert.ok(!safeGradient(`linear-gradient(135deg, ${evil}, #222)`).includes("url("));
    assert.ok(
      !safeGradient("linear-gradient(135deg, #111, red), url(https://evil.example/x.png)").includes(
        "evil.example",
      ),
    );
  });

  it("optionalColor, safeStyleValue and safePaint reject injection", () => {
    assert.equal(optionalColor("#123456"), "#123456");
    assert.equal(optionalColor(evil), undefined);
    assert.equal(optionalColor("red; background:url(https://evil.example/x.png)"), undefined);
    assert.equal(safeStyleValue("1px solid #123456"), "1px solid #123456");
    assert.equal(safeStyleValue("1px solid red; background:url(https://evil.example/x.png)"), undefined);
    assert.equal(safePaint("url(#gradient-id)"), "url(#gradient-id)");
    assert.equal(safePaint("url(https://evil.example/x.svg)"), undefined);
    assert.equal(safePaint("#123456"), "#123456");
  });

  it("components never paint a hostile color prop into style", () => {
    const renders = [
      React.createElement(Avatar, { alt: "A", fallback: "A", gradient: true, gradientFrom: evil }),
      React.createElement(Badge, { gradient: true, gradientVia: evil }, "Badge"),
      React.createElement(Chip, { background: "url(https://evil.example/x.png)" }, "Chip"),
      React.createElement(Chip, { color: evil, background: evil }, "Chip"),
      React.createElement(Slider, { color: evil, background: evil, label: "Volume" }),
      React.createElement(Divider, { color: evil }, "or"),
    ];
    for (const element of renders) {
      const html = renderToStaticMarkup(element);
      assert.ok(!html.includes("evil.example"), html);
    }
  });

  it("components still paint legit colors and gradients", () => {
    const avatar = renderToStaticMarkup(
      React.createElement(Avatar, {
        alt: "L",
        fallback: "L",
        gradient: true,
        gradientFrom: "#0ea5e9",
        gradientTo: "#22c55e",
      }),
    );
    assert.ok(avatar.includes("linear-gradient(135deg, #0ea5e9, #22c55e)"), avatar);
    const chip = renderToStaticMarkup(
      React.createElement(
        Chip,
        { background: "linear-gradient(90deg,#f59e0b,#ef4444)", color: "#ffffff" },
        "Chip",
      ),
    );
    assert.ok(chip.includes("linear-gradient(90deg,#f59e0b,#ef4444)"), chip);
    const divider = renderToStaticMarkup(
      React.createElement(Divider, { gradient: true, gradientFrom: "#111111", gradientTo: "#222222" }, "or"),
    );
    assert.ok(divider.includes("--stackdiorama-divider-line:linear-gradient"), divider);
  });
});
