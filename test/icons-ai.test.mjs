import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import * as icons from "../dist/Icons/index.js";
import { iconCategories } from "../dist/Icons/categories.js";
import { OpenAiIcon } from "../dist/Icons/OpenAiIcon.js";
import { GeminiIcon } from "../dist/Icons/GeminiIcon.js";
import ChatGPTIconDefault, { ChatGPTIcon } from "../dist/Icons/ChatGPTIcon.js";
import { DifyIcon } from "../dist/Icons/DifyIcon.js";
import { DeepLIcon } from "../dist/Icons/DeepLIcon.js";
import { DevinIcon } from "../dist/Icons/DevinIcon.js";
import { QwenIcon } from "../dist/Icons/QwenIcon.js";
import { DeepSeekIcon } from "../dist/Icons/DeepSeekIcon.js";

const NAMES = [
  "OpenAiIcon", "ChatGPTIcon", "AnthropicIcon", "ClaudeIcon", "GeminiIcon",
  "DeepSeekIcon", "MetaIcon", "MetaAiIcon", "LlamaIcon", "MistralIcon",
  "CohereIcon", "PerplexityIcon", "GroqIcon", "HuggingFaceIcon",
  "MidjourneyIcon", "StabilityIcon", "RunwayIcon", "ElevenLabsIcon",
  "XAiIcon", "GrokIcon", "QwenIcon", "BaiduIcon", "ErnieIcon", "DifyIcon",
  "LangChainIcon", "N8nIcon", "OllamaIcon", "PoeIcon", "CursorIcon",
  "GitHubCopilotIcon", "MicrosoftCopilotIcon", "DevinIcon", "NotionIcon",
  "SunoIcon", "IdeogramIcon", "PikaIcon", "LumaIcon", "SoraIcon",
  "CharacterAiIcon", "GrammarlyIcon", "FireflyIcon", "NotebookLmIcon",
  "AmazonQIcon", "AppleIntelligenceIcon", "SiriIcon", "AlexaIcon",
  "GalaxyAiIcon", "ReplicateIcon", "WeightsAndBiasesIcon", "TensorFlowIcon",
  "PyTorchIcon", "KerasIcon", "OpenCvIcon", "PineconeIcon", "ManusIcon",
  "KimiIcon", "MiniMaxIcon", "DeepLIcon",
];

function render(Icon, variant) {
  return renderToStaticMarkup(React.createElement(Icon, { size: 24, variant }));
}

describe("AI brand icons", () => {
  it("ships per-file mono and original AI icons", () => {
    for (const name of NAMES) {
      assert.equal(typeof icons[name], "function", name);
      const mono = render(icons[name], "mono");
      assert.match(mono, /viewBox="[^"]+"/, name);
      assert.match(mono, /currentColor/, name);
      const original = render(icons[name], "original");
      assert.match(original, /<svg/, name);
      assert.notEqual(original, mono, name);
      // Original keeps real brand colors, never a white-only mark.
      // A currentColor fill is only acceptable with a fixed brand
      // color in the style, as the older OpenAI/Anthropic icons do.
      if (original.includes("currentColor")) {
        assert.match(original, /style="color:#[0-9a-f]{3,6}"/i, name);
      }
      assert.match(
        original,
        /(fill|stroke|stop-color)="(?!#fff(?:"|fff")|white|none|transparent)[^"]+"/i,
        name,
      );
    }
  });

  it("keeps tight viewBoxes and wide wordmark aspect", () => {
    assert.match(render(icons.AnthropicIcon), /viewBox="0 3\.541 24 16\.918"/);
    assert.match(render(icons.MetaAiIcon), /viewBox="0 4\.03 24 15\.94"/);
    assert.match(render(icons.MetaIcon), /viewBox="0 4\.03 24 15\.94"/);
    for (const name of ["RunwayIcon", "SunoIcon", "CharacterAiIcon", "N8nIcon"]) {
      const viewBox = render(icons[name]).match(/viewBox="([^"]+)"/)[1];
      const [, , width, height] = viewBox.split(" ").map(Number);
      assert.ok(width > height * 2, `${name} ${viewBox}`);
    }
  });

  it("categorizes every AI icon in AI plus at least one more category", () => {
    const byName = new Map();
    for (const category of iconCategories) {
      for (const name of category.icons) {
        if (!byName.has(name)) byName.set(name, []);
        byName.get(name).push(category.label);
      }
    }
    for (const name of NAMES) {
      const labels = byName.get(name) || [];
      assert.ok(labels.includes("AI"), `${name} missing from AI`);
      assert.ok(labels.length >= 2, `${name} in only ${labels.join(",")}`);
    }
  });

  it("keeps the verified official marks", () => {
    // Dify: official blue glyph.
    assert.match(render(DifyIcon, "original"), /#03f/i);
    // DeepL: navy speech hexagon with white nodes.
    const deepL = render(DeepLIcon, "original");
    assert.match(deepL, /#0f2b46/i);
    assert.match(deepL, /#fff/i);
    assert.match(render(DeepLIcon, "mono"), /<mask/);
    // Devin: three connected hexagons with oval cutouts.
    assert.match(render(DevinIcon, "original"), /<path/);
    assert.equal(typeof DevinIcon, "function");
    // Qwen: blue pinwheel segments.
    const qwen = render(QwenIcon, "original");
    assert.ok((qwen.match(/<path/g) || []).length >= 3, qwen);
    assert.match(qwen, /#082dff/i);
    // DeepSeek: blue whale.
    assert.match(render(DeepSeekIcon, "original"), /#4d6bfe/i);
  });

  it("keeps per-file default and named exports", () => {
    assert.equal(ChatGPTIconDefault, ChatGPTIcon);
    assert.equal(typeof OpenAiIcon, "function");
    assert.match(render(OpenAiIcon, "original"), /#000000/);
    assert.match(render(GeminiIcon, "original"), /stackdiorama-gemini-gradient/);
    assert.match(render(icons.MetaAiIcon, "original"), /stackdiorama-meta-ai-gradient/);
  });
});
