import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { CodeHighlight, tokenizeCode } from "../dist/CodeHighlight.js";
import { CodeEditor } from "../dist/CodeEditor.js";

describe("CodeHighlight matches Space", () => {
  it("renders dots, file tabs, Wrap/Edit/Copy actions and footer", () => {
    const html = renderToStaticMarkup(React.createElement(CodeHighlight, {
      files: [
        { name: "FullPlayer.tsx", language: "tsx", code: "const a = 1;\n" },
        { name: "tokens.css", language: "css", code: ":root {}\n" },
      ],
      editable: true,
    }));
    assert.match(html, /FullPlayer\.tsx/);
    assert.match(html, /tokens\.css/);
    assert.match(html, />Wrap</);
    assert.match(html, />Edit</);
    assert.match(html, /Copy code/);
    assert.match(html, /TypeScript React/);
    assert.match(html, /Stackdio/);
    assert.match(html, /#171B21/);
  });
  it("uses Space token colors and JSX prop detection", () => {
    const tokens = tokenizeCode('const x = <Player value={1} />; // hi');
    assert.equal(tokens.find((t) => t.text === "const").kind, "keyword");
    assert.equal(tokens.find((t) => t.text === "value").kind, "property");
    const html = renderToStaticMarkup(React.createElement(CodeHighlight, {
      file: "A.tsx", code: 'import { x } from "y";',
    }));
    assert.match(html, /#FF8A9E/);
    assert.match(html, /#FFC145/);
  });
  it("follows the color scheme, uses rem sizes and honors variant/size/icon/placeholder", () => {
    const html = renderToStaticMarkup(React.createElement(CodeHighlight, {
      code: "", placeholder: "No code yet", variant: "outline", size: "lg",
      icon: React.createElement("span", null, "icon-mark"),
      className: "my-code", radius: 16, maxHeight: 320,
      attributes: { "data-testid": "code-block" },
    }));
    assert.match(html, /light-dark\(#FFFFFF, #171B21\)/);
    assert.match(html, /stackdiorama-code-highlight--outline/);
    assert.match(html, /stackdiorama-code-highlight--lg/);
    assert.match(html, /icon-mark/);
    assert.match(html, /No code yet/);
    assert.match(html, /my-code/);
    assert.match(html, /data-testid="code-block"/);
    assert.match(html, /border-radius:1rem/);
    assert.match(html, /max-height:20rem/);
    assert.doesNotMatch(html, /\dpx/);

    const gradient = renderToStaticMarkup(React.createElement(CodeHighlight, {
      code: "const a = 1;", gradient: true,
      gradientFrom: "#111111", gradientTo: "#222222", color: "#eeeeee",
    }));
    assert.match(gradient, /linear-gradient\(135deg, #111111, #222222\)/);
    assert.match(gradient, /color:#eeeeee/);
  });
});

describe("CodeEditor matches Space", () => {
  it("renders toolbar toggles, copy icon button and status bar", () => {
    const html = renderToStaticMarkup(React.createElement(CodeEditor, {
      file: "AudioTrackBar.tsx", language: "tsx", defaultValue: "const a = 1;\n",
    }));
    assert.match(html, />Wrap</);
    assert.match(html, />Light</);
    assert.match(html, /Read-only/);
    assert.match(html, />Reset</);
    assert.match(html, /Copy code/);
    assert.match(html, /CodeMirror 6/);
    assert.match(html, /Ln 1, Col 1/);
    assert.match(html, /Tab indent/);
  });
  it("applies color, gradient, radius, className, style and attributes", () => {
    const html = renderToStaticMarkup(React.createElement(CodeEditor, {
      gradient: true, gradientFrom: "#111111", gradientTo: "#222222",
      color: "#eeeeee", radius: 4, className: "my-editor",
      attributes: { "data-testid": "editor", id: "main-editor" },
    }));
    assert.match(html, /linear-gradient\(135deg, #111111, #222222\)/);
    assert.match(html, /color:#eeeeee/);
    assert.match(html, /border-radius:4px/);
    assert.match(html, /my-editor/);
    assert.match(html, /data-testid="editor"/);
    assert.match(html, /id="main-editor"/);

    const solid = renderToStaticMarkup(React.createElement(CodeEditor, {
      gradient: false, background: "#333333", style: { background: "#444444" },
    }));
    assert.match(solid, /background:#444444/);
    assert.doesNotMatch(solid, /style="[^"]*linear-gradient/);
  });
});
