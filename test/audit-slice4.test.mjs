import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { ChatBox } from "../dist/ChatBox.js";
import { ChatLauncher } from "../dist/ChatLauncher.js";
import { Checkbox } from "../dist/Checkbox.js";
import { Chip } from "../dist/Chip.js";
import { CircularProgress } from "../dist/CircularProgress.js";
import { CodeBlock, DiffView } from "../dist/CodeBlock.js";
import { CodeEditor } from "../dist/CodeEditor.js";

describe("slice4 audit: rem spacing, theme, events", () => {
  it("ChatBox presets and spacing are rem, explicit height stays px", () => {
    const html = renderToStaticMarkup(React.createElement(ChatBox, { title: "Support" }));
    assert.match(html, /height:35rem/);
    assert.doesNotMatch(html, /px-\[16px\]|gap-\[11px\]/);
    const px = renderToStaticMarkup(React.createElement(ChatBox, { height: 300 }));
    assert.match(px, /height:300px/);
  });
  it("ChatLauncher button/panel use rem and dvh, badge hidden while open", () => {
    const closed = renderToStaticMarkup(React.createElement(ChatLauncher, { unreadCount: 3 }));
    assert.match(closed, /width:3\.5rem/);
    assert.match(closed, />3</);
    const open = renderToStaticMarkup(React.createElement(ChatLauncher, { unreadCount: 3, defaultOpen: true }));
    assert.match(open, /100dvh/);
    assert.doesNotMatch(open, /stackdiorama-chat-launcher__badge/);
  });
  it("Checkbox size renders in rem", () => {
    const html = renderToStaticMarkup(React.createElement(Checkbox, { label: "A", size: 32 }));
    assert.match(html, /--stackdiorama-check-size:2rem/);
  });
  it("Chip only claims aria-pressed for toggle chips", () => {
    const plain = renderToStaticMarkup(React.createElement(Chip, { label: "Tag" }));
    assert.doesNotMatch(plain, /aria-pressed/);
    const toggle = renderToStaticMarkup(React.createElement(Chip, { label: "Tag", selected: true, onSelect: () => {} }));
    assert.match(toggle, /aria-pressed="true"/);
  });
  it("CircularProgress arc exists at 0 and decorative ring has no progressbar role", () => {
    const zero = renderToStaticMarkup(React.createElement(CircularProgress, { value: 0 }));
    assert.equal((zero.match(/<circle/g) || []).length, 2);
    const deco = renderToStaticMarkup(React.createElement(CircularProgress, { value: 50, ariaLabel: "" }));
    assert.doesNotMatch(deco, /role="progressbar"/);
    assert.match(deco, /aria-hidden="true"/);
  });
  it("CodeBlock follows color scheme and strips CRLF", () => {
    const html = renderToStaticMarkup(React.createElement(CodeBlock, { code: "a\r\nb\r\n" }));
    assert.match(html, /light-dark\(#f6f8fa, #1f242c\)/);
    assert.doesNotMatch(html, /\r/);
  });
  it("DiffView headers do not shift line numbers", () => {
    const diff = "diff --git a/x b/x\n--- a/x\n+++ b/x\n@@ -1 +1 @@\n-old\n+new\n ctx";
    const html = renderToStaticMarkup(React.createElement(DiffView, { diff }));
    assert.match(html, /--header/);
    assert.match(html, />1\s*</);
    assert.doesNotMatch(html, />4\s*</);
  });
  it("CodeEditor defaults to system theme (dark SSR, Light toggle)", () => {
    const html = renderToStaticMarkup(React.createElement(CodeEditor, { file: "a.ts" }));
    assert.match(html, /stackdiorama-code-editor--dark/);
    assert.match(html, />Light</);
    const light = renderToStaticMarkup(React.createElement(CodeEditor, { theme: "light" }));
    assert.match(light, /stackdiorama-code-editor--light/);
  });
});
