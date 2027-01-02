import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const read = (name) => readFileSync(new URL(`../src/${name}`, import.meta.url), "utf8");
const slice = ["FileUpload.tsx", "Hero.tsx", "HeroCanvasLogo.tsx", "Icon.tsx", "IconButton.tsx"];
describe("slice 7 audit", () => {
  it("spacing utilities use rem, not px", () => {
    for (const name of slice) {
      const source = read(name);
      assert.doesNotMatch(source, /(?:^|[\s"`:])-?(?:p|px|py|pt|pb|pl|pr|m|mx|my|mt|mb|ml|mr|gap|gap-x|gap-y)-\[[-0-9._]*px/, name);
      assert.doesNotMatch(source, /\[(?:padding|margin|gap)[^\]]*px/, name);
    }
  });
  it("Hero soft and badge follow the theme surface in dark mode", () => {
    const hero = read("Hero.tsx");
    assert.doesNotMatch(hero, /#FFF7F2|#FFE9E9/);
    assert.match(hero, /color-mix\(in_srgb,var\(--stackdiorama-coral\)/);
  });
  it("HeroCanvasLogo canvas layers use the brand colors", () => {
    const hero = read("HeroCanvasLogo.tsx");
    assert.match(hero, /canvasDotColor \?\? "#FFC145"/);
    assert.match(hero, /"#FF8A47"/);
    assert.match(hero, /"#FF5A5F"/);
  });
  it("Icon and LoadingIcon fire attributes.onClick as well as onClick", () => {
    const icon = read("Icon.tsx");
    assert.equal((icon.match(/attributes\?\.onClick\?\.\(event\); onClick\?\.\(event\);/g) ?? []).length, 2);
  });
});
