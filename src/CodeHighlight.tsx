import { useEffect, useMemo, useRef, useState } from "react";
import type {
  CSSProperties, HTMLAttributes, MouseEventHandler, ReactNode,
} from "react";
import { CheckIcon } from "./Icons/CheckIcon";
import { CopyIcon } from "./Icons/CopyIcon";
import { EditIcon } from "./Icons/EditIcon";
import { EyeIcon } from "./Icons/EyeIcon";

import { customStyle, optionalColor, safeBackground, safeStyleValue } from "./customize";

export type CodeTokenKind =
  | "keyword" | "string" | "number" | "comment" | "function"
  | "type" | "property" | "tag" | "punctuation" | "plain";

export interface CodeToken {
  text: string;
  kind: CodeTokenKind;
}

/** One file shown as a tab, like the Space CodeHighlight file switcher. */
export interface CodeHighlightFile {
  name: string;
  code: string;
  /** Language id ("tsx") or label ("TypeScript React") for the footer. */
  language?: string;
}

export interface CodeHighlightProps {
  code?: string;
  /** File name shown as the single tab. */
  file?: string;
  /** Alias of `file`. */
  fileName?: string;
  /** Multiple files with tab switching; each keeps its own edits. */
  files?: CodeHighlightFile[];
  activeFile?: string;
  onFileChange?: (file: string) => void;
  language?: string;
  title?: ReactNode;
  showLineNumbers?: boolean;
  copyable?: boolean;
  copyLabel?: string;
  copiedLabel?: string;
  onCopy?: (code: string) => void;
  /** Called when copying fails, for example when clipboard access is denied. */
  onCopyError?: (code: string) => void;
  /** Click handler for the whole block, composed with attributes.onClick. */
  onClick?: MouseEventHandler<HTMLElement>;
  /** Visual variant: default (border and shadow), flat, or outline. */
  variant?: "default" | "flat" | "outline";
  /** Density and font scale of the header, code, and footer. */
  size?: "sm" | "md" | "lg";
  /** Placeholder text shown while the code is empty. */
  placeholder?: string;
  /** Optional icon shown in the header before the title or file tabs. */
  icon?: ReactNode;
  /** Show the Edit/Preview toggle with an in-place textarea. On by
   * default, like the Space editor bar; pass false for read-only. */
  editable?: boolean;
  defaultEditing?: boolean;
  onEditingChange?: (editing: boolean) => void;
  onChange?: (code: string, file?: string) => void;
  /** 1-based line numbers to emphasize. */
  highlightLines?: number[];
  wrap?: boolean;
  /** Show the Wrap toggle button. */
  wrapToggle?: boolean;
  onWrapChange?: (wrap: boolean) => void;
  /** Maximum code area height; a number is treated as pixels and rendered in rem. */
  maxHeight?: number | string;
  /** Override token colors by kind. */
  tokenColors?: Partial<Record<CodeTokenKind, string>>;
  color?: string;
  background?: string;
  radius?: number | string;
  header?: ReactNode;
  footer?: ReactNode;
  children?: ReactNode;
  attributes?: HTMLAttributes<HTMLElement> & Record<`data-${string}`, string | number | boolean | undefined>;
  className?: string;
  style?: CSSProperties;
  gradient?: boolean;
  gradientFrom?: string;
  gradientTo?: string;
}

const KEYWORDS = new Set([
  "import", "from", "export", "default", "const", "let", "var", "function",
  "return", "if", "else", "for", "while", "do", "switch", "case", "break",
  "continue", "new", "class", "extends", "super", "this", "typeof",
  "instanceof", "in", "of", "async", "await", "yield", "try", "catch",
  "finally", "throw", "delete", "void", "null", "undefined", "true",
  "false", "interface", "type", "enum", "implements", "readonly", "public",
  "private", "protected", "static", "abstract", "as", "satisfies", "keyof",
  "def", "print", "None", "True", "False", "lambda", "pass", "with",
  "fn", "mut", "impl", "struct", "pub", "use", "match", "where",
  "SELECT", "FROM", "WHERE", "INSERT", "UPDATE", "DELETE", "JOIN", "ON",
  "GROUP", "ORDER", "BY", "LIMIT", "CREATE", "TABLE",
]);

const TOKEN_PATTERN = new RegExp([
  String.raw`(?<comment>\/\/[^\n]*|\/\*[\s\S]*?\*\/|#![^\n]*|#\s[^\n]*|<!--[\s\S]*?-->)`,
  String.raw`(?<string>"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|` + "`(?:\\\\.|[^`\\\\])*`" + ")",
  String.raw`(?<number>\b\d[\d_]*(?:\.\d+)?(?:[eE][+-]?\d+)?\b|\b0[xX][0-9a-fA-F]+\b)`,
  String.raw`(?<tag><\/?[A-Za-z][\w.-]*|\/?>)`,
  String.raw`(?<word>[A-Za-z_$][\w$-]*)`,
  String.raw`(?<punctuation>[{}()[\];,.:=<>+\-*/%&|!?@]+)`,
  String.raw`(?<plain>\s+|.)`,
].join("|"), "g");

/** Small dependency-free tokenizer, good enough for docs snippets. */
export function tokenizeCode(code: string): CodeToken[] {
  const tokens: CodeToken[] = [];
  for (const match of code.matchAll(TOKEN_PATTERN)) {
    const groups = match.groups ?? {};
    const text = match[0];
    if (groups.comment) tokens.push({ text, kind: "comment" });
    else if (groups.string) tokens.push({ text, kind: "string" });
    else if (groups.number) tokens.push({ text, kind: "number" });
    else if (groups.tag) tokens.push({ text, kind: "tag" });
    else if (groups.word) {
      const rest = code.slice((match.index ?? 0) + text.length);
      let kind: CodeTokenKind = "plain";
      if (KEYWORDS.has(text)) kind = "keyword";
      // Space tokenizer: a word directly before "=" is a JSX prop.
      else if (/^=(?![=>])/.test(rest)) kind = "property";
      else if (/^\s*\(/.test(rest)) kind = "function";
      else if (/^[A-Z]/.test(text)) kind = "type";
      tokens.push({ text, kind });
    } else if (groups.punctuation) tokens.push({ text, kind: "punctuation" });
    else tokens.push({ text, kind: "plain" });
  }
  return tokens;
}

/**
 * Space token palette (.tok-kw/.tok-str/.tok-com/.tok-tag/.tok-prop/
 * .tok-num/.tok-fn) as the dark branch of light-dark(), with readable
 * light counterparts. light-dark() resolves from color-scheme, which
 * styles.css sets from prefers-color-scheme by default and from an
 * explicit data-theme when one is set, so the block follows the device
 * instead of forcing one scheme.
 */
const defaultTokenColors: Record<CodeTokenKind, string> = {
  keyword: "light-dark(#C2255C, #FF8A9E)",
  string: "light-dark(#9A6200, #FFC145)",
  number: "light-dark(#6D28D9, #C4B5FD)",
  comment: "light-dark(#68707D, #7C8594)",
  function: "light-dark(#1D6FB8, #93C5FD)",
  type: "light-dark(#147A6B, #7DD3C8)",
  property: "light-dark(#C75112, #FFB27D)",
  tag: "light-dark(#147A6B, #7DD3C8)",
  punctuation: "inherit",
  plain: "inherit",
};

const LANGUAGE_LABELS: Record<string, string> = {
  tsx: "TypeScript React",
  ts: "TypeScript",
  typescript: "TypeScript",
  jsx: "JavaScript React",
  js: "JavaScript",
  javascript: "JavaScript",
  css: "CSS",
  json: "JSON",
  markdown: "Markdown",
  md: "Markdown",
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

const sizeStyles = {
  sm: {
    codeFont: "0.75rem", barFont: "0.6875rem", titleFont: "0.75rem",
    headerPadding: "0.5rem 0.75rem", buttonPadding: "0.3125rem 0.5625rem",
    tabPadding: "0.3125rem 0.5rem", buttonMinHeight: "1.875rem",
    codePadding: "0.75rem 0", editPadding: "0.875rem 1rem",
    footerPadding: "0.4375rem 0.75rem", iconSize: "0.75rem",
  },
  md: {
    codeFont: "0.8rem", barFont: "0.75rem", titleFont: "0.8125rem",
    headerPadding: "0.5625rem 0.75rem", buttonPadding: "0.375rem 0.6875rem",
    tabPadding: "0.375rem 0.625rem", buttonMinHeight: "2.125rem",
    codePadding: "0.875rem 0", editPadding: "1rem 1.125rem",
    footerPadding: "0.5rem 0.875rem", iconSize: "0.875rem",
  },
  lg: {
    codeFont: "0.875rem", barFont: "0.8125rem", titleFont: "0.875rem",
    headerPadding: "0.625rem 0.875rem", buttonPadding: "0.4375rem 0.75rem",
    tabPadding: "0.4375rem 0.75rem", buttonMinHeight: "2.375rem",
    codePadding: "1rem 0", editPadding: "1.125rem 1.25rem",
    footerPadding: "0.5625rem 1rem", iconSize: "1rem",
  },
} as const;

function barButtonStyle(
  scale: (typeof sizeStyles)[keyof typeof sizeStyles],
  color?: string,
): CSSProperties {
  return {
    border: "0.0625rem solid light-dark(#D3D8E0, #3C434F)",
    background: "light-dark(#FFFFFF, #262B35)",
    color: optionalColor(color ?? "light-dark(#3A414D, #D6DBE3)"),
    borderRadius: "0.5rem",
    padding: scale.buttonPadding,
    fontSize: scale.barFont,
    fontWeight: 700,
    display: "inline-flex",
    gap: "0.375rem",
    alignItems: "center",
    minHeight: scale.buttonMinHeight,
    cursor: "pointer",
    fontFamily: "inherit",
  };
}

/** A numeric size prop is pixels; render it in rem like every other size. */
function toRem(value: number | string): string {
  return typeof value === "number" ? `${value / 16}rem` : value;
}

export function CodeHighlight({
  code = "", file, fileName, files, activeFile, onFileChange, language, title,
  showLineNumbers = true, copyable = true,
  copyLabel = "Copy code", copiedLabel = "Copied", onCopy, onCopyError,
  onClick, variant = "default", size = "md", placeholder, icon,
  editable = true, defaultEditing = false, onEditingChange, onChange,
  highlightLines = [], wrap: wrapProp = false, wrapToggle = true, onWrapChange,
  maxHeight = "28.75rem", tokenColors, color, background, radius = "0.75rem",
  header, footer, children, attributes, className = "", style, gradient, gradientFrom, gradientTo,
}: CodeHighlightProps) {
  const fileList: CodeHighlightFile[] = files?.length
    ? files
    : [{ name: file ?? fileName ?? "", code, language }];
  const [innerFile, setInnerFile] = useState<string | undefined>(undefined);
  const currentName = activeFile ?? innerFile ?? fileList[0].name;
  const current = fileList.find((entry) => entry.name === currentName) ?? fileList[0];
  // Edits are kept per file, like the Space file switcher. Each edit
  // remembers the prop code it started from, so a later prop update is
  // not masked by a stale edit.
  const [edits, setEdits] = useState<Record<string, { base: string; value: string }>>({});
  const edit = edits[current.name];
  const currentCode = edit && edit.base === current.code ? edit.value : current.code;
  const edited = currentCode !== current.code;
  const [editing, setEditing] = useState(defaultEditing);
  const [wrap, setWrap] = useState(wrapProp);
  const [seenWrapProp, setSeenWrapProp] = useState(wrapProp);
  if (wrapProp !== seenWrapProp) {
    setSeenWrapProp(wrapProp);
    setWrap(wrapProp);
  }
  const [copied, setCopied] = useState(false);
  const copyTimer = useRef<number | undefined>(undefined);
  const areaRef = useRef<HTMLTextAreaElement>(null);
  useEffect(() => () => window.clearTimeout(copyTimer.current), []);

  const lines = useMemo(() => {
    const trimmed = currentCode.replace(/\n$/, "");
    const out: CodeToken[][] = [[]];
    for (const token of tokenizeCode(trimmed)) {
      token.text.split("\n").forEach((part, index) => {
        if (index > 0) out.push([]);
        if (part) out[out.length - 1].push({ text: part, kind: token.kind });
      });
    }
    return out;
  }, [currentCode]);
  const highlighted = useMemo(() => new Set(highlightLines), [highlightLines]);
  const colors = { ...defaultTokenColors, ...tokenColors };
  const languageLabel = LANGUAGE_LABELS[(current.language ?? language ?? "").toLowerCase()]
    ?? current.language ?? language;
  const languageId = (current.language ?? language ?? "").trim().toLowerCase();
  const languageClass = /^[a-z0-9-]+$/.test(languageId) ? `language-${languageId}` : undefined;
  // A customized background or gradient shows through the header and
  // footer instead of being covered by the default solid bars.
  const barBackground = background !== undefined || gradient
    ? "light-dark(rgba(0, 0, 0, 0.04), rgba(255, 255, 255, 0.04))"
    : "light-dark(#EEF0F3, #20242C)";
  const scale = sizeStyles[size] ?? sizeStyles.md;
  const barStyle = barButtonStyle(scale, color);
  const borderColor = variant === "outline"
    ? "light-dark(#B9C0CB, #4A5260)"
    : "light-dark(#E3E6EB, #343A44)";

  const copy = async () => {
    let copiedOk: boolean;
    try {
      await navigator.clipboard.writeText(currentCode);
      copiedOk = true;
    } catch {
      const area = document.createElement("textarea");
      area.value = currentCode;
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      try {
        copiedOk = document.execCommand("copy");
      } catch {
        copiedOk = false;
      }
      area.remove();
    }
    if (!copiedOk) {
      onCopyError?.(currentCode);
      return;
    }
    setCopied(true);
    onCopy?.(currentCode);
    window.clearTimeout(copyTimer.current);
    copyTimer.current = window.setTimeout(() => setCopied(false), 1600);
  };

  const toggleEditing = () => {
    const next = !editing;
    setEditing(next);
    onEditingChange?.(next);
    if (next) window.setTimeout(() => areaRef.current?.focus(), 0);
  };

  const selectFile = (name: string) => {
    if (activeFile === undefined) setInnerFile(name);
    onFileChange?.(name);
  };

  return (
    <figure {...attributes}
      onClick={attributes?.onClick || onClick
        ? (event) => { attributes?.onClick?.(event); onClick?.(event); }
        : undefined}
      className={`stackdiorama-code-highlight stackdiorama-code-highlight--${variant} stackdiorama-code-highlight--${size} [font-family:var(--stackdiorama-font)] overflow-hidden ${className} ${attributes?.className ?? ""}`.trim()}
      style={customStyle({
        margin: 0, borderRadius: toRem(radius), overflow: "hidden",
        background: safeBackground(background ?? "light-dark(#FFFFFF, #171B21)"),
        color: optionalColor(color ?? "light-dark(#20242C, #E7EBF0)"),
        border: safeStyleValue(variant === "flat" ? "none" : `0.0625rem solid ${borderColor}`),
        boxShadow: safeStyleValue(variant === "default" ? "var(--stackdiorama-shadow)" : "none"),
        ...attributes?.style,
      }, { color: optionalColor(color), background: safeBackground(background), gradient, gradientFrom, gradientTo, radius: toRem(radius) }, style)}>
      {header ?? (
        <figcaption
          className="stackdiorama-code-highlight__header flex items-center [gap:0.5rem] flex-wrap"
          style={{
            background: safeBackground(barBackground), padding: scale.headerPadding,
            borderBottom: safeStyleValue(variant === "flat" ? "none" : `0.0625rem solid ${borderColor}`),
          }}>
          <span className="flex [gap:0.375rem] [margin-right:0.25rem]" aria-hidden="true">
            <i className="block [width:0.6875rem] [height:0.6875rem] rounded-full [background:#FF5A5F]" />
            <i className="block [width:0.6875rem] [height:0.6875rem] rounded-full [background:#FFC145]" />
            <i className="block [width:0.6875rem] [height:0.6875rem] rounded-full [background:#1B9C88]" />
          </span>
          {icon ? (
            <span aria-hidden="true"
              className="stackdiorama-code-highlight__icon inline-flex shrink-0 items-center justify-center">
              {icon}
            </span>
          ) : null}
          {title ? (
            <strong style={{ fontSize: scale.titleFont, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{title}</strong>
          ) : (
            <span className="flex [gap:0.25rem] flex-wrap" role="tablist" aria-label="Code files"
              onKeyDown={(event) => {
                const tabs = Array.from(
                  event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="tab"]'),
                );
                const index = tabs.indexOf(document.activeElement as HTMLButtonElement);
                if (index < 0) return;
                let next = -1;
                if (event.key === "ArrowRight") next = (index + 1) % tabs.length;
                else if (event.key === "ArrowLeft") next = (index - 1 + tabs.length) % tabs.length;
                else if (event.key === "Home") next = 0;
                else if (event.key === "End") next = tabs.length - 1;
                if (next < 0) return;
                event.preventDefault();
                tabs[next].focus();
                tabs[next].click();
              }}>
              {fileList.filter((entry) => entry.name).map((entry) => {
                const selected = entry.name === current.name;
                return (
                  <button key={entry.name} type="button" role="tab" aria-selected={selected}
                    tabIndex={selected ? 0 : -1}
                    className="stackdiorama-code-highlight__tab hover:[background:light-dark(rgba(0,0,0,0.05),rgba(255,255,255,0.07))] focus-visible:[outline:0.125rem_solid_var(--stackdiorama-orange,#FF8A47)] focus-visible:[outline-offset:0.0625rem]"
                    style={{
                      border: safeStyleValue(`0.0625rem solid ${selected ? "light-dark(#D3D8E0, #3C434F)" : "transparent"}`),
                      background: safeBackground(selected
                        ? (color || background || gradient
                          ? "rgba(127, 127, 127, 0.18)"
                          : "light-dark(#FFFFFF, #2B3038)")
                        : "transparent"),
                      color: optionalColor(color ?? (selected
                        ? "light-dark(#20242C, #FFFFFF)"
                        : "light-dark(#68707D, #A6AEBB)")),
                      opacity: color && !selected ? 0.65 : undefined,
                      fontFamily: "var(--stackdiorama-font-mono, ui-monospace, Menlo, monospace)",
                      fontSize: scale.barFont, fontWeight: 600, padding: scale.tabPadding,
                      borderRadius: "0.5rem", minHeight: scale.buttonMinHeight, cursor: "pointer",
                    }}
                    onClick={() => selectFile(entry.name)}>
                    {entry.name}
                  </button>
                );
              })}
            </span>
          )}
          <span className="[margin-left:auto] flex [gap:0.4375rem] flex-wrap">
            {wrapToggle ? (
              <button type="button" aria-pressed={wrap} style={barStyle}
                className="stackdiorama-code-highlight__action hover:[border-color:#FF8A47] focus-visible:[outline:0.125rem_solid_var(--stackdiorama-orange,#FF8A47)] focus-visible:[outline-offset:0.0625rem]"
                onClick={() => { setWrap(!wrap); onWrapChange?.(!wrap); }}>
                Wrap
              </button>
            ) : null}
            {editable ? (
              <button type="button" aria-pressed={editing} style={barStyle}
                className="stackdiorama-code-highlight__action hover:[border-color:#FF8A47] focus-visible:[outline:0.125rem_solid_var(--stackdiorama-orange,#FF8A47)] focus-visible:[outline-offset:0.0625rem]"
                onClick={toggleEditing}>
                {editing ? <EyeIcon size={scale.iconSize} /> : <EditIcon size={scale.iconSize} />}
                {editing ? "Preview" : "Edit"}
              </button>
            ) : null}
            {copyable ? (
              <button type="button" aria-live="polite" style={barStyle}
                className="stackdiorama-code-highlight__action hover:[border-color:#FF8A47] focus-visible:[outline:0.125rem_solid_var(--stackdiorama-orange,#FF8A47)] focus-visible:[outline-offset:0.0625rem]"
                onClick={() => void copy()}>
                {copied ? <CheckIcon size={scale.iconSize} /> : <CopyIcon size={scale.iconSize} />}
                {copied ? copiedLabel : copyLabel}
              </button>
            ) : null}
          </span>
        </figcaption>
      )}
      {editing && editable ? (
        <textarea
          ref={areaRef}
          value={currentCode}
          spellCheck={false}
          placeholder={placeholder}
          aria-label="Edit code"
          onKeyDown={(event) => {
            if (event.key !== "Tab") return;
            event.preventDefault();
            const area = event.currentTarget;
            const { selectionStart: start, selectionEnd: end, value } = area;
            const next = event.shiftKey
              ? value.slice(0, start).replace(/ {1,2}$/, "") + value.slice(end)
              : `${value.slice(0, start)}  ${value.slice(end)}`;
            const caret = event.shiftKey
              ? start - (value.slice(0, start).length - value.slice(0, start).replace(/ {1,2}$/, "").length)
              : start + 2;
            setEdits((prev) => ({
              ...prev,
              [current.name]: { base: current.code, value: next },
            }));
            onChange?.(next, current.name || undefined);
            requestAnimationFrame(() => area.setSelectionRange(caret, caret));
          }}
          onChange={(event) => {
            const value = event.target.value;
            setEdits((prev) => ({
              ...prev,
              [current.name]: { base: current.code, value },
            }));
            onChange?.(value, current.name || undefined);
          }}
          style={{
            width: "100%", minHeight: `min(21.25rem, ${toRem(maxHeight)})`,
            background: "transparent", color: "inherit",
            border: "none", outline: "none", resize: "vertical", boxSizing: "border-box",
            fontFamily: "var(--stackdiorama-font-mono, ui-monospace, Menlo, monospace)",
            fontSize: scale.codeFont, lineHeight: 1.75, padding: scale.editPadding,
          }}
        />
      ) : (
        <div className="stackdiorama-code-highlight__body overflow-auto" style={{ maxHeight: toRem(maxHeight) }}
          role="tabpanel" aria-label={current.name || languageLabel || "Code"}>
          <pre className="m-0"
            style={{
              margin: 0, padding: scale.codePadding,
              fontFamily: "var(--stackdiorama-font-mono, ui-monospace, Menlo, Consolas, monospace)",
              fontSize: scale.codeFont, lineHeight: 1.75,
            }}>
            <code className={languageClass}
              style={{ display: "block", minWidth: wrap ? undefined : "max-content" }}>
              {!currentCode.trim() && placeholder ? (
                <span className="stackdiorama-code-highlight__placeholder"
                  style={{
                    display: "block", padding: "0 1.125rem", fontStyle: "italic",
                    color: optionalColor(color ?? "light-dark(#98A0AC, #7C8594)"),
                    opacity: color ? 0.65 : undefined, whiteSpace: "pre-wrap",
                  }}>
                  {placeholder}
                </span>
              ) : lines.map((tokens, lineIndex) => {
                const lineNumber = lineIndex + 1;
                const isHighlighted = highlighted.has(lineNumber);
                return (
                  <span key={lineNumber}
                    className="stackdiorama-code-highlight__line hover:[background:light-dark(rgba(0,0,0,0.03),rgba(255,255,255,0.035))]"
                    style={{
                      display: "grid",
                      gridTemplateColumns: showLineNumbers ? "2.875rem 1fr" : "1.125rem 1fr",
                      paddingRight: "1.125rem",
                      whiteSpace: wrap ? "pre-wrap" : "pre",
                      wordBreak: wrap ? "break-word" : undefined,
                      background: safeBackground(isHighlighted ? "rgba(255, 90, 95, .14)" : undefined),
                      boxShadow: safeStyleValue(isHighlighted ? "inset 0.1875rem 0 0 #FF5A5F" : undefined),
                    }}>
                    {showLineNumbers ? (
                      <span className="stackdiorama-code-highlight__number" aria-hidden="true"
                        style={{
                          color: optionalColor(color ?? "light-dark(#98A0AC, #5B6472)"),
                          opacity: color ? 0.55 : undefined,
                          textAlign: "right", paddingRight: "1rem",
                          userSelect: "none", fontVariantNumeric: "tabular-nums",
                        }}>
                        {lineNumber}
                      </span>
                    ) : <span aria-hidden="true" />}
                    <span>
                      {tokens.length === 0 || (tokens.length === 1 && tokens[0].text === "")
                        ? " "
                        : tokens.map((token, tokenIndex) => (
                          <span key={tokenIndex} className={`stackdiorama-code-highlight__token stackdiorama-code-highlight__token--${token.kind}`}
                            style={{
                              color: optionalColor(colors[token.kind]),
                              fontStyle: token.kind === "comment" ? "italic" : undefined,
                            }}>
                            {token.text}
                          </span>
                        ))}
                    </span>
                  </span>
                );
              })}
            </code>
          </pre>
        </div>
      )}
      {footer ?? (
        <div
          className="stackdiorama-code-highlight__footer flex [gap:0.75rem] flex-wrap [font-family:var(--stackdiorama-font-mono,ui-monospace,Menlo,monospace)]"
          style={{
            background: safeBackground(barBackground), padding: scale.footerPadding,
            fontSize: "0.6875rem",
            borderTop: safeStyleValue(variant === "flat" ? "none" : `0.0625rem solid ${borderColor}`),
            color: optionalColor(color ?? "light-dark(#68707D, #98A0AC)"),
            opacity: color ? 0.75 : undefined,
          }}>
          <span>{languageLabel ? `${languageLabel}${current.name ? ` \u00b7 ${current.name}` : ""}` : current.name}</span>
          <span>{lines.length} lines{edited ? " \u00b7 edited" : ""}</span>
          <span className="[margin-left:auto]">{"Stackdio \u00b7 UTF-8 \u00b7 LF"}</span>
        </div>
      )}
      {children}
    </figure>
  );
}

export default CodeHighlight;
