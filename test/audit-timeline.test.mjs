import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { StepFlow, Timeline } from "../dist/Timeline.js";

const items = [
  { title: "Ordered", time: "09:00", state: "done" },
  { title: "Shipped", description: "On its way", state: "now" },
  { title: "Delivered", state: "upcoming", disabled: true },
];

function listItems(props) {
  const tree = Timeline({ items, ...props });
  return tree.props.children[0].props.children[1];
}

describe("audit Timeline", () => {
  it("fires item onClick, onSelect, onStepClick, onStepChange and onChange", () => {
    const calls = [];
    const record = (name) => (item, index) => calls.push([name, item.title, index]);
    const rows = listItems({
      items: [{ title: "One", onClick: record("item") }, { title: "Two" }],
      onSelect: record("select"),
      onStepClick: record("click"),
      onStepChange: record("stepChange"),
      onChange: record("change"),
    });
    rows[0].props.onClick({ type: "click" });
    rows[1].props.onKeyDown({
      key: " ",
      target: "li",
      currentTarget: "li",
      preventDefault() {},
    });
    assert.deepEqual(calls, [
      ["item", "One", 0],
      ["select", "One", 0],
      ["click", "One", 0],
      ["stepChange", "One", 0],
      ["change", "One", 0],
      ["select", "Two", 1],
      ["click", "Two", 1],
      ["stepChange", "Two", 1],
      ["change", "Two", 1],
    ]);
    assert.equal(rows[0].props.role, "button");
    assert.equal(rows[0].props.tabIndex, 0);
  });

  it("item onClick alone is selectable; disabled and nested controls never fire", () => {
    const calls = [];
    const rows = listItems({
      items: [
        { title: "One", onClick: () => calls.push("one") },
        { title: "Two", disabled: true, onClick: () => calls.push("two") },
      ],
    });
    assert.equal(rows[0].props.role, "button");
    assert.equal(rows[1].props.onClick, undefined);
    assert.equal(rows[1].props["aria-disabled"], true);
    const nested = { closest: () => ({ tagName: "BUTTON" }) };
    rows[0].props.onClick({ type: "click", target: nested, currentTarget: {} });
    assert.deepEqual(calls, []);
    rows[0].props.onClick({ type: "click" });
    assert.deepEqual(calls, ["one"]);
  });

  it("applies color, background, gradient, radius, className, style, attributes, children", () => {
    const html = renderToStaticMarkup(
      React.createElement(
        Timeline,
        {
          items,
          variant: "progress",
          color: "#123456",
          background: "#abcdef",
          gradientFrom: "#111111",
          gradientTo: "#222222",
          radius: "6px",
          className: "my-timeline",
          style: { maxWidth: 420 },
          attributes: { id: "order", "data-testid": "tl", className: "attr-tl" },
        },
        React.createElement("p", null, "Extra"),
      ),
    );
    assert.match(html, /stackdiorama-timeline--vertical/);
    assert.match(html, /stackdiorama-timeline--progress/);
    assert.match(html, /stackdiorama-timeline--md/);
    assert.match(html, /my-timeline/);
    assert.match(html, /attr-tl/);
    assert.match(html, /id="order"/);
    assert.match(html, /data-testid="tl"/);
    assert.match(html, /color:#123456/);
    assert.match(html, /background:#abcdef/);
    assert.match(html, /border-radius:6px/);
    assert.match(html, /max-width:420px/);
    assert.match(html, /linear-gradient\(180deg, #111111,/);
    assert.match(html, /#222222\)/);
    assert.match(html, /<p>Extra<\/p>/);
    assert.match(html, /Done/);
    assert.match(html, /In progress/);
    assert.match(html, /aria-current="step"/);
  });

  it("gradient false paints a solid fill, also in the default vertical variant", () => {
    const solid = renderToStaticMarkup(
      React.createElement(Timeline, {
        items,
        variant: "progress",
        gradient: false,
        accentColor: "#333333",
      }),
    );
    assert.doesNotMatch(solid, /linear-gradient/);
    assert.match(solid, /background:#333333/);
    // Custom accent replaces the coral pulse with a static ring.
    assert.doesNotMatch(solid, /stackdiorama-flow-pulse/);
    assert.match(solid, /box-shadow:0 0 0 5px color-mix\(in srgb, #333333 18%, transparent\)/);

    const explicit = renderToStaticMarkup(
      React.createElement(Timeline, { items, gradientFrom: "#111111", gradientTo: "#222222" }),
    );
    assert.match(explicit, /linear-gradient\(180deg, #111111,/);
    const plain = renderToStaticMarkup(React.createElement(Timeline, { items }));
    assert.doesNotMatch(plain, /linear-gradient/);
  });

  it("supports size, icon, item className/style and horizontal badges", () => {
    const html = renderToStaticMarkup(
      React.createElement(Timeline, {
        items: [
          { title: "One", className: "row-one", style: { marginTop: 3 } },
          { title: "Two", icon: React.createElement("span", null, "B") },
        ],
        orientation: "horizontal",
        size: "lg",
        showBadge: true,
        icon: React.createElement("span", null, "A"),
      }),
    );
    assert.match(html, /stackdiorama-timeline--horizontal/);
    assert.match(html, /stackdiorama-timeline--lg/);
    assert.match(html, /width:1\.325rem/);
    assert.match(html, /row-one/);
    assert.match(html, /margin-top:3px/);
    assert.match(html, />A</);
    assert.match(html, />B</);
    assert.match(html, /Pending/);
  });

  it("tolerates out-of-range and non-finite activeStep", () => {
    const nan = renderToStaticMarkup(
      React.createElement(Timeline, { items, variant: "progress", activeStep: Number.NaN }),
    );
    assert.doesNotMatch(nan, /NaN/);
    assert.match(nan, /height:50%/);
    const beyond = renderToStaticMarkup(
      React.createElement(Timeline, { items, variant: "progress", activeStep: 99 }),
    );
    assert.match(beyond, /height:100%/);
    const empty = renderToStaticMarkup(
      React.createElement(Timeline, { items: [], variant: "progress" }),
    );
    assert.match(empty, /height:0%/);
  });

  it("centres the horizontal track on the end dots for any item count", () => {
    const three = renderToStaticMarkup(
      React.createElement(Timeline, { items, orientation: "horizontal", activeStep: 1 }),
    );
    assert.match(three, /left:16\.666666666666668%/);
    assert.match(three, /right:16\.666666666666668%/);
    const flow = renderToStaticMarkup(
      React.createElement(StepFlow, { steps: items.slice(0, 2), activeStep: 0 }),
    );
    assert.match(flow, /left:25%/);
  });

  it("animated false removes transitions, shine and pulse; progress badges show horizontally", () => {
    const still = renderToStaticMarkup(
      React.createElement(Timeline, {
        items, orientation: "horizontal", variant: "progress", activeStep: 1, animated: false,
      }),
    );
    assert.doesNotMatch(still, /transition:width/);
    assert.doesNotMatch(still, /transition:background/);
    assert.doesNotMatch(still, /stackdiorama-flow-(shine|pulse)/);
    assert.match(still, /In progress/);
    const hidden = renderToStaticMarkup(
      React.createElement(Timeline, {
        items, orientation: "horizontal", variant: "progress", activeStep: 1, showBadge: false,
      }),
    );
    assert.doesNotMatch(hidden, /In progress/);
  });

  it("custom done/accent colors drive the gradient and compact connector reaches the active step", () => {
    const html = renderToStaticMarkup(
      React.createElement(Timeline, {
        items, orientation: "horizontal", activeStep: 1, gradient: true,
        doneColor: "#111111", accentColor: "#222222",
      }),
    );
    assert.match(html, /linear-gradient\(90deg, #111111,/);
    assert.match(html, /#222222\)/);
    const compact = renderToStaticMarkup(
      React.createElement(StepFlow, {
        steps: items, activeStep: 1, variant: "compact", doneColor: "#444444",
      }),
    );
    // Segment into the active step is filled, segment into pending is not.
    assert.equal(compact.match(/background:#444444/g).length >= 2, true);
  });
});
