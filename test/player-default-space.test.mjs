import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const read = (name) => readFileSync(new URL(`../src/${name}`, import.meta.url), "utf8");
describe("Player Space default", () => {
  it("uses measured old Space leading sizes and transparent track", () => {
    const player = read("Player.tsx");
    assert.match(player, /sizePixels[^=]*= \{ sm: 56, md: 64, lg: 72 \}/);
    assert.match(player, /background=\{trackBackground \?\? "transparent"\}/);
    assert.doesNotMatch(player, /explicitTrackStyle \? "#05070A"/);
    assert.match(read("AudioTrackBar.tsx"), /background: safeBackground\(rest\.background \?\? "transparent"\)/);
  });
  it("uses solid white 20px volume thumb", () => {
    assert.match(read("styles.css"), /volume-slider::-webkit-slider-thumb \{\s+appearance: none;[\s\S]*?width: 1\.25rem;[\s\S]*?background: #fff;/);
  });
});
