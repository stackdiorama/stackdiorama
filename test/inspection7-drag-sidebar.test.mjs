import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const read = (n) => readFileSync(new URL(`../src/${n}`, import.meta.url), "utf8");
describe("inspection 7 drag/sidebar", () => {
  it("collapsed sidebar keeps the initial glyph, hides labels", () => {
    const sidebar = read("Sidebar.tsx");
    assert.ok((sidebar.match(/stackdiorama-sidebar__glyph/g) ?? []).length >= 4);
    const css = read("styles.css");
    assert.match(css, /is-collapsed nav a span\.stackdiorama-sidebar__glyph/);
    // closed on mobile is icon-only, never the expanded width
    assert.match(css, /\.stackdiorama-sidebar\.is-app\.is-collapsed \{\s*width: 4\.5rem;/);
    assert.doesNotMatch(css, /is-app\.is-collapsed \{\s*width: 232px/);
  });
  it("volume fill follows thumb centre and selector list is intact", () => {
    assert.match(read("AudioBar.tsx"), /--fill.*calc\(0\.75rem \+ \(100% - 1\.5rem\)/);
    assert.match(read("Player.tsx"), /--fill.*calc\(0\.75rem \+ \(100% - 1\.5rem\)/);
    const css = read("styles.css");
    assert.match(css, /\.stackdiorama-accordion button svg,\s*\.stackdiorama-rating button svg \{/);
    assert.doesNotMatch(css, /button svg,\s*\/\* Player volume/);
  });
  it("progress seek preview is clamped and events forwarded", () => {
    const src = read("ProgressBar.tsx");
    assert.match(src, /Math\.min\(100, Math\.max\(0, \(\(event\.clientX/);
    assert.equal((src.match(/const draggingRef =/g) ?? []).length, 1);
    assert.equal((src.match(/onSeekPreview\?:/g) ?? []).length, 1);
    assert.match(src, /onSeekPreview=\{onSeekPreview\}/);
    assert.match(src, /touchAction: seekable && draggable \? "none"/);
  });
  it("buffering spinner + dark prefers + rem tokens present", () => {
    assert.match(read("AudioBar.tsx"), /buffering \? <span className="stackdiorama-spinner/);
    assert.match(read("Player.tsx"), /loading \|\| buffering \? <span className=\{`stackdiorama-spinner/);
    const css = read("styles.css");
    assert.match(css, /@media \(prefers-color-scheme: dark\) \{\s*:root:not\(\[data-theme="light"\]\)/);
    assert.match(css, /\[data-theme="light"\] \{\s*color-scheme: light;/);
  });
});
