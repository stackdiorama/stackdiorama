import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";

import { OtpInput } from "../dist/OtpInput.js";
import { Pagination } from "../dist/Pagination.js";
import { Player } from "../dist/Player.js";
import { Popover } from "../dist/Popover.js";
import { ProgressBar } from "../dist/ProgressBar.js";
import { Radio } from "../dist/Radio.js";

const render = (component, props, children) =>
  renderToStaticMarkup(React.createElement(component, props, children));

describe("retry 11 slice 11: OtpInput Pagination Player Popover ProgressBar Radio", () => {
  it("Radio size and label geometry are rem-based, zero label renders", () => {
    const html = render(Radio, { size: 32, label: 0, name: "choice" });
    assert.match(html, /--stackdiorama-check-size:2rem/);
    assert.doesNotMatch(html, /32px|rounded-\[12px\]|text-\[14px\]/);
    assert.match(html, /rounded-\[0\.5625rem\]/);
    assert.match(html, /<span>0<\/span>/);
  });

  it("Radio disabled row is muted without hover background", () => {
    const html = render(Radio, { disabled: true, label: "Off" });
    assert.match(html, /\[color:var\(--stackdiorama-muted\)\]/);
    assert.doesNotMatch(html, /hover:\[background/);
  });

  it("Popover disabled never shows the panel, even with defaultOpen", () => {
    const html = render(
      Popover,
      { content: "Panel body", defaultOpen: true, disabled: true },
      "Open",
    );
    assert.doesNotMatch(html, /Panel body/);
    assert.match(html, /aria-expanded="false"/);
    assert.match(html, /aria-disabled="true"/);
  });

  it("Popover text trigger is keyboard focusable, native button is not doubled", () => {
    const text = render(Popover, { content: "Panel" }, "Open");
    assert.match(text, /stackdiorama-popover__trigger"[^>]*tabindex="0"/);
    assert.match(text, /stackdiorama-popover__trigger"[^>]*role="button"/);
    const button = render(
      Popover,
      { content: "Panel" },
      React.createElement("button", { type: "button" }, "Open"),
    );
    assert.doesNotMatch(button, /stackdiorama-popover__trigger"[^>]*tabindex/);
  });

  it("Popover non-finite offset falls back instead of poisoning calc()", () => {
    const html = render(
      Popover,
      { content: "Panel", defaultOpen: true, offset: Number.NaN },
      "Open",
    );
    assert.match(html, /calc\(100% \+ 10px\)/);
    assert.doesNotMatch(html, /NaN/);
  });

  it("ProgressBar non-positive max falls back to the 100 scale", () => {
    for (const max of [0, -5, Number.NaN, Number.POSITIVE_INFINITY]) {
      const html = render(ProgressBar, { value: 50, max, onSeek: () => {} });
      assert.match(html, /aria-valuemax="100"/, String(max));
      assert.match(html, /aria-valuenow="50"/, String(max));
    }
  });

  it("ProgressBar indeterminate omits aria-valuenow and guards height", () => {
    const html = render(ProgressBar, {
      value: 40,
      variant: "indeterminate",
      height: Number.NaN,
    });
    assert.doesNotMatch(html, /aria-valuenow/);
    assert.doesNotMatch(html, /NaN/);
    assert.match(html, /height:0\.625rem/);
  });

  it("OtpInput error does not leave a dangling hint description", () => {
    const html = render(OtpInput, { hint: "Check SMS", error: "Wrong code" });
    assert.doesNotMatch(html, /-hint/);
    assert.match(html, /aria-describedby="[^"]*-error"/);
    assert.match(html, /Wrong code/);
  });

  it("OtpInput disabled hidden field does not submit the code", () => {
    const html = render(OtpInput, {
      name: "code",
      defaultValue: "123456",
      disabled: true,
    });
    assert.match(html, /<input type="hidden"[^>]*disabled=""/);
  });

  it("Pagination non-finite pageCount renders no Infinity page", () => {
    const html = render(Pagination, {
      pageCount: Number.POSITIVE_INFINITY,
      showFirstLast: true,
    });
    assert.doesNotMatch(html, /Infinity/);
    assert.doesNotMatch(html, /aria-label="Page /);
  });

  it("Player non-finite progress, volume and track index stay usable", () => {
    const html = render(Player, {
      tracks: [
        { title: "First track", artist: "ORU", src: "/first.mp3" },
        { title: "Second track", artist: "ORU", src: "/second.mp3" },
      ],
      currentTrackIndex: Number.NaN,
      progress: Number.NaN,
      volume: Number.NaN,
      showVolume: true,
    });
    assert.match(html, /First track/);
    assert.doesNotMatch(html, /NaN/);
  });
});
