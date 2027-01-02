import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const src = (name) =>
  readFileSync(new URL(`../src/${name}`, import.meta.url), "utf8");
const docs = readFileSync(
  new URL("../../stackdiorama-docs-jekyll/docs-src/app.tsx", import.meta.url),
  "utf8",
);
const styles = src("styles.css");

describe("slice 11b: drag volume seek buffering sidebar dark rem events customizable", () => {
  it("docs shell sidebar and search come from the library", () => {
    const shell = docs.slice(docs.indexOf('id="docsSidebar"'));
    assert.match(shell, /<C\.Sidebar /);
    assert.match(shell, /<C\.SearchField /);
    assert.match(shell, /onNavigate=\{\(href: string\) => go\(href\)\(\)\}/);
    assert.doesNotMatch(shell, /defaultOpen: true/);
    assert.doesNotMatch(docs, /docs-nav-cat|docs-searchbox|id="docsNav"/);
  });

  it("sidebar categories scroll inside a bounded sidebar, dark scheme exists", () => {
    assert.match(
      styles,
      /\.stackdiorama-sidebar nav\.stackdiorama-sidebar__categories \{[^}]*overflow-y: auto;/s,
    );
    assert.match(styles, /\[data-color-scheme="dark"\]/);
    assert.match(src("Sidebar.tsx"), /onCategoryToggle\?\.\(label, expanded\)/);
    assert.match(src("Sidebar.tsx"), /gradientFrom/);
  });

  it("drag seek previews live and commits on release", () => {
    for (const name of ["AudioTrackBar.tsx", "ProgressBar.tsx"]) {
      assert.match(src(name), /onSeekPreview/, name);
      assert.match(src(name), /onSeekStart/, name);
      assert.match(src(name), /onSeekEnd/, name);
      assert.match(src(name), /touch-action:none|touchAction: seekable && draggable \? "none"/, name);
    }
    assert.match(src("Slider.tsx"), /\[touch-action:none\]/);
    assert.match(src("Slider.tsx"), /onChangeEnd/);
  });

  it("volume sliders are rem-filled, solid-customizable and fire events", () => {
    for (const name of ["Player.tsx", "AudioBar.tsx"]) {
      assert.match(src(name), /stackdiorama-player__volume-slider/, name);
      assert.match(src(name), /--fill.*calc\(0\.75rem \+ \(100% - 1\.5rem\)/, name);
      assert.match(src(name), /onVolumeChange\?\.\(next\)/, name);
      assert.match(src(name), /onBuffering\?\.\(next/, name);
      assert.match(src(name), /onBuffer\?\.\(next/, name);
    }
    assert.match(styles, /\.stackdiorama-player__volume-slider::-webkit-slider-thumb/);
    assert.match(styles, /touch-action: none;/);
  });

  it("buffering follows waiting/canplay and seek does not fight preview", () => {
    assert.match(src("Player.tsx"), /seekPreview \?\? progress \?\? innerProgress/);
    assert.match(src("AudioBar.tsx"), /seekPreview \?\? valueProp/);
    assert.match(src("ProgressBar.tsx"), /bufferedValue/);
    assert.match(src("ProgressBar.tsx"), /prefers-color-scheme: dark/);
  });
});
