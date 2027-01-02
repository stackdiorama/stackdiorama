import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Tooltip } from "../dist/Tooltip.js";

const root = new URL("../", import.meta.url);
const render = (props, children = "Trigger") =>
  renderToStaticMarkup(React.createElement(Tooltip, { label: "Save changes", ...props }, children));

describe("audit: Tooltip", () => {
  it("renders the trigger children with the label and top placement by default", () => {
    const html = render({});
    assert.match(html, /stackdiorama-tooltip--top/);
    assert.match(html, /data-tooltip="Save changes"/);
    assert.match(html, /data-placement="top"/);
    assert.match(html, />Trigger</);
    assert.match(html, /--stackdiorama-tooltip-radius:9px/);
    assert.match(html, /--stackdiorama-tooltip-offset:9px/);
  });

  it("honors placement over the legacy position alias", () => {
    assert.match(render({ placement: "left" }), /stackdiorama-tooltip--left/);
    assert.match(render({ position: "bottom" }), /stackdiorama-tooltip--bottom/);
    const both = render({ placement: "right", position: "bottom" });
    assert.match(both, /stackdiorama-tooltip--right/);
    assert.doesNotMatch(both, /stackdiorama-tooltip--bottom/);
  });

  it("customizes color, background, radius and offset on the bubble", () => {
    const html = render({ color: "#eeeeee", background: "#111111", radius: 4, offset: 14 });
    assert.match(html, /--stackdiorama-tooltip-bg:#111111/);
    assert.match(html, /--stackdiorama-tooltip-color:#eeeeee/);
    assert.match(html, /--stackdiorama-tooltip-radius:4px/);
    assert.match(html, /--stackdiorama-tooltip-offset:14px/);
    assert.match(render({ radius: "50%" }), /--stackdiorama-tooltip-radius:50%/);
  });

  it("builds the gradient from gradientFrom, gradientVia and gradientTo", () => {
    const html = render({
      gradient: true, gradientFrom: "#111111", gradientVia: "#222222",
      gradientTo: "#333333", background: "#444444",
    });
    assert.match(html, /linear-gradient\(120deg, #111111, #222222 55%, #333333\)/);
    assert.doesNotMatch(html, /--stackdiorama-tooltip-bg:#444444/);
    const ends = render({ gradient: true, gradientFrom: "#111111", gradientTo: "#333333" });
    assert.match(ends, /linear-gradient\(120deg, #111111, #FF8A47 55%, #333333\)/);
  });

  it("merges className, style and attributes, with style winning", () => {
    const html = render({
      className: "extra",
      background: "#111111",
      style: { "--stackdiorama-tooltip-bg": "#abcdef", marginTop: 2 },
      attributes: { id: "tip-1", className: "from-attributes", "data-track": "save", title: "Hint" },
    }, React.createElement("button", { type: "button" }, "Save"));
    assert.match(html, /class="stackdiorama-tooltip [^"]*from-attributes extra"/);
    assert.match(html, /id="tip-1"/);
    assert.match(html, /data-track="save"/);
    assert.match(html, /title="Hint"/);
    assert.match(html, /--stackdiorama-tooltip-bg:#abcdef/);
    assert.match(html, /margin-top:2px/);
    assert.match(html, /<button type="button">Save<\/button>/);
  });

  it("holds the bubble back while a show delay is pending", () => {
    const delayed = render({ delay: 400, background: "#111111", color: "#eeeeee" });
    assert.match(delayed, /--stackdiorama-tooltip-bg:transparent/);
    assert.match(delayed, /--stackdiorama-tooltip-color:transparent/);
    const immediate = render({ delay: 0, background: "#111111", color: "#eeeeee" });
    assert.match(immediate, /--stackdiorama-tooltip-bg:#111111/);
    assert.match(immediate, /--stackdiorama-tooltip-color:#eeeeee/);
  });

  it("declares and wires onOpenChange, onShow, onHide, placement and delay", () => {
    const source = readFileSync(new URL("src/Tooltip.tsx", root), "utf8");
    for (const prop of ["onOpenChange", "onShow", "onHide", "placement", "delay",
      "color", "background", "gradient", "gradientFrom", "gradientTo",
      "radius", "children", "className", "style", "attributes"]) {
      assert.match(source, new RegExp(`^\\s+${prop}\\??:`, "m"), `missing ${prop}`);
    }
    assert.match(source, /events\.current\.onShow\?\.\(\)/);
    assert.match(source, /events\.current\.onHide\?\.\(\)/);
    assert.match(source, /events\.current\.onOpenChange\?\.\(true\)/);
    assert.match(source, /events\.current\.onOpenChange\?\.\(false\)/);
    assert.match(source, /setTimeout\(show, wait\)/);
    assert.match(source, /"Escape"/);
    assert.ok([...source].every((char) => char.charCodeAt(0) < 128), "source must be ASCII");
  });
});
