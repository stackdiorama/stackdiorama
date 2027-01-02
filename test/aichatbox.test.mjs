import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { AiChatBox, aiChatModels } from "../dist/AiChatBox.js";

describe("AiChatBox Space parity", () => {
  it("renders the Space header, model row, greeting, suggestions and disclaimer", () => {
    const html = renderToStaticMarkup(React.createElement(AiChatBox));
    assert.match(html, /Stackdio AI/);
    assert.match(html, /Copilot · Stack-1 Pro/);
    assert.match(html, /aria-label="New chat"/);
    assert.match(html, /aria-label="Switch AI model"/);
    assert.match(html, /Deepest reasoning/);
    assert.match(html, /Ask me about your release/);
    assert.match(html, /Write a playlist pitch/);
    assert.match(html, /Explain my royalties/);
    assert.match(html, /aria-label="Attach context"/);
    assert.match(html, /placeholder="Ask Stackdio AI…"/);
    assert.match(html, /AI can make mistakes/);
  });

  it("renders the floating launcher and rising panel", () => {
    const html = renderToStaticMarkup(React.createElement(AiChatBox, { floating: true }));
    assert.match(html, /aria-label="Open AI chat"/);
    assert.match(html, /aria-expanded="false"/);
    assert.match(html, /Ask AI/);
    assert.match(html, /aria-label="Close AI chat"/);
  });

  it("exports the Space models and icon-only message actions", () => {
    assert.deepEqual(
      aiChatModels.map((model) => model.name),
      ["Stack-1 Pro", "Stack-1 Fast", "Stack-1 Mini"],
    );
    const html = renderToStaticMarkup(
      React.createElement(AiChatBox, {
        messages: [{ id: "1", role: "assistant", text: "Hi" }],
        suggestions: [],
      }),
    );
    assert.match(html, /aria-label="Copy answer"/);
    assert.match(html, /aria-label="Good answer"/);
    assert.match(html, /aria-label="Regenerate answer"/);
  });
});

describe("AiChatBox customizable props and events", () => {
  it("renders variant, size, color, background, radius, children and attributes", () => {
    const html = renderToStaticMarkup(
      React.createElement(
        AiChatBox,
        {
          size: "sm",
          color: "#123456",
          background: "#abcdef",
          radius: 22,
          messages: [{ id: "1", role: "user", text: "Hello" }],
          suggestions: [],
          attributes: { "data-testid": "ai", className: "extra", title: "Assistant" },
        },
        React.createElement("p", null, "Child slot"),
      ),
    );
    assert.match(html, /data-variant="panel"/);
    assert.match(html, /data-size="sm"/);
    assert.match(html, /data-testid="ai"/);
    assert.match(html, /extra/);
    assert.match(html, /background:#abcdef/);
    assert.match(html, /border-radius:22px/);
    assert.match(html, /height:440px/);
    // Accent color paints the user bubble; custom background shows through.
    assert.match(html, /background:#123456/);
    assert.match(html, /background:transparent/);
    assert.match(html, /Child slot/);
  });

  it("variant floating and size lg size the rising panel", () => {
    const html = renderToStaticMarkup(
      React.createElement(AiChatBox, { variant: "floating", size: "lg" }),
    );
    assert.match(html, /data-variant="floating"/);
    assert.match(html, /data-size="lg"/);
    assert.match(html, /width:min\(440px, calc\(100vw - 36px\)\)/);
    assert.match(html, /height:min\(640px, calc\(100dvh - 108px\)\)/);
    assert.match(html, /aria-label="Open AI chat"/);
  });

  it("gradient on uses gradientFrom/To, gradient off is solid", () => {
    const on = renderToStaticMarkup(
      React.createElement(AiChatBox, {
        gradient: true,
        gradientFrom: "#111111",
        gradientTo: "#222222",
        messages: [{ id: "1", role: "user", text: "Hello" }],
        suggestions: [],
      }),
    );
    assert.match(on, /linear-gradient\(135deg, #111111, #222222\)/);
    const off = renderToStaticMarkup(
      React.createElement(AiChatBox, {
        gradient: false,
        messages: [{ id: "1", role: "user", text: "Hello" }],
        suggestions: [],
      }),
    );
    assert.match(off, /background:var\(--stackdiorama-coral\)/);
    assert.doesNotMatch(off, /linear-gradient/);
  });
});
