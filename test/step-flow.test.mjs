import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { StepFlow } from "../dist/index.js";

const steps = [
  { title: "Cart", description: "Review items" },
  { title: "Payment", description: "Card details" },
  { title: "Done", disabled: true },
];

function stepItems(props) {
  const tree = StepFlow(props);
  const list = tree.props.children[0];
  return list.props.children[1];
}

describe("StepFlow", () => {
  it("fires onSelect, onStepClick, onStepChange and onChange on click and Enter", () => {
    const calls = [];
    const record = (name) => (item, index) => calls.push([name, item.title, index]);
    const items = stepItems({
      steps,
      activeStep: 1,
      onSelect: record("select"),
      onStepClick: record("click"),
      onStepChange: record("stepChange"),
      onChange: record("change"),
    });
    items[1].props.onClick({ type: "click" });
    items[0].props.onKeyDown({
      key: "Enter",
      target: "li",
      currentTarget: "li",
      preventDefault() {},
    });
    assert.deepEqual(calls, [
      ["select", "Payment", 1],
      ["click", "Payment", 1],
      ["stepChange", "Payment", 1],
      ["change", "Payment", 1],
      ["select", "Cart", 0],
      ["click", "Cart", 0],
      ["stepChange", "Cart", 0],
      ["change", "Cart", 0],
    ]);
    // Disabled steps are not focusable and never fire handlers.
    assert.equal(items[2].props.onClick, undefined);
    assert.equal(items[2].props.tabIndex, undefined);
    assert.equal(items[2].props["aria-disabled"], true);
  });

  it("is clickable with onChange alone", () => {
    const html = renderToStaticMarkup(React.createElement(StepFlow, {
      steps, activeStep: 0, onChange() {},
    }));
    assert.match(html, /role="button"/);
    assert.match(html, /tabindex="0"/);
    assert.match(html, /aria-current="step"/);
  });

  it("renders color, background, radius, className, style, attributes and children", () => {
    const html = renderToStaticMarkup(React.createElement(StepFlow, {
      steps,
      activeStep: 1,
      color: "#123456",
      background: "#abcdef",
      radius: 10,
      className: "my-flow",
      style: { marginTop: 4 },
      attributes: { id: "checkout", "data-testid": "flow", className: "attr-flow" },
    }, React.createElement("p", null, "Extra")));
    assert.match(html, /stackdiorama-stepflow--default/);
    assert.match(html, /stackdiorama-stepflow--md/);
    assert.match(html, /my-flow/);
    assert.match(html, /attr-flow/);
    assert.match(html, /id="checkout"/);
    assert.match(html, /data-testid="flow"/);
    assert.match(html, /color:#123456/);
    assert.match(html, /background:#abcdef/);
    assert.match(html, /border-radius:10px/);
    assert.match(html, /margin-top:4px/);
    assert.match(html, /<p>Extra<\/p>/);
  });

  it("renders gradient fill, solid fill when gradient is off, and compact gradient segments", () => {
    const gradient = renderToStaticMarkup(React.createElement(StepFlow, {
      steps, activeStep: 1, gradient: true, gradientFrom: "#111111", gradientTo: "#222222",
    }));
    assert.match(gradient, /linear-gradient\(90deg, #111111,/);
    assert.match(gradient, /#222222\)/);

    const solid = renderToStaticMarkup(React.createElement(StepFlow, {
      steps, activeStep: 1, gradient: false, accentColor: "#333333",
    }));
    assert.doesNotMatch(solid, /linear-gradient/);
    assert.match(solid, /background:#333333/);

    const compactGradient = renderToStaticMarkup(React.createElement(StepFlow, {
      steps, activeStep: 2, variant: "compact", gradient: true,
      gradientFrom: "#111111", gradientTo: "#222222",
    }));
    assert.match(compactGradient, /stackdiorama-stepflow--compact/);
    assert.match(compactGradient, /linear-gradient\(90deg, #111111,/);

    const compactSolid = renderToStaticMarkup(React.createElement(StepFlow, {
      steps, activeStep: 2, variant: "compact", doneColor: "#444444",
    }));
    assert.doesNotMatch(compactSolid, /linear-gradient/);
    assert.match(compactSolid, /background:#444444/);
  });

  it("scales marker and labels with size and renders custom icons", () => {
    const large = renderToStaticMarkup(React.createElement(StepFlow, {
      steps: [{ title: "One", icon: React.createElement("span", null, "A") }, { title: "Two" }],
      activeStep: 1,
      size: "lg",
      icon: React.createElement("span", null, "B"),
    }));
    assert.match(large, /stackdiorama-stepflow--lg/);
    assert.match(large, /width:2\.65625rem/);
    assert.match(large, />A</);
    assert.match(large, />B</);

    const small = renderToStaticMarkup(React.createElement(StepFlow, {
      steps, activeStep: 0, size: "sm",
    }));
    assert.match(small, /stackdiorama-stepflow--sm/);
    assert.match(small, /width:1\.9125rem/);
  });
});
