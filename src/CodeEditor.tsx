import { useEffect, useMemo, useRef, useState } from "react";
import type { CSSProperties, HTMLAttributes, ReactNode } from "react";
import { basicSetup } from "codemirror";
import { indentWithTab } from "@codemirror/commands";
import { HighlightStyle, indentUnit, LanguageDescription, syntaxHighlighting } from "@codemirror/language";
import { tags } from "@lezer/highlight";
import { CopyIcon } from "./Icons/CopyIcon";
import { languages } from "@codemirror/language-data";
import { Compartment, EditorState } from "@codemirror/state";
import type { Extension } from "@codemirror/state";
import { EditorView, keymap, placeholder as placeholderExtension } from "@codemirror/view";
import { customStyle, optionalColor, safeBackground, safeGradient, safeStyleValue } from "./customize";

/**
 * Any CodeMirror language name or alias, for example "tsx", "php",
 * "python", "rust", "go", "sql", "html", "css", "json", "yaml",
 * "markdown", "shell", or "text" for plain text. The matching language
 * package is lazy-loaded with a dynamic import, so only the language in
 * use enters the bundle. Unknown names fall back to plain text.
 */
export type CodeEditorLanguage = string;

/** Names of every built-in lazy-loaded language. */
export const codeEditorLanguages: string[] = languages.map((l) => l.name);

/** Cursor position reported through `onCursorChange`. */
export interface CodeEditorCursor {
  /** 1-based line number. */
  line: number;
  /** 1-based column number. */
  column: number;
  /** Absolute document offset of the selection head. */
  head: number;
  /** Number of selected characters. */
  selectionLength: number;
}

export interface CodeEditorProps {
  value?: string;
  defaultValue?: string;
  language?: CodeEditorLanguage;
  /**
   * Custom CodeMirror language extension. When set, it replaces the
   * built-in lazy-loaded language. Install the language package in your
   * own app (it is an optional dependency of your app, never required by
   * Stackdiorama) and pass its extension, for example:
   * `import { php } from "@codemirror/lang-php"` then
   * `languageExtension={php()}`. Any CodeMirror `Extension` works, so
   * custom or third-party languages are supported the same way.
   */
  languageExtension?: Extension;
  /** Extra CodeMirror extensions appended after the language. */
  extensions?: Extension;
  /** "system" (default) follows data-theme, then prefers-color-scheme. */
  theme?: "dark" | "light" | "system";
  readOnly?: boolean;
  editable?: boolean;
  lineNumbers?: boolean;
  /** Soft-wrap long lines. Alias of `wordWrap`. */
  wrap?: boolean;
  wordWrap?: boolean;
  height?: number | string;
  /** File name shown as the single tab. Alias of `fileName`. */
  file?: string;
  fileName?: string;
  tabs?: string[];
  activeTab?: string;
  onTabChange?: (tab: string) => void;
  onChange?: (value: string) => void;
  onCursorChange?: (cursor: CodeEditorCursor) => void;
  onFocus?: () => void;
  onBlur?: () => void;
  headerActions?: ReactNode;
  /** Placeholder text shown while the editor is empty. */
  placeholder?: string;
  /** Accessible name for the editor region. */
  label?: string;
  autoFocus?: boolean;
  /** Indent width in spaces. Tab indents instead of moving focus. */
  tabSize?: number;
  fontSize?: number;
  /** Show the coral/gold/teal window dots in the header bar. */
  showDots?: boolean;
  /** Show the status bar: engine, language, Ln/Col, lines and chars. */
  showStatusBar?: boolean;
  /** Custom status bar content, replaces the default status bar. */
  statusBar?: ReactNode;
  /** Human-readable language label for the status bar. */
  languageLabel?: string;
  /** Show a Copy code button in the header bar. */
  copyable?: boolean;
  copyLabel?: string;
  copiedLabel?: string;
  onCopy?: (code: string) => void;
  /** Called when copying fails, for example when clipboard access is denied. */
  onCopyError?: (code: string) => void;
  /** Show a Reset button restoring `defaultValue`. */
  resettable?: boolean;
  /** Show the Space toolbar toggles: Wrap, Light/Dark, Read-only. */
  toolbar?: boolean;
  onWrapChange?: (wrap: boolean) => void;
  onThemeChange?: (theme: "dark" | "light") => void;
  onReadOnlyChange?: (readOnly: boolean) => void;
  resetLabel?: string;
  onReset?: () => void;
  children?: ReactNode;
  attributes?: HTMLAttributes<HTMLElement> & Record<`data-${string}`, string | number | boolean | undefined>;
  radius?: number | string;
  className?: string;
  style?: CSSProperties;
  color?: string;
  background?: string;
  gradient?: boolean;
  gradientFrom?: string;
  gradientTo?: string;
}

const LANGUAGE_LABELS: Record<string, string> = {
  tsx: "TypeScript React",
  typescript: "TypeScript",
  javascript: "JavaScript",
  jsx: "JavaScript React",
  css: "CSS",
  json: "JSON",
  markdown: "Markdown",
  html: "HTML",
  php: "PHP",
  python: "Python",
  rust: "Rust",
  go: "Go",
  sql: "SQL",
  yaml: "YAML",
  shell: "Shell",
  text: "Plain text",
};

/** Dark syntax palette matching the Space oneDark editor. */
const darkHighlightStyle = HighlightStyle.define([
  { tag: tags.keyword, color: "#c678dd" },
  { tag: [tags.string, tags.special(tags.string)], color: "#98c379" },
  { tag: [tags.number, tags.bool, tags.null], color: "#d19a66" },
  { tag: tags.comment, color: "#7f848e", fontStyle: "italic" },
  { tag: tags.function(tags.variableName), color: "#61afef" },
  { tag: [tags.typeName, tags.className], color: "#e5c07b" },
  { tag: tags.propertyName, color: "#e06c75" },
  { tag: tags.tagName, color: "#e06c75" },
  { tag: tags.attributeName, color: "#d19a66" },
  { tag: tags.operator, color: "#56b6c2" },
  { tag: tags.punctuation, color: "#abb2bf" },
]);

interface EditorExtensionOptions {
  dark: boolean;
  editable: boolean;
  readOnly: boolean;
  wrap: boolean;
  lineNumbers: boolean;
  placeholder?: string;
  label: string;
  tabSize: number;
  fontSize: number;
  background: string;
  color: string;
  customSurface: boolean;
}

/**
 * Prop-driven extensions, held in a compartment so changing theme, wrap,
 * read-only, placeholder or colors reconfigures the running editor
 * instead of recreating it and losing the document, selection and undo
 * history.
 */
function editorExtensions(options: EditorExtensionOptions): Extension[] {
  const { dark } = options;
  const extensions: Extension[] = [
    EditorState.tabSize.of(options.tabSize),
    indentUnit.of(" ".repeat(options.tabSize)),
    EditorView.editable.of(options.editable && !options.readOnly),
    EditorState.readOnly.of(options.readOnly || !options.editable),
    EditorView.theme({
      "&": {
        height: "100%",
        fontSize: `${options.fontSize / 16}rem`,
        background: safeBackground(options.background) ?? "transparent",
        color: optionalColor(options.color) ?? "inherit",
      },
      ".cm-scroller": {
        overflow: "auto",
        fontFamily: "var(--stackdiorama-font-mono, ui-monospace, SFMono-Regular, Menlo, monospace)",
        lineHeight: "1.65",
      },
      ".cm-content": { padding: "0.875rem 0", caretColor: "#FF8A47" },
      ".cm-placeholder": { color: "inherit", opacity: "0.55" },
      ".cm-gutters": {
        backgroundColor: optionalColor(options.customSurface ? "transparent" : dark ? "#1F242E" : "#EEF0F3") ?? "transparent",
        color: optionalColor(dark ? "#7C8594" : "#98A0AC") ?? "inherit",
        border: "none",
      },
      ".cm-activeLine": { backgroundColor: optionalColor(dark ? "rgba(255,255,255,0.04)" : "rgba(255,138,71,0.08)") ?? "transparent" },
      ".cm-activeLineGutter": { backgroundColor: optionalColor(dark ? "rgba(255,255,255,0.07)" : "rgba(255,138,71,0.14)") ?? "transparent" },
      ".cm-selectionBackground": { backgroundColor: "rgba(56,189,248,0.28) !important" },
      "&.cm-focused": { outline: "none" },
      "@media (max-width: 560px)": { "&": { fontSize: "0.75rem" } },
    }, { dark }),
  ];
  if (dark) extensions.push(syntaxHighlighting(darkHighlightStyle));
  if (options.placeholder) extensions.push(placeholderExtension(options.placeholder));
  if (options.label) extensions.push(EditorView.contentAttributes.of({ "aria-label": options.label }));
  if (options.wrap) extensions.push(EditorView.lineWrapping);
  if (!options.lineNumbers) extensions.push(EditorView.theme({ ".cm-gutters": { display: "none" } }));
  return extensions;
}

export function CodeEditor({
  value, defaultValue = "", language = "tsx", languageExtension, extensions: extraExtensions,
  theme = "system", readOnly = false,
  editable = true, lineNumbers: showLineNumbers = true, wrap, wordWrap = false,
  height, file, fileName, tabs, activeTab, onTabChange, onChange, onCursorChange,
  onFocus, onBlur, headerActions, placeholder, label = "Code editor", autoFocus = false,
  tabSize = 2, fontSize = 13.5, showDots = true, showStatusBar = true, statusBar,
  languageLabel, copyable = true, copyLabel = "Copy code", copiedLabel = "Copied", onCopy, onCopyError,
  resettable = true, resetLabel = "Reset", onReset,
  toolbar = true, onWrapChange, onThemeChange, onReadOnlyChange,
  children, attributes, radius, className = "", style, color, background,
  gradient, gradientFrom, gradientTo,
}: CodeEditorProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const viewRef = useRef<EditorView | null>(null);
  const changeRef = useRef(onChange);
  changeRef.current = onChange;
  const suppressChangeRef = useRef(false);
  const cursorRef = useRef(onCursorChange);
  cursorRef.current = onCursorChange;
  const focusRef = useRef(onFocus);
  focusRef.current = onFocus;
  const blurRef = useRef(onBlur);
  blurRef.current = onBlur;
  const initialRef = useRef(value ?? defaultValue);
  const copyTimerRef = useRef<number | undefined>(undefined);
  const [compartments] = useState(() => ({ dynamic: new Compartment(), language: new Compartment(), extra: new Compartment() }));
  const [wrapState, setWrapState] = useState(wrap ?? wordWrap);
  useEffect(() => { setWrapState(wrap ?? wordWrap); }, [wrap, wordWrap]);
  const wrapLines = wrapState;
  const [themeState, setThemeState] = useState<"dark" | "light">(
    theme === "light" ? "light" : "dark",
  );
  useEffect(() => {
    if (theme !== "system") { setThemeState(theme); return; }
    const resolve = () => {
      const forced = document.documentElement.getAttribute("data-theme");
      setThemeState(
        forced === "dark" || forced === "light"
          ? forced
          : window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light",
      );
    };
    resolve();
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    media.addEventListener("change", resolve);
    const observer = new MutationObserver(resolve);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => { media.removeEventListener("change", resolve); observer.disconnect(); };
  }, [theme]);
  const dark = themeState === "dark";
  const [readOnlyState, setReadOnlyState] = useState(readOnly);
  useEffect(() => { setReadOnlyState(readOnly); }, [readOnly]);
  const [cursor, setCursor] = useState<CodeEditorCursor>({ line: 1, column: 1, head: 0, selectionLength: 0 });
  const [counts, setCounts] = useState(() => {
    const code = value ?? defaultValue;
    return { lines: code.split("\n").length, chars: code.length };
  });
  const [copied, setCopied] = useState(false);
  useEffect(() => () => window.clearTimeout(copyTimerRef.current), []);

  // An explicit style wins over the color props, matching customStyle,
  // and the editor surface follows the same resolved colors as the frame
  // so background and gradient are visible where the code is.
  const mergedStyle: CSSProperties = { ...attributes?.style, ...style };
  const styleBackground = typeof mergedStyle.background === "string"
    ? mergedStyle.background
    : typeof mergedStyle.backgroundColor === "string" ? mergedStyle.backgroundColor : undefined;
  const styleColor = typeof mergedStyle.color === "string" ? mergedStyle.color : undefined;
  const customSurface = styleBackground !== undefined || gradient === true || background !== undefined;
  const editorBackground = styleBackground
    ?? (gradient ? safeGradient(`linear-gradient(135deg, ${gradientFrom ?? "#ff5a5f"}, ${gradientTo ?? "#ff8a47"})`) : background)
    ?? (dark ? "#171B21" : "#FFFFFF");
  const editorColor = styleColor ?? color ?? (dark ? "#E7EBF0" : "#20242C");
  const hasCustomColor = styleColor !== undefined || color !== undefined;
  const safeTabSize = Number.isFinite(tabSize) ? Math.min(8, Math.max(1, Math.round(tabSize))) : 2;
  const safeFontSize = Number.isFinite(fontSize) && fontSize > 0 ? fontSize : 13.5;

  const dynamicExtensions = useMemo(() => editorExtensions({
    dark,
    editable,
    readOnly: readOnlyState,
    wrap: wrapLines,
    lineNumbers: showLineNumbers,
    placeholder,
    label,
    tabSize: safeTabSize,
    fontSize: safeFontSize,
    background: safeBackground(editorBackground) ?? "transparent",
    color: optionalColor(editorColor) ?? "inherit",
    customSurface,
  }), [customSurface, dark, editable, editorBackground, editorColor, label,
    placeholder, readOnlyState, safeFontSize, safeTabSize, showLineNumbers, wrapLines]);

  // The view is created once with the first render's extensions; the two
  // effects below reconfigure the compartments on later prop changes.
  useEffect(() => {
    if (!hostRef.current) return;
    const view = new EditorView({
      state: EditorState.create({
        doc: initialRef.current,
        extensions: [
          basicSetup,
          keymap.of([indentWithTab]),
          EditorView.updateListener.of((update) => {
            if (update.docChanged) {
              const code = update.state.doc.toString();
              if (!suppressChangeRef.current) changeRef.current?.(code);
              setCounts({ lines: update.state.doc.lines, chars: code.length });
            }
            if (update.docChanged || update.selectionSet) {
              const head = update.state.selection.main.head;
              const line = update.state.doc.lineAt(head);
              const next: CodeEditorCursor = {
                line: line.number,
                column: head - line.from + 1,
                head,
                selectionLength: Math.abs(update.state.selection.main.to - update.state.selection.main.from),
              };
              setCursor(next);
              cursorRef.current?.(next);
            }
            if (update.focusChanged) {
              if (update.view.hasFocus) focusRef.current?.();
              else blurRef.current?.();
            }
          }),
          compartments.dynamic.of(dynamicExtensions),
          compartments.language.of(languageExtension ?? []),
          compartments.extra.of(extraExtensions ?? []),
        ],
      }),
      parent: hostRef.current,
    });
    viewRef.current = view;
    if (autoFocus) view.focus();
    return () => {
      view.destroy();
      if (viewRef.current === view) viewRef.current = null;
    };
    // Mount only: dynamicExtensions, languageExtension and autoFocus are
    // the first render's values here and are synced by the effects below.
  }, [compartments]);

  useEffect(() => {
    viewRef.current?.dispatch({ effects: compartments.dynamic.reconfigure(dynamicExtensions) });
  }, [compartments, dynamicExtensions]);

  useEffect(() => {
    viewRef.current?.dispatch({ effects: compartments.extra.reconfigure(extraExtensions ?? []) });
  }, [compartments, extraExtensions]);

  useEffect(() => {
    const view = viewRef.current;
    if (!view) return;
    if (languageExtension) {
      view.dispatch({ effects: compartments.language.reconfigure(languageExtension) });
      return;
    }
    const name = language.trim().toLowerCase();
    const description = name && name !== "text"
      ? LanguageDescription.matchLanguageName(languages, language, true)
      : null;
    if (!description) {
      view.dispatch({ effects: compartments.language.reconfigure([]) });
      return;
    }
    let live = true;
    description.load().then((support) => {
      if (live && viewRef.current === view) {
        view.dispatch({ effects: compartments.language.reconfigure(support) });
      }
    }).catch(() => {
      // Unknown or failed language: stay plain text.
      if (live && viewRef.current === view) {
        view.dispatch({ effects: compartments.language.reconfigure([]) });
      }
    });
    return () => { live = false; };
  }, [compartments, language, languageExtension]);

  useEffect(() => {
    const view = viewRef.current;
    if (view && value !== undefined && value !== view.state.doc.toString()) {
      const selection = view.state.selection.main;
      suppressChangeRef.current = true;
      view.dispatch({
        changes: { from: 0, to: view.state.doc.length, insert: value },
        selection: {
          anchor: Math.min(selection.anchor, value.length),
          head: Math.min(selection.head, value.length),
        },
      });
      suppressChangeRef.current = false;
    }
  }, [value]);

  const tabList = tabs ?? (file ?? fileName ? [file ?? fileName as string] : []);
  const [innerTab, setInnerTab] = useState<string | undefined>(undefined);
  const currentTab = activeTab ?? innerTab ?? tabList[0];
  const resetDisabled = readOnlyState || !editable;

  const copy = async () => {
    const code = viewRef.current?.state.doc.toString() ?? value ?? defaultValue;
    let done = false;
    try {
      await navigator.clipboard.writeText(code);
      done = true;
    } catch {
      const area = document.createElement("textarea");
      area.value = code;
      area.readOnly = true;
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      try {
        done = document.execCommand("copy");
      } catch {
        // Copy is unavailable; leave the button label unchanged.
      }
      area.remove();
    }
    if (!done) { onCopyError?.(code); return; }
    setCopied(true);
    onCopy?.(code);
    window.clearTimeout(copyTimerRef.current);
    copyTimerRef.current = window.setTimeout(() => setCopied(false), 1600);
  };

  const reset = () => {
    const view = viewRef.current;
    if (!view || resetDisabled) return;
    view.dispatch({ changes: { from: 0, to: view.state.doc.length, insert: defaultValue } });
    onReset?.();
  };

  const chromeColor = hasCustomColor ? editorColor : dark ? "#C7CEDA" : "var(--stackdiorama-muted)";
  const barStyle: CSSProperties = {
    background: safeBackground(customSurface ? "transparent" : dark ? "#1F242E" : "var(--stackdiorama-surface-2, #EEF0F3)"),
    borderColor: optionalColor(dark ? "#343A44" : "var(--stackdiorama-border)"),
  };
  const actionButtonClass = "stackdiorama-code-editor__action [border:1px_solid] rounded-[0.5rem] bg-transparent [padding:0.375rem_0.625rem] [font-size:0.75rem] [font-weight:700] [min-height:2.125rem] inline-flex [gap:0.375rem] items-center cursor-pointer [font-family:inherit] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:[outline-color:var(--stackdiorama-orange)]";
  const actionButtonStyle: CSSProperties = {
    borderColor: optionalColor(dark ? "#3C434F" : "var(--stackdiorama-border)"),
    color: optionalColor(chromeColor),
  };

  return (
    <div
      {...attributes}
      className={`stackdiorama-code-editor stackdiorama-code-editor--${themeState} min-w-[0] max-w-full [border:1px_solid] rounded-[0.75rem] overflow-hidden [font-family:var(--stackdiorama-font)] ${attributes?.className ?? ""} ${className}`.trim()}
      style={customStyle({
        borderColor: optionalColor(dark ? "#343A44" : "var(--stackdiorama-border)"),
        borderRadius: radius ?? 12,
        background: safeBackground(editorBackground),
        color: optionalColor(editorColor),
        boxShadow: "var(--stackdiorama-shadow)",
      }, { color: optionalColor(color), background: safeBackground(background), gradient, gradientFrom, gradientTo, radius }, mergedStyle)}
    >
      <div className="flex items-center [gap:0.5rem] flex-wrap [padding:0.5rem_0.625rem] [border-bottom:1px_solid]" style={barStyle}>
        {showDots ? (
          <span className="inline-flex [gap:0.375rem] [margin-right:0.125rem]" aria-hidden="true">
            <i className="block [width:0.6875rem] [height:0.6875rem] rounded-full [background:#FF5A5F]" />
            <i className="block [width:0.6875rem] [height:0.6875rem] rounded-full [background:#FFC145]" />
            <i className="block [width:0.6875rem] [height:0.6875rem] rounded-full [background:#1B9C88]" />
          </span>
        ) : null}
        <div className="stackdiorama-code-editor__tabs flex [gap:0.25rem] flex-wrap" role="tablist" aria-label="Editor files">
          {tabList.map((tab, tabIndex) => (
            <button
              key={`${tab}-${tabIndex}`}
              type="button"
              role="tab"
              aria-selected={currentTab === tab}
              className={`${currentTab === tab ? "is-active " : ""}focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:[outline-color:var(--stackdiorama-orange)]`}
              style={{
                border: safeStyleValue(`1px solid ${currentTab === tab ? (dark ? "#343A44" : "var(--stackdiorama-border)") : "transparent"}`),
                background: safeBackground(currentTab === tab && !customSurface ? (dark ? "#171B21" : "#FFFFFF") : "transparent"),
                color: optionalColor(currentTab === tab
                  ? hasCustomColor ? editorColor : dark ? "#FFFFFF" : "#20242C"
                  : hasCustomColor ? editorColor : dark ? "#A6AEBB" : "var(--stackdiorama-muted)"),
                borderRadius: "0.5rem",
                padding: "0.375rem 0.6875rem",
                fontFamily: "var(--stackdiorama-font-mono, ui-monospace, Menlo, monospace)",
                fontSize: "0.75rem",
                fontWeight: 600,
                minHeight: "2.125rem",
                cursor: "pointer",
              }}
              onClick={() => {
                if (tab === currentTab) return;
                if (activeTab === undefined) setInnerTab(tab);
                onTabChange?.(tab);
              }}
            >
              {tab}
            </button>
          ))}
        </div>
        <span className="[margin-left:auto] max-[560px]:[margin-left:0] flex [gap:0.375rem] flex-wrap items-center">
          {toolbar ? (
            <>
              <button type="button" className={actionButtonClass} aria-pressed={wrapLines}
                style={wrapLines ? { background: "#FF5A5F", borderColor: "transparent", color: "#FFFFFF" } : actionButtonStyle}
                onClick={() => { setWrapState(!wrapLines); onWrapChange?.(!wrapLines); }}>
                Wrap
              </button>
              <button type="button" className={actionButtonClass} aria-pressed={!dark}
                style={!dark ? { background: "#FF5A5F", borderColor: "transparent", color: "#FFFFFF" } : actionButtonStyle}
                onClick={() => {
                  const next = dark ? "light" : "dark";
                  setThemeState(next);
                  onThemeChange?.(next);
                }}>
                {dark ? "Light" : "Dark"}
              </button>
              <button type="button" className={actionButtonClass} aria-pressed={readOnlyState}
                style={readOnlyState ? { background: "#FF5A5F", borderColor: "transparent", color: "#FFFFFF" } : actionButtonStyle}
                onClick={() => { setReadOnlyState(!readOnlyState); onReadOnlyChange?.(!readOnlyState); }}>
                Read-only
              </button>
            </>
          ) : null}
          {headerActions}
          {resettable ? (
            <button type="button" className={actionButtonClass} disabled={resetDisabled}
              style={resetDisabled ? { ...actionButtonStyle, opacity: 0.5, cursor: "not-allowed" } : actionButtonStyle}
              onClick={reset}>
              {resetLabel}
            </button>
          ) : null}
          {copyable ? (
            <button type="button" className={actionButtonClass} style={actionButtonStyle} aria-live="polite" onClick={() => void copy()}>
              <CopyIcon size={13} />
              {copied ? copiedLabel : copyLabel}
            </button>
          ) : null}
        </span>
      </div>
      <div ref={hostRef} className="stackdiorama-code-editor__host overflow-auto [height:21.25rem] max-[560px]:[height:18.75rem]" style={{ height, minHeight: height === undefined ? "18.75rem" : undefined }} />
      {statusBar ?? (showStatusBar ? (
        <div
          className="stackdiorama-code-editor__status flex [gap:0.875rem] flex-wrap items-center [padding:0.5rem_0.75rem] [border-top:1px_solid] [font-family:var(--stackdiorama-font-mono,ui-monospace,Menlo,monospace)] [font-size:0.6875rem]"
          style={{ ...barStyle, color: optionalColor(hasCustomColor ? editorColor : dark ? "#98A0AC" : "var(--stackdiorama-muted)") }}
        >
          <span><b style={{ color: "#FFC145", fontWeight: 600 }}>CodeMirror 6</b></span>
          <span>{languageLabel ?? LANGUAGE_LABELS[language.trim().toLowerCase()] ?? (language.trim() || "Plain text")}</span>
          <span>Ln {cursor.line}, Col {cursor.column}</span>
          <span>{counts.lines} {counts.lines === 1 ? "line" : "lines"} {"\u00b7"} {counts.chars} {counts.chars === 1 ? "char" : "chars"}</span>
          <span className="[margin-left:auto]">{"Ctrl/\u2318-F find \u00b7 Tab indent \u00b7 UTF-8 \u00b7 LF"}</span>
        </div>
      ) : null)}
      {children}
    </div>
  );
}

export default CodeEditor;
