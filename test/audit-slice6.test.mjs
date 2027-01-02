import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Divider } from "../dist/Divider.js";
import { DynamicIsland } from "../dist/DynamicIsland.js";
import { EmptyState } from "../dist/EmptyState.js";
import { EqSliders } from "../dist/EqSliders.js";

const read = (name) => readFileSync(new URL(`../src/${name}`, import.meta.url), "utf8");

describe("slice 6 audit", () => {
  it("DynamicIsland renders animated equalizer bars only while playing", () => {
    const playing = renderToStaticMarkup(React.createElement(DynamicIsland, {
      state: "player", title: "Kawaranai Rizumu", subtitle: "ORU", playing: true, progress: 42,
    }));
    assert.match(playing, /stackdiorama-island__bars/);
    const paused = renderToStaticMarkup(React.createElement(DynamicIsland, {
      state: "player", title: "Kawaranai Rizumu", subtitle: "ORU", playing: false,
    }));
    assert.doesNotMatch(paused, /stackdiorama-island__bars/);
    assert.match(read("styles.css"), /@keyframes stackdiorama-eq/);
  });

  it("DynamicIsland notifies pause listeners on end and autoplay refusal", () => {
    const source = read("DynamicIsland.tsx");
    assert.match(source, /NotAllowedError[\s\S]{0,200}onPlayPause\?\.\(false\)/);
    assert.match(source, /onEnded=\{\(\) => \{[\s\S]{0,300}onPause\?\.\(\)/);
  });

  it("slice spacing uses rem, not px", () => {
    for (const name of ["Divider.tsx", "Drawer.tsx", "DropdownMenu.tsx", "DynamicIsland.tsx", "EmptyState.tsx", "EqSliders.tsx"]) {
      // Spacing values only: a px font size or border later in the same
      // class string is not spacing. Covers arbitrary-value classes such
      // as gap-[0.75rem] / [margin:1rem_0] and style values such as
      // padding: "1rem" / marginTop: "0.75rem".
      assert.doesNotMatch(
        read(name),
        /(?:gap|padding|margin)(?:-[a-z]+)?(?:-\[|:)[^\s"'\]]*\dpx|(?:gap|padding|margin(?:Top|Bottom|Left|Right)?|presetPadding):\s*"[^"]*\dpx/,
        name,
      );
    }
    assert.match(renderToStaticMarkup(React.createElement(Divider, { label: "ORU" })), /margin:1rem_0|gap-\[0\.75rem\]/);
    assert.match(renderToStaticMarkup(React.createElement(EmptyState, { title: "Empty" })), /padding:2\.125rem_1\.25rem/);
    assert.match(renderToStaticMarkup(React.createElement(EqSliders, { variant: "card" })), /padding:1rem/);
  });
});
