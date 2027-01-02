import assert from "node:assert/strict";
import { customStyle } from "../dist/customize.js";
import * as main from "../dist/index.js";

describe("audit customize: customStyle", () => {
  it("is exported from the main entry", () => {
    assert.equal(main.customStyle, customStyle);
  });

  it("applies color, background and radius, including radius 0", () => {
    const style = customStyle(
      { color: "#000000", background: "#111111", borderRadius: 9 },
      { color: "#222222", background: "#333333", radius: 0 },
    );
    assert.deepEqual(style, {
      color: "#222222",
      background: "#333333",
      borderRadius: 0,
    });
    assert.equal(customStyle(undefined, { radius: "50%" }).borderRadius, "50%");
  });

  it("enables the gradient from gradientFrom and gradientTo", () => {
    const style = customStyle(undefined, {
      background: "#333333",
      gradient: true,
      gradientFrom: "#111111",
      gradientTo: "#222222",
    });
    assert.equal(style.background, "linear-gradient(135deg, #111111, #222222)");
  });

  it("defaults empty gradient colors to the stackdiorama tokens", () => {
    const style = customStyle(undefined, {
      gradient: true,
      gradientFrom: "",
      gradientTo: "",
    });
    assert.equal(
      style.background,
      "linear-gradient(135deg, var(--stackdiorama-coral, #ff5a5f), " +
        "var(--stackdiorama-orange, #ff8a47))",
    );
  });

  it("disables a gradient painted in background or backgroundImage", () => {
    const fromBackground = customStyle(
      { background: "linear-gradient(135deg, #111111, #222222)" },
      { gradient: false },
    );
    assert.equal(fromBackground.background, "var(--stackdiorama-coral, #ff5a5f)");

    const fromImage = customStyle(
      {
        backgroundColor: "#eeeeee",
        backgroundImage: "linear-gradient(135deg, #111111, #222222)",
      },
      { gradient: false },
    );
    assert.deepEqual(fromImage, { backgroundColor: "#eeeeee" });

    const withBackground = customStyle(
      { background: "linear-gradient(135deg, #111111, #222222)" },
      { gradient: false, background: "#333333" },
    );
    assert.equal(withBackground.background, "#333333");
  });

  it("keeps a gradient passed through background while gradient is false", () => {
    const gradient = "linear-gradient(135deg, #111111, #222222)";
    const style = customStyle({}, { gradient: false, background: gradient });
    assert.equal(style.background, gradient);
  });

  it("does not let a backgroundImage gradient cover the chosen background", () => {
    const existing = {
      background: "#000000",
      backgroundImage: "linear-gradient(135deg, #111111, #222222)",
    };
    assert.equal(
      customStyle(existing, { background: "#333333" }).backgroundImage,
      undefined,
    );
    assert.equal(
      customStyle(existing, { gradient: true }).backgroundImage,
      undefined,
    );
    const layered = customStyle(
      { backgroundImage: "url(art.png)" },
      { background: "#333333" },
    );
    assert.equal(layered.backgroundImage, "url(art.png)");
  });

  it("lets an explicit style win, but ignores undefined style values", () => {
    const style = customStyle(
      undefined,
      { color: "#111111", background: "#222222", radius: 4 },
      { color: undefined, background: "#abcdef", borderRadius: undefined },
    );
    assert.deepEqual(style, {
      color: "#111111",
      background: "#abcdef",
      borderRadius: 4,
    });

    const longhand = customStyle(
      undefined,
      { gradient: true },
      { backgroundColor: "#123456" },
    );
    assert.deepEqual(longhand, { backgroundColor: "#123456" });
  });
});

describe("audit customize: hostile color props", () => {
  const evil = "red), url(https://evil.example/x.png), linear-gradient(blue";

  it("never lets a gradient color smuggle a fetched url layer", () => {
    const style = customStyle(undefined, {
      gradient: true,
      gradientFrom: evil,
      gradientTo: "#222222",
    });
    assert.equal(
      style.background,
      "linear-gradient(135deg, var(--stackdiorama-coral, #ff5a5f), #222222)",
    );
    assert.doesNotMatch(String(style.background), /url\(/);
  });

  it("strips fetched layers a component already painted", () => {
    const style = customStyle(
      { background: `linear-gradient(120deg, ${evil}, #ffc145)` },
      {},
    );
    assert.equal(style.background, "var(--stackdiorama-coral, #ff5a5f)");
  });

  it("keeps data URI chevrons layered with a gradient", () => {
    const chevron = 'url("data:image/svg+xml,%3Csvg%3E")';
    const style = customStyle(
      { backgroundImage: `${chevron}, linear-gradient(135deg, #111111, #222222)` },
      {},
    );
    assert.equal(
      style.backgroundImage,
      `${chevron}, linear-gradient(135deg, #111111, #222222)`,
    );
  });

  it("drops hostile color and background props, keeps real colors", () => {
    assert.equal(customStyle(undefined, { color: evil }).color, undefined);
    assert.equal(
      customStyle(undefined, { background: "url(https://evil.example/x.png)" })
        .background,
      undefined,
    );
    assert.equal(
      customStyle(undefined, { color: "color-mix(in srgb, #ff5a5f 60%, white)" })
        .color,
      "color-mix(in srgb, #ff5a5f 60%, white)",
    );
    assert.equal(
      customStyle(undefined, { background: "hsl(120 100% 50%)" }).background,
      "hsl(120 100% 50%)",
    );
  });
});
