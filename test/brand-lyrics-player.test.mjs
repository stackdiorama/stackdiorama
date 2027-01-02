import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import {
  Lyrics,
  trackListSizes,
  trackListStyleVariants,
  trackListVariants,
  trackMetadataSizes,
  trackMetadataVariants,
  trackRowStyles,
  trackStylesSizes,
} from "../dist/index.js";
import { DanaIcon } from "../dist/Icons/DanaIcon.js";

describe("brand original, lyrics and player style lists", () => {
  it("exports the style lists the entry point re-exports", () => {
    assert.deepEqual([...trackListVariants], ["default", "compact", "card", "plain"]);
    assert.deepEqual([...trackListStyleVariants], ["compact", "card"]);
    assert.deepEqual([...trackListSizes], ["sm", "md", "lg"]);
    assert.deepEqual([...trackRowStyles], [
      "row", "compact", "card", "detailed", "minimal", "numbered",
      "thunder", "laser", "dot", "cubic", "particle", "waveform",
      "comfortable", "radio-row",
    ]);
    assert.deepEqual([...trackStylesSizes], ["sm", "md", "lg"]);
    assert.deepEqual([...trackMetadataVariants], ["card", "compact", "stacked", "plain"]);
    assert.deepEqual([...trackMetadataSizes], ["sm", "md", "lg"]);
  });

  it("keeps the original brand glyph without an inner border pill", () => {
    const html = renderToStaticMarkup(
      React.createElement(DanaIcon, { variant: "original" }),
    );
    assert.doesNotMatch(html, /background:#ffffff/);
    assert.doesNotMatch(html, /border:/);
    assert.doesNotMatch(html, /padding:/);
  });

  it("bolds the karaoke word being sung, like the Space lyric line", () => {
    const html = renderToStaticMarkup(React.createElement(Lyrics, {
      lines: [{ time: 0, end: 4, text: "First line here" }],
      currentTime: 1,
    }));
    assert.match(html, /stackdiorama-lyrics__word[^"]*now/);
    assert.match(html, /font-weight:800/);
  });
});
