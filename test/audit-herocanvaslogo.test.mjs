import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const source = readFileSync(new URL("../src/HeroCanvasLogo.tsx", import.meta.url), "utf8");
const docs = readFileSync(new URL("../../stackdiorama-docs-jekyll/docs-src/app.tsx", import.meta.url), "utf8");

describe("HeroCanvasLogo slice audit", () => {
  it("fires onPlay only to start and onPause only to pause/stop", () => {
    assert.equal((source.match(/onPause\?: \(\) => void;/g) ?? []).length, 2);
    assert.match(source, /if \(isPlaying\) onPause\?\.\(\);\s+else onPlay\?\.\(\);/);
    assert.doesNotMatch(source, /onPlayPause\?\.\(\);\s+onPlay\?\.\(\);/);
  });
  it("canvas layers use the original paths and dimensions are guarded", () => {
    assert.match(source, /new Path2D\(path\)/);
    assert.match(source, /Number\.isFinite\(canvasWidth\)/);
    assert.match(source, /elapsed \+= Math\.min\(time - lastTime, 100\)/);
  });
  it("disabled hero actions fire nothing and blank targets are safe", () => {
    assert.match(source, /if \(action\.disabled\) \{\s+event\.preventDefault\(\);\s+return;/);
    assert.match(source, /rel=\{safeRel\(action\.target, action\.rel\)\}/);
  });
  it("docs previews use real hero props, not ignored artwork", () => {
    assert.doesNotMatch(docs, /HeroAlbum[^\n]* artwork=\{/);
    assert.doesNotMatch(docs, /HeroRadio[^\n]* artwork=\{/);
    assert.match(docs, /HeroAlbum[^\n]*artworkSrc=\{art\}[^\n]*onPause=/);
    assert.match(docs, /HeroDashboard eyebrow=/);
    assert.match(docs, /HeroDarkCta eyebrow=/);
  });
});
