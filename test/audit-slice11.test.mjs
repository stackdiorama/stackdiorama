import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const src = (name) =>
  readFileSync(new URL(`../src/${name}`, import.meta.url), "utf8");
const docs = readFileSync(
  new URL("../../stackdiorama-docs-jekyll/docs-src/app.tsx", import.meta.url),
  "utf8",
);

describe("slice 11 audit: OtpInput Pagination Player Popover ProgressBar Radio", () => {
  it("docs previews use the real component APIs", () => {
    assert.match(docs, /<C\.Pagination defaultPage=\{2\} pageCount=\{9\} \/>/);
    assert.doesNotMatch(docs, /totalPages/);
    assert.match(
      docs,
      /<C\.Popover content=\{\(close: \(\) => void\) => \([\s\S]*?<b>Release checklist<\/b>[\s\S]*?<C\.Button variant="outline">Release checklist<\/C\.Button>\s*<\/C\.Popover>/,
    );
    // FullPlayer lyric state must live in PreviewRest, where the case is.
    const rest = docs.slice(docs.indexOf("function PreviewRest"));
    assert.match(rest, /const \[lyricProgress, setLyricProgress\]/);
    assert.match(rest, /case "FullPlayer/);
    assert.match(docs, /MiniPlayerBar[^>]*src=\{t\[0\]\.src\}/);
    assert.match(docs, /FloatingPlayer[^>]*src=\{t\[0\]\.src\}/);
  });

  it("spacing is rem-based in the slice", () => {
    for (const name of ["OtpInput.tsx", "Pagination.tsx", "Player.tsx", "Popover.tsx", "Radio.tsx"]) {
      assert.doesNotMatch(src(name), /gap-\[\d+px\]/, name);
      assert.doesNotMatch(src(name), /\[padding:\d+px/, name);
    }
    assert.match(src("Radio.tsx"), /gap-\[0\.6875rem\]/);
    assert.match(src("Player.tsx"), /p-\[1\.25rem\]/);
  });

  it("ProgressBar canvas follows ancestor theme and playback motion", () => {
    const progress = src("ProgressBar.tsx");
    assert.match(progress, /canvas\.closest\("\[data-theme\]"\)/);
    assert.match(progress, /prefers-color-scheme: dark/);
    assert.match(progress, /prefers-reduced-motion: reduce/);
    assert.match(progress, /liveBeat \|\| v === "indeterminate"/);
  });

  it("Player close pauses and syncs instead of resuming on reopen", () => {
    const player = src("Player.tsx");
    assert.match(player, /audioRef\.current\?\.pause\(\);\s*\n\s*if \(isPlaying\) syncNativePlaying\(false\);/);
  });

  it("OtpInput guards length and Pagination clamps counts", () => {
    assert.match(src("OtpInput.tsx"), /length = Number\.isFinite\(length\) \? Math\.min\(64, Math\.max\(1, Math\.floor\(length\) \|\| 1\)\) : 6;/);
    assert.match(src("Pagination.tsx"), /Math\.max\(0, Math\.floor\(siblingCount\)/);
  });
});
