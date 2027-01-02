import js from "@eslint/js";
import tseslint from "typescript-eslint";

export default tseslint.config(
  { ignores: ["dist/**", "node_modules/**", "pages/**"] },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    files: ["src/**/*.{ts,tsx}", "test/**/*.mjs", "scripts/**/*.mjs"],
    languageOptions: { ecmaVersion: 2022, sourceType: "module", globals: { URL: "readonly", console: "readonly", process: "readonly", describe: "readonly", it: "readonly", before: "readonly", after: "readonly", window: "readonly", document: "readonly", navigator: "readonly", localStorage: "readonly", fetch: "readonly", AbortController: "readonly", IntersectionObserver: "readonly", DOMException: "readonly" } },
    rules: { "@typescript-eslint/no-unused-vars": ["error", { argsIgnorePattern: "^_" }] },
  },
);
