import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const src = readFileSync(new URL("../src/AudioTrackBar.tsx", import.meta.url), "utf8");
const player = readFileSync(new URL("../src/Player.tsx", import.meta.url), "utf8");
describe("white presets on a light Player surface", () => {
  it("Player passes a transparent track background by default", () => {
    assert.match(player, /background=\{trackBackground \?\? "transparent"\}/);
  });
  it("a transparent background does not suppress the light fallback", () => {
    assert.match(src, /const hasBackdrop = Boolean\(props\.background\)/);
    assert.match(src, /props\.background\?\.trim\(\)\.toLowerCase\(\) !== "transparent"/);
    assert.match(src, /if \(!themed && !hasBackdrop\)/);
    assert.match(src, /!darkSurface && !hasBackdrop && !props\.colorA && !props\.color/);
    assert.doesNotMatch(src, /!props\.background/);
  });
  it("white and near-white presets fall back to slate on light surfaces", () => {
    assert.match(src, /preset === "#FFFFFF" \|\| preset === "#E7EBF0"/);
    assert.match(src, /const lightPreset = lightFallback \? "#475569" : preset;/);
  });
  it("hardcoded white bolt and center line follow the fallback", () => {
    assert.match(src, /lit && !lightFallback\s*\n\s*\? "rgba\(255,255,255,0\.98\)" : col\(0\.3, alpha, lit\)/);
    assert.match(src, /lit && !lightFallback\s*\n\s*\? "rgba\(255,255,255,0\.95\)" : col\(0\.4, lit \? 0\.95 : 0\.5, lit\)/);
  });
});
