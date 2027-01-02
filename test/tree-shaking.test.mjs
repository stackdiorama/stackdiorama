import assert from "node:assert/strict";
import { build } from "esbuild";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

async function bundle(entry) {
  const result = await build({
    stdin: { contents: entry, resolveDir: root, loader: "tsx" },
    bundle: true,
    write: false,
    format: "esm",
    platform: "browser",
    external: ["react", "react-dom"],
    alias: {
      "@stackdio/stackdiorama": join(root, "dist"),
    },
    logLevel: "silent",
  });
  return result.outputFiles[0].text;
}

describe("tree-shaking", () => {
  it("bundles only the imported icon from its subpath", async () => {
    const code = await bundle(
      'import PlayIcon from "@stackdio/stackdiorama/Icons/PlayIcon";\nconsole.log(PlayIcon);',
    );
    assert.match(code, /M8 5v14l11-7z/);
    assert.doesNotMatch(code, /M6 5h4v14H6z/);
    assert.doesNotMatch(code, /pay-qris/);
    assert.doesNotMatch(code, /M15 22v-4/);
  });

  it("bundles qris original only when qris is imported", async () => {
    const code = await bundle(
      'import QRISIcon from "@stackdio/stackdiorama/Icons/QRISIcon";\nconsole.log(QRISIcon);',
    );
    assert.match(code, /pay-qris-path114/);
    assert.doesNotMatch(code, /M8 5v14l11-7z/);
  });

  it("importing one component from the main entry excludes player and CodeMirror", async () => {
    const code = await bundle(
      'import { Button } from "@stackdio/stackdiorama";\nconsole.log(Button);',
    );
    assert.match(code, /stackdiorama-button/);
    assert.doesNotMatch(code, /stackdiorama-player/);
    assert.doesNotMatch(code, /EditorView|basicSetup|codemirror/);
    assert.doesNotMatch(code, /stackdiorama-dynamic-island/);
  });

  it("importing one component subpath excludes other components", async () => {
    const code = await bundle(
      'import Button from "@stackdio/stackdiorama/Button";\nconsole.log(Button);',
    );
    assert.match(code, /stackdiorama-button/);
    assert.doesNotMatch(code, /stackdiorama-player|EditorView|stackdiorama-card/);
  });

  it("AddToCart subpath excludes CartList, player, and CodeMirror", async () => {
    const code = await bundle(
      'import AddToCart from "@stackdio/stackdiorama/AddToCart";\nconsole.log(AddToCart);',
    );
    assert.match(code, /stackdiorama-add-to-cart/);
    assert.doesNotMatch(code, /stackdiorama-cart-list|stackdiorama-player|EditorView/);
  });

  it("CartList subpath excludes AddToCart, player, and CodeMirror", async () => {
    const code = await bundle(
      'import CartList from "@stackdio/stackdiorama/CartList";\nconsole.log(CartList);',
    );
    assert.match(code, /Your cart is empty/);
    assert.doesNotMatch(code, /stackdiorama-add-to-cart|stackdiorama-player|EditorView/);
  });

  it("player subpath includes audio but not CodeMirror", async () => {
    const code = await bundle(
      'import Player from "@stackdio/stackdiorama/Player";\nconsole.log(Player);',
    );
    assert.match(code, /stackdiorama-player/);
    assert.doesNotMatch(code, /EditorView|basicSetup/);
  });

  it("CodeMirror only enters through the CodeEditor subpath", async () => {
    const code = await bundle(
      'import CodeEditor from "@stackdio/stackdiorama/CodeEditor";\nconsole.log(CodeEditor);',
    );
    assert.match(code, /EditorView/);
    const main = await import("../dist/index.js");
    assert.equal(main.CodeEditor, undefined);
    assert.equal(main.Icon, undefined);
  });
});
