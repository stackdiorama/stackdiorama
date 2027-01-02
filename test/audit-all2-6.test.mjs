import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const src = (name) =>
  readFileSync(new URL(`../src/${name}`, import.meta.url), "utf8");
const css = src("styles.css");

describe("audit all2 slice 6: drag fill, seek, volume, buffering, sidebar", () => {
  it("volume thumb rules outrank the generic slider rules they override", () => {
    // The volume block sits before the generic .stackdiorama-slider block,
    // so equal specificity would let the generic 1.25rem thumb win while
    // --fill assumes a 1.5rem thumb and the fill would miss the thumb centre.
    for (const pseudo of [
      "::-webkit-slider-runnable-track",
      "::-webkit-slider-thumb",
      "::-moz-range-track",
      "::-moz-range-progress",
      "::-moz-range-thumb",
    ]) {
      assert.match(
        css,
        new RegExp(
          `\\.stackdiorama-slider\\.stackdiorama-player__volume-slider${pseudo.replace(/[-]/g, "\\-")}`,
        ),
      );
    }
    assert.match(
      css,
      /\.stackdiorama-slider\.stackdiorama-player__volume-slider::-webkit-slider-thumb \{[\s\S]*?width: 1\.25rem;/,
    );
    for (const file of ["Player.tsx", "AudioBar.tsx"]) {
      assert.match(
        src(file),
        /--fill" as string\]: `calc\(0\.75rem \+ \(100% - 1\.5rem\)/,
        file,
      );
    }
  });

  it("drag sliders follow the thumb and never scroll the page", () => {
    assert.match(src("Slider.tsx"), /calc\(0\.75rem \+ \(100% - 1\.5rem\)/);
    assert.match(src("Slider.tsx"), /setPreview\(Number\(event\.target\.value\)\)/);
    assert.doesNotMatch(src("RangeSlider.tsx"), /touchAction: "pan-y"/);
    assert.doesNotMatch(src("ProgressBar.tsx"), /"pan-y"/);
    assert.match(css, /\.stackdiorama-slider,\s*\.stackdiorama-range-slider__input \{\s*touch-action: none;/);
  });

  it("seek drag previews and commits on release", () => {
    assert.match(src("AudioTrackBar.tsx"), /onSeekPreview/);
    assert.match(src("AudioTrackBar.tsx"), /draggingRef\.current = true/);
    assert.match(src("Player.tsx"), /onSeekPreview=\{\(value\) => \{ setSeekPreview\(value\); onSeekPreview\?\.\(value\); \}\}/);
    assert.match(src("DynamicIsland.tsx"), /if \(commit\) \{ seekDragRef\.current = null; setSeekPreview\(null\); seek\(next\); onSeekEnd\?\.\(next\);/);
  });

  it("buffering shows a spinner and forwards waiting/stalled/canplay", () => {
    for (const file of ["Player.tsx", "AudioBar.tsx", "DynamicIsland.tsx"]) {
      const body = src(file);
      assert.match(body, /stackdiorama-spinner/, file);
      assert.match(body, /onWaiting=\{\([^)]*\) => \{ if \(/, file);
      assert.match(body, /onStalled=\{\([^)]*\) => \{ if \(/, file);
      assert.match(body, /onCanPlay=\{\(\) => \{ setBufferingState\(false\)/, file);
      assert.match(body, /onBuffering\?\.\(next/, file);
    }
  });

  it("closed sidebar is icon-only on mobile, breakpoint in rem", () => {
    assert.match(
      css,
      /@media \(max-width: 45rem\) \{[\s\S]*?\.stackdiorama-sidebar\.is-app\.is-collapsed \{\s*width: 4\.5rem;/,
    );
    assert.doesNotMatch(css, /\.is-app\.is-collapsed \{\s*width: 232px/);
  });

  it("dark follows prefers-color-scheme unless light is explicit", () => {
    assert.match(css, /@media \(prefers-color-scheme: dark\) \{\s*:root:not\(\[data-theme="light"\]\) \{/);
    assert.match(css, /\[data-theme="light"\] \{\s*color-scheme: light;/);
  });
});
