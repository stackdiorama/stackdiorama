import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { DeviceFrameAndroid } from "../dist/DeviceFrame.js";

const render = (props, children = "SCREEN") =>
  renderToStaticMarkup(React.createElement(DeviceFrameAndroid, props, children));

describe("DeviceFrameAndroid", () => {
  it("renders the Android frame with punch camera, status bar and gesture bar", () => {
    const html = render({});
    assert.match(html, /stackdiorama-device__punch/);
    assert.match(html, /stackdiorama-device__statusbar/);
    assert.match(html, /11:15/);
    assert.match(html, /aspect-ratio:9 \/ 19\.4/);
    assert.match(html, /SCREEN/);
    // Hardware buttons stay decorative without handlers.
    assert.doesNotMatch(html, /aria-label="Power button"/);
    assert.doesNotMatch(html, /aria-label="Volume rocker"/);
  });

  it("fires power and volume hardware button events", () => {
    const calls = [];
    const tree = DeviceFrameAndroid({
      onPowerClick: () => calls.push("power"),
      onVolumeClick: () => calls.push("volume"),
      children: "SCREEN",
    });
    const buttons = [];
    const walk = (node) => {
      if (!node || typeof node !== "object") return;
      if (Array.isArray(node)) return node.forEach(walk);
      if (typeof node.type === "function") return walk(node.type(node.props));
      if (node.props?.["aria-label"]) buttons.push(node);
      walk(node.props?.children);
    };
    walk(tree);
    const power = buttons.find((b) => b.props["aria-label"] === "Power button");
    const volume = buttons.find((b) => b.props["aria-label"] === "Volume rocker");
    assert.ok(power, "power button");
    assert.ok(volume, "volume rocker");
    power.props.onClick({});
    volume.props.onClick({});
    assert.deepEqual(calls, ["power", "volume"]);

    const html = render({ onPowerClick: () => {}, labels: { power: "Power" } });
    assert.match(html, /<button[^>]*aria-label="Power"/);
  });

  it("is customizable: camera, power color, radius, screen, gradient", () => {
    const html = render({
      showCamera: false,
      powerButtonColor: "#123456",
      radius: 20,
      width: 320,
      time: "08:30",
      screenBackground: "#444444",
      screenColor: "#eeeeee",
      gradient: true,
      gradientFrom: "#111111",
      gradientTo: "#222222",
      className: "custom-android",
      attributes: { "data-testid": "android" },
    });
    assert.doesNotMatch(html, /stackdiorama-device__punch/);
    assert.match(html, /background:#123456/);
    assert.match(html, /border-radius:20px/);
    // Screen corners follow the shell radius (20 - 9).
    assert.match(html, /border-radius:11px/);
    assert.match(html, /width:320px/);
    assert.match(html, /08:30/);
    assert.match(html, /background:#444444/);
    assert.match(html, /color:#eeeeee/);
    assert.match(html, /linear-gradient\(150deg, #111111, #222222\)/);
    assert.match(html, /custom-android/);
    assert.match(html, /data-testid="android"/);

    const hidden = render({ showStatusBar: false, showIndicator: false });
    assert.doesNotMatch(hidden, /stackdiorama-device__statusbar/);
  });
});
