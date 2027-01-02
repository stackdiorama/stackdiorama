import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { AffirmIcon } from "../dist/Icons/AffirmIcon.js";
import { AndroidIcon } from "../dist/Icons/AndroidIcon.js";
import { ArcIcon } from "../dist/Icons/ArcIcon.js";
import { GithubIcon } from "../dist/Icons/GithubIcon.js";
import { VisaIcon } from "../dist/Icons/VisaIcon.js";
import { safeIconProps } from "../dist/Icons/SafeIconProps.js";

const EVIL = {
  dangerouslySetInnerHTML: {
    __html: '<img src="x" onerror="alert(1)"><text>INJECTED</text>',
  },
  children: "INJECTED",
  onClick: "alert(1)",
};

describe("brand icon props", () => {
  it("never lets consumer props replace the fixed artwork", () => {
    for (const Icon of [AffirmIcon, AndroidIcon, ArcIcon, GithubIcon, VisaIcon]) {
      const clean = renderToStaticMarkup(React.createElement(Icon, { size: 40 }));
      const attacked = renderToStaticMarkup(
        React.createElement(Icon, { size: 40, ...EVIL }),
      );
      assert.equal(attacked, clean, Icon.name);
      assert.doesNotMatch(attacked, /INJECTED|onerror|<img/);
    }
  });

  it("keeps normal styling, labelling, and function event props", () => {
    const onClick = () => {};
    const element = GithubIcon({
      size: 40,
      className: "brand-mark",
      "aria-label": "GitHub",
      "data-testid": "github",
      onClick,
      ...EVIL,
      onMouseOver: () => {},
    });
    assert.equal(element.props.className, "brand-mark");
    assert.equal(element.props["aria-label"], "GitHub");
    assert.equal(element.props["data-testid"], "github");
    assert.equal(element.props.onMouseOver.name, "onMouseOver");
    assert.equal(element.props.children, undefined);
    assert.match(element.props.dangerouslySetInnerHTML.__html, /<path/);
  });

  it("drops only unsafe keys in safeIconProps", () => {
    const onClick = () => {};
    const props = { className: "x", onClick, title: "GitHub" };
    assert.equal(safeIconProps(props), props);
    assert.deepEqual(
      safeIconProps({ ...props, onMouseOver: "alert(1)", children: "x" }),
      props,
    );
  });

  it("routes every artwork icon through safeIconProps", () => {
    const dir = new URL("../src/Icons/", import.meta.url);
    let artwork = 0;
    for (const name of readdirSync(dir)) {
      if (!name.endsWith(".tsx")) continue;
      const source = readFileSync(new URL(name, dir), "utf8");
      if (!source.includes("dangerouslySetInnerHTML")) continue;
      artwork += 1;
      assert.match(source, /\{\.\.\.safeIconProps\(props\)\}/, name);
      assert.doesNotMatch(source, /\{\.\.\.props\}/, name);
    }
    assert.ok(artwork > 200, `expected many artwork icons, got ${artwork}`);
  });
});
