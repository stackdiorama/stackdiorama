import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const src = (name) =>
  readFileSync(new URL(`../src/${name}`, import.meta.url), "utf8");

describe("all2 slice 11: drag, seek, volume, buffering, sidebar, theme", () => {
  it("slider drag preview drives fill to the thumb centre in rem", () => {
    const slider = src("Slider.tsx");
    assert.match(slider, /const \[(drag|preview), set(Drag|Preview)\] = useState<number \| null>/);
    assert.match(slider, /const rawCurrent = preview \?\?/);
    assert.match(slider, /const current = Math\.min\(upper, Math\.max\(lower, finiteOr\(rawCurrent, lower\)\)\);/); assert.match(slider, /value=\{current\}/);
    assert.match(slider, /--fill.*calc\(0\.75rem \+ \(100% - 1\.5rem\)/);
    assert.match(slider, /\[touch-action:none\]/);
    const range = src("RangeSlider.tsx");
    assert.match(range, /const \[preview, setPreview\]/);
    assert.match(range, /touchAction: "none"/);
    assert.doesNotMatch(range, /touchAction: "pan-y"/);
    assert.match(range, /calc\(0\.75rem \+ \(100% - 1\.5rem\)/);
    const eq = src("EqSliders.tsx");
    assert.equal(eq.match(/const \[preview, setPreview\]/g).length, 1);
    assert.match(eq, /touchAction: "none"/);
  });

  it("seek drag previews before commit in Player, AudioBar and island", () => {
    assert.match(src("AudioTrackBar.tsx"), /onSeekPreview\?: \(value: number\) => void/);
    assert.match(src("AudioTrackBar.tsx"), /draggingRef\.current = true/);
    assert.match(src("AudioTrackBar.tsx"), /\[touch-action:none\]/);
    const player = src("Player.tsx");
    assert.match(player, /onSeekPreview=\{\(value\) => \{ setSeekPreview\(value\); onSeekPreview\?\.\(value\); \}\}/);
    assert.match(player, /seekPreview \/ 100 \* audioDuration/);
    const bar = src("AudioBar.tsx");
    assert.equal(bar.match(/const \[seekPreview, setSeekPreview\]/g).length, 1);
    assert.match(bar, /trackProps\.onSeekPreview\?\.\(next\)/);
    assert.match(bar, /seekPreview \/ seekMax\) \* liveDuration/);
    const island = src("DynamicIsland.tsx");
    assert.match(island, /setPointerCapture\(event\.pointerId\)/);
    assert.match(island, /seekFromPointer\(event, true\)/);
    assert.match(island, /transition: seekPreview === null/);
  });

  it("volume drag previews and fill follows the thumb", () => {
    for (const name of ["Player.tsx", "AudioBar.tsx"]) {
      const text = src(name);
      assert.match(text, /volumePreview/, name);
      assert.match(
        text,
        /--fill.*calc\(0\.75rem \+ \(100% - 1\.5rem\)/,
        name,
      );
      assert.match(text, /stackdiorama-player__volume-slider/, name);
    }
    assert.match(src("Player.tsx"), /onVolumeChange\?\.\(next\)/);
    assert.match(src("AudioBar.tsx"), /onVolumeChange\?\.\(next\)/);
  });

  it("buffering shows a spinner and fires events on play and reset", () => {
    for (const name of ["Player.tsx", "AudioBar.tsx", "DynamicIsland.tsx"]) {
      const text = src(name);
      assert.match(text, /stackdiorama-spinner w-\[(?:1rem|1\.3125rem)\] h-\[(?:1rem|1\.3125rem)\]/, name);
      assert.match(text, /aria-busy=\{[^}]*buffering/, name);
      // Play on a not-ready element reports buffering even if the
      // waiting event fired while paused and was ignored.
      assert.match(text, /audio\.readyState < 3\) setBufferingState\(true\)/, name);
      assert.match(text, /onBuffering\?\.\(next/, name);
      assert.match(text, /onWaiting=/, name);
      assert.match(text, /onPlaying=/, name);
    }
    // Island track change reports buffering=false instead of clearing silently.
    assert.match(
      src("DynamicIsland.tsx"),
      /useEffect\(\(\) => \{\s*setBufferingState\(false\);/,
    );
  });

  it("sidebar is icon-only only when closed on mobile", () => {
    const css = src("styles.css");
    const mobile = css.slice(css.indexOf("@media (max-width: 45rem)"));
    assert.match(mobile, /\.stackdiorama-sidebar\.is-app\.is-collapsed \{\s*width: 4\.5rem;/);
    assert.doesNotMatch(
      mobile.slice(0, mobile.indexOf(".stackdiorama-bottom-nav")),
      /is-collapsed \{\s*width: (232px|14\.5rem)/,
    );
    assert.match(css, /\.stackdiorama-sidebar\.is-collapsed \.stackdiorama-sidebar__category-toggle span/);
  });

  it("dark follows prefers-color-scheme and light can be forced", () => {
    const css = src("styles.css");
    assert.match(css, /@media \(prefers-color-scheme: dark\) \{\s*:root:not\(\[data-theme="light"\]\) \{/);
    assert.match(css, /\[data-theme="light"\] \{\s*color-scheme: light;/);
    assert.match(css, /\[data-theme="dark"\] \{\s*color-scheme: dark;/);
  });

  it("slice geometry is rem-based", () => {
    assert.doesNotMatch(src("DynamicIsland.tsx"), /width: 84, height: 5/);
    assert.match(src("DynamicIsland.tsx"), /width: "5\.25rem", height: "0\.3125rem"/);
    assert.doesNotMatch(src("AudioBar.tsx"), /gap-\[14px\]|w-\[150px\]/);
    assert.doesNotMatch(src("Slider.tsx"), /text-\[13\.5px\]/);
  });
});
