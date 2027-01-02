import assert from "node:assert/strict";
import { mkdirSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { buildSync } from "esbuild";

const root = new URL("../", import.meta.url);
const cacheDir = join(root.pathname, "node_modules", ".cache");
mkdirSync(cacheDir, { recursive: true });
const outfile = join(cacheDir, `stackdiorama-slice-hero-icon-${process.pid}.mjs`);
buildSync({
  stdin: {
    contents: [
      'export { FileUpload } from "./src/FileUpload.tsx";',
      'export { Hero } from "./src/Hero.tsx";',
      'export { HeroCanvasLogo, HeroAlbum, HeroRadio } from "./src/HeroCanvasLogo.tsx";',
      'export { Icon, LoadingIcon } from "./src/Icon.tsx";',
      'export { IconButton } from "./src/IconButton.tsx";',
    ].join("\n"),
    resolveDir: root.pathname,
    loader: "ts",
  },
  bundle: true,
  format: "esm",
  platform: "node",
  external: ["react"],
  outfile,
  logLevel: "silent",
});
const { FileUpload, Hero, HeroCanvasLogo, HeroAlbum, HeroRadio, Icon, IconButton } =
  await import(pathToFileURL(outfile).href);
const render = (component, props, children) =>
  renderToStaticMarkup(React.createElement(component, props, children));
const fakeEvent = () => ({
  stopped: false,
  stopPropagation() { this.stopped = true; },
  preventDefault() {},
});

describe("slice FileUpload/Hero/HeroCanvasLogo/Icon/IconButton", () => {
  it("IconButton gradient variant actually renders the gradient", () => {
    const html = render(IconButton, {
      label: "Play", variant: "gradient",
      gradientFrom: "#111111", gradientVia: "#222222",
      gradientTo: "#333333", gradientAngle: 45,
    }, "P");
    assert.match(html, /linear-gradient\(45deg, #111111, #222222 55%, #333333\)/);
  });

  it("IconButton gradient={false} strips variant and background gradients", () => {
    const variant = render(IconButton, { label: "Play", variant: "gradient", gradient: false }, "P");
    assert.doesNotMatch(variant, /linear-gradient/);
    const background = render(IconButton, {
      label: "Play", gradient: false,
      background: "linear-gradient(90deg, #111111, #222222)",
    }, "P");
    assert.doesNotMatch(background, /linear-gradient/);
  });

  it("IconButton attributes merge handlers, class, and data attributes", () => {
    const calls = [];
    const element = IconButton({
      label: "Play",
      attributes: {
        className: "from-attributes",
        "data-kind": "play",
        onClick: () => calls.push("attributes-click"),
        onMouseEnter: () => calls.push("attributes-enter"),
      },
      onClick: () => calls.push("props-click"),
      onMouseEnter: () => calls.push("props-enter"),
      children: "P",
    });
    element.props.onClick(fakeEvent());
    element.props.onMouseEnter(fakeEvent());
    assert.deepEqual(calls, [
      "attributes-click", "props-click",
      "attributes-enter", "props-enter",
    ]);
    assert.match(element.props.className, /from-attributes/);
    assert.equal(element.props["data-kind"], "play");
  });

  it("Icon merges every attributes handler with the top-level handler", () => {
    const calls = [];
    const element = Icon({
      attributes: {
        onMouseEnter: () => calls.push("attributes-enter"),
        onFocus: () => calls.push("attributes-focus"),
      },
      onMouseEnter: () => calls.push("props-enter"),
      onFocus: () => calls.push("props-focus"),
      children: "x",
    });
    element.props.onMouseEnter(fakeEvent());
    element.props.onFocus(fakeEvent());
    assert.deepEqual(calls, [
      "attributes-enter", "props-enter",
      "attributes-focus", "props-focus",
    ]);
  });

  it("Icon gradientVia/Angle apply and gradient={false} strips background gradient", () => {
    const gradient = render(Icon, {
      gradient: true, gradientFrom: "#111111", gradientVia: "#222222",
      gradientTo: "#333333", gradientAngle: 30,
    }, "x");
    assert.match(gradient, /linear-gradient\(30deg, #111111, #222222 55%, #333333\)/);
    const solid = render(Icon, {
      gradient: false,
      background: "linear-gradient(90deg, #111111, #222222)",
    }, "x");
    assert.doesNotMatch(solid, /linear-gradient/);
    const longhand = render(Icon, {
      gradient: true, gradientVia: "#222222",
      style: { backgroundColor: "#abcdef" },
    }, "x");
    assert.match(longhand, /background-color:#abcdef/);
    assert.doesNotMatch(longhand, /linear-gradient/);
  });

  it("Hero gradientVia/Angle apply; gradient={false} falls back solid", () => {
    const gradient = render(Hero, {
      title: "Stackdio", gradient: true, gradientFrom: "#111111",
      gradientVia: "#222222", gradientTo: "#333333", gradientAngle: 60,
    });
    assert.match(gradient, /linear-gradient\(60deg, #111111, #222222 55%, #333333\)/);
    const solid = render(Hero, {
      title: "Stackdio", gradient: false,
      background: "linear-gradient(90deg, #111111, #222222)",
    });
    assert.doesNotMatch(solid, /linear-gradient\(90deg/);
  });

  it("Hero custom actions do not bubble into the root onClick", () => {
    const element = Hero({
      title: "Stackdio",
      actions: React.createElement("button", { type: "button" }, "Go"),
      onClick: () => {},
    });
    const findStopper = (node) => {
      if (!node || typeof node !== "object") return null;
      if (typeof node.props?.onClick === "function" && node.type === "div") return node;
      const children = React.Children.toArray(node.props?.children);
      for (const child of children) {
        const found = findStopper(child);
        if (found) return found;
      }
      return null;
    };
    const stopper = findStopper(element);
    assert.ok(stopper, "actions container stops propagation");
    const event = fakeEvent();
    stopper.props.onClick(event);
    assert.equal(event.stopped, true);
  });

  it("HeroCanvasLogo variants support gradientVia/Angle and keep data-variant", () => {
    for (const [component, props] of [
      [HeroCanvasLogo, { title: "Stackdio" }],
      [HeroAlbum, { title: "Album" }],
      [HeroRadio, { title: "Radio" }],
    ]) {
      const html = render(component, {
        ...props, gradient: true, gradientFrom: "#111111",
        gradientVia: "#222222", gradientTo: "#333333", gradientAngle: 75,
        attributes: { "data-variant": "hijacked" },
      });
      assert.match(html, /linear-gradient\(75deg, #111111, #222222 55%, #333333\)/);
      assert.doesNotMatch(html, /data-variant="hijacked"/);
      const solid = render(component, {
        ...props, gradient: false,
        background: "linear-gradient(90deg, #111111, #222222)",
      });
      assert.doesNotMatch(solid, /linear-gradient\(90deg/);
    }
  });

  it("FileUpload gradientVia/Angle apply; gradient={false} strips background gradient", () => {
    const gradient = render(FileUpload, {
      gradient: true, gradientFrom: "#111111", gradientVia: "#222222",
      gradientTo: "#333333", gradientAngle: 15,
    });
    assert.match(gradient, /linear-gradient\(15deg, #111111, #222222 55%, #333333\)/);
    const solid = render(FileUpload, {
      gradient: false,
      background: "linear-gradient(90deg, #111111, #222222)",
    });
    assert.doesNotMatch(solid, /linear-gradient/);
  });
});
