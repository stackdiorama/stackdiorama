import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { ChatBox } from "../dist/ChatBox.js";

const own = [{ id: "1", text: "Hi", own: true, attachment: { name: "track.mp3" } }];

describe("ChatBox customizable props and events", () => {
  it("defaults to card variant, md size and 560 height", () => {
    const html = renderToStaticMarkup(React.createElement(ChatBox, { title: "Support" }));
    assert.match(html, /data-variant="card"/);
    assert.match(html, /data-size="md"/);
    assert.match(html, /height:35rem/);
    assert.match(html, /box-shadow/);
  });

  it("variant flat/outline and size presets change the shell, height wins over size", () => {
    const flat = renderToStaticMarkup(
      React.createElement(ChatBox, { variant: "flat", size: "sm" }),
    );
    assert.match(flat, /data-variant="flat"/);
    assert.match(flat, /height:26.25rem/);
    assert.doesNotMatch(flat, /box-shadow:var\(--stackdiorama-shadow\)/);
    const lg = renderToStaticMarkup(
      React.createElement(ChatBox, { variant: "outline", size: "lg", height: 300 }),
    );
    assert.match(lg, /data-variant="outline"/);
    assert.match(lg, /height:300px/);
  });

  it("color, background, radius, children and attributes reach the root", () => {
    const html = renderToStaticMarkup(
      React.createElement(
        ChatBox,
        {
          messages: own,
          color: "#123456",
          background: "#abcdef",
          radius: 6,
          attributes: { "data-testid": "chat", "aria-label": "Support chat" },
        },
        React.createElement("span", null, "extra"),
      ),
    );
    assert.match(html, /background:#abcdef/);
    assert.match(html, /border-radius:6px/);
    assert.match(html, /background:#123456/);
    assert.match(html, /data-testid="chat"/);
    assert.match(html, /aria-label="Support chat"/);
    assert.match(html, /extra/);
  });

  it("gradient on uses gradientFrom/To on root and own bubble, off is solid", () => {
    const on = renderToStaticMarkup(
      React.createElement(ChatBox, {
        messages: own,
        gradient: true,
        gradientFrom: "#111111",
        gradientTo: "#222222",
      }),
    );
    assert.match(on, /linear-gradient\(135deg, #111111, #222222\)/);
    const off = renderToStaticMarkup(
      React.createElement(ChatBox, { messages: own, gradient: false, background: "#333333" }),
    );
    assert.match(off, /background:#333333/);
    assert.match(off, /background:var\(--stackdiorama-coral\)/);
    assert.doesNotMatch(off, /style="[^"]*linear-gradient/);
  });

  it("message and attachment click handlers make rows clickable", () => {
    const html = renderToStaticMarkup(
      React.createElement(ChatBox, {
        messages: own,
        onMessageClick: () => {},
        onAttachmentClick: () => {},
      }),
    );
    assert.match(html, /cursor-pointer/);
    assert.match(html, /track\.mp3/);
  });
});
