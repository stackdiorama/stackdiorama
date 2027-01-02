import { useEffect, useRef, useState } from "react";
import type { CSSProperties, HTMLAttributes, ReactNode } from "react";
import { CheckIcon } from "./Icons/CheckIcon";
import { CopyIcon } from "./Icons/CopyIcon";
import { customStyle, optionalColor, safeBackground, safeGradient } from "./customize";

type Attributes = HTMLAttributes<HTMLElement> & Record<`data-${string}`, string | number | boolean | undefined>;

interface Customization {
  color?: string;
  background?: string;
  gradient?: boolean;
  gradientFrom?: string;
  gradientTo?: string;
  radius?: number | string;
}

/**
 * Root style for the code surfaces. Precedence, lowest first: component
 * defaults, `attributes.style`, the `background` prop, the gradient while
 * enabled, then the `style` prop. Handling the gradient here keeps an
 * explicit gradient in `attributes.style` intact while `gradient` is off.
 */
function surfaceStyle(
  defaults: CSSProperties,
  props: Customization,
  attributes: Attributes | undefined,
  style: CSSProperties | undefined,
): CSSProperties {
  const gradient = props.gradient
    ? safeGradient(`linear-gradient(135deg, ${props.gradientFrom ?? "var(--stackdiorama-coral, #ff5a5f)"}, ${props.gradientTo ?? "var(--stackdiorama-orange, #ff8a47)"})`)
    : undefined;
  return customStyle(
    {
      ...defaults,
      ...attributes?.style,
      ...(props.background !== undefined ? { background: safeBackground(props.background) } : {}),
      ...(gradient ? { background: safeBackground(gradient) } : {}),
    },
    { color: optionalColor(props.color), radius: props.radius },
    style,
  );
}

async function writeClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Clipboard API unavailable or denied; fall through to the legacy path.
  }
  const area = document.createElement("textarea");
  area.value = text;
  area.readOnly = true;
  area.style.position = "fixed";
  area.style.opacity = "0";
  document.body.appendChild(area);
  area.select();
  let copied: boolean;
  try {
    copied = document.execCommand("copy");
  } catch {
    copied = false;
  }
  area.remove();
  return copied;
}

/** Copy state for an explicit copy button. Copying never happens on its own. */
function useCopied(
  text: string,
  onCopy?: (text: string) => void,
  onCopyError?: (text: string) => void,
) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  const mounted = useRef(true);
  const attempt = useRef(0);
  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
      attempt.current += 1;
      window.clearTimeout(timer.current);
    };
  }, []);
  // A new snippet has not been copied yet, whatever the previous one did.
  useEffect(() => {
    attempt.current += 1;
    window.clearTimeout(timer.current);
    setCopied(false);
  }, [text]);
  const copy = async (value: string) => {
    const current = ++attempt.current;
    const ok = await writeClipboard(value);
    // Ignore a stale attempt resolving after a newer copy or a text change.
    if (!mounted.current || current !== attempt.current) return;
    window.clearTimeout(timer.current);
    if (!ok) {
      setCopied(false);
      onCopyError?.(value);
      return;
    }
    setCopied(true);
    onCopy?.(value);
    timer.current = window.setTimeout(() => setCopied(false), 1600);
  };
  return { copied, copy };
}

function CopyButton({
  copied, copyLabel, copiedLabel, radius, disabled, onClick,
}: {
  copied: boolean;
  copyLabel: string;
  copiedLabel: string;
  radius: number | string;
  disabled?: boolean;
  onClick: () => void;
}) {
  const label = copied ? copiedLabel || "Copied" : copyLabel || "Copy";
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-live="polite"
      className="stackdiorama-code-block__copy flex-none inline-flex items-center gap-[0.3125rem] [font:inherit] [font-size:0.75rem] font-semibold px-[0.75rem] py-[0.25rem] cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed focus-visible:[outline:2px_solid_currentColor] focus-visible:[outline-offset:2px]"
      style={{
        border: "1px solid color-mix(in srgb, currentColor 22%, transparent)",
        borderRadius: typeof radius === "number" ? Math.max(0, Math.min(7, radius)) : radius,
        background: "transparent",
        color: "inherit",
      }}
    >
      {copied ? <CheckIcon /> : <CopyIcon />}
      {/* Reserve the wider label's width so Copy/Copied never shifts layout. */}
      <span style={{ display: "grid", textAlign: "center" }}>
        <span aria-hidden="true" style={{ gridArea: "1 / 1", visibility: "hidden" }}>
          {(copyLabel || "Copy").length >= (copiedLabel || "Copied").length
            ? copyLabel || "Copy"
            : copiedLabel || "Copied"}
        </span>
        <span style={{ gridArea: "1 / 1" }}>{label}</span>
      </span>
    </button>
  );
}

export interface InlineCodeProps {
  color?: string;
  background?: string;
  gradient?: boolean;
  gradientFrom?: string;
  gradientTo?: string;
  radius?: number | string;
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
  attributes?: Attributes;
}

/** Short code shown inside a line of text. */
export function InlineCode(props: InlineCodeProps) {
  const { children, className = "", style, attributes } = props;
  return (
    <code
      {...attributes}
      className={`stackdiorama-inline-code [font-family:var(--stackdiorama-font-mono)] [font-size:.92em] px-[0.375rem] py-[0.125rem] [overflow-wrap:anywhere] ${className} ${attributes?.className ?? ""}`.trim()}
      style={surfaceStyle(
        {
          background: "var(--stackdiorama-surface-2, var(--stackdiorama-surface2))",
          color: "var(--stackdiorama-coral-text, var(--stackdiorama-coral))",
          border: "1px solid var(--stackdiorama-border)",
          borderRadius: "0.375rem",
        },
        props,
        attributes,
        style,
      )}
    >
      {children}
    </code>
  );
}

export interface CodeBlockProps {
  /** Code text. Falls back to string or number children. */
  code?: string;
  language?: string;
  title?: ReactNode;
  showLineNumbers?: boolean;
  /** Show the copy button. Copying only happens through that button. */
  copyable?: boolean;
  copyLabel?: string;
  copiedLabel?: string;
  onCopy?: (code: string) => void;
  /** Called when copying fails, for example when clipboard access is denied. */
  onCopyError?: (code: string) => void;
  wrap?: boolean;
  maxHeight?: number | string;
  color?: string;
  background?: string;
  gradient?: boolean;
  gradientFrom?: string;
  gradientTo?: string;
  radius?: number | string;
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
  attributes?: Attributes;
}

/** Code snippet with an explicit copy button. */
export function CodeBlock(props: CodeBlockProps) {
  const {
    language, title, showLineNumbers = false, copyable = true,
    copyLabel = "Copy", copiedLabel = "Copied", onCopy, onCopyError,
    wrap = false, maxHeight, children, className = "", style, attributes,
  } = props;
  const codeFromChildren =
    typeof children === "string" || typeof children === "number" ? String(children) : undefined;
  const code = props.code ?? codeFromChildren ?? "";
  const { copied, copy } = useCopied(code, onCopy, onCopyError);
  const lines = code ? code.replace(/\r\n?/g, "\n").replace(/\n$/, "").split("\n") : [];
  const languageClass = language
    ? language.replace(/[^a-zA-Z0-9_-]+/g, "-").replace(/^-+|-+$/g, "")
    : "";

  return (
    <figure
      {...attributes}
      className={`stackdiorama-code-block overflow-hidden [font-family:var(--stackdiorama-font)] ${className} ${attributes?.className ?? ""}`.trim()}
      style={surfaceStyle(
        {
          margin: 0,
          background: "light-dark(#f6f8fa, #1f242c)",
          color: "light-dark(#1f2328, #e6edf3)",
          border: "1px solid var(--stackdiorama-border, #343b46)",
          borderRadius: "0.75rem",
          fontSize: "0.84375rem",
        },
        props,
        attributes,
        style,
      )}
    >
      {title || language || copyable ? (
        <figcaption
          className="flex items-center justify-between gap-[0.75rem] px-[0.75rem] py-[0.5rem] [font-size:0.8125rem]"
          style={{ borderBottom: "1px solid color-mix(in srgb, currentColor 12%, transparent)" }}
        >
          <span className="inline-flex items-center gap-[0.5rem] min-w-0">
            {title ? <strong className="overflow-hidden text-ellipsis whitespace-nowrap">{title}</strong> : null}
            {language ? (
              <span className="uppercase [font-size:0.6875rem] [letter-spacing:0.0375rem] opacity-65">{language}</span>
            ) : null}
          </span>
          {copyable ? (
            <CopyButton
              copied={copied}
              copyLabel={copyLabel}
              copiedLabel={copiedLabel}
              radius={props.radius ?? 12}
              disabled={!code}
              onClick={() => void copy(code)}
            />
          ) : null}
        </figcaption>
      ) : null}
      <pre
        className="m-0 overflow-auto [font-family:var(--stackdiorama-font-mono)]"
        style={{
          padding: "1rem 0",
          overflowX: wrap ? "hidden" : "auto",
          overflowY: maxHeight ? "auto" : undefined,
          maxHeight,
          lineHeight: 1.65,
        }}
      >
        <code
          className={languageClass ? `language-${languageClass}` : undefined}
          style={{ display: "block", minWidth: wrap ? undefined : "max-content" }}
        >
          {lines.map((line, index) => (
            <span key={index} className="flex" style={{ padding: "0 1rem 0 0" }}>
              {showLineNumbers ? (
                <span
                  aria-hidden="true"
                  className="flex-none text-right select-none [font-variant-numeric:tabular-nums]"
                  style={{
                    // Grow with the largest line number so digits never overflow.
                    width: `max(2.75rem, calc(${String(lines.length).length}ch + 1.75rem))`,
                    boxSizing: "border-box",
                    paddingRight: "1rem",
                    opacity: 0.55,
                  }}
                >
                  {index + 1}
                </span>
              ) : (
                <span className="flex-none" style={{ width: "1rem" }} />
              )}
              <span
                style={{
                  whiteSpace: wrap ? "pre-wrap" : "pre",
                  overflowWrap: wrap ? "anywhere" : undefined,
                  // A flex item will not shrink below its content without this,
                  // which would defeat wrapping on long unbroken lines.
                  flex: wrap ? "1 1 auto" : undefined,
                  minWidth: wrap ? 0 : undefined,
                }}
              >
                {line === "" ? " " : line}
              </span>
            </span>
          ))}
        </code>
      </pre>
      {props.code !== undefined || codeFromChildren === undefined ? children : null}
    </figure>
  );
}

export type DiffLineType = "added" | "removed" | "context" | "header";

export interface DiffLine {
  type: DiffLineType;
  content: string;
}

export interface DiffViewProps {
  /** Diff lines. Takes precedence over the unified `diff` string. */
  lines?: DiffLine[];
  /** Unified diff text; lines starting with + are added, - are removed. */
  diff?: string;
  title?: ReactNode;
  showLineNumbers?: boolean;
  /** Show a copy button for the diff text. Off by default. */
  copyable?: boolean;
  copyLabel?: string;
  copiedLabel?: string;
  onCopy?: (diff: string) => void;
  /** Called when copying fails, for example when clipboard access is denied. */
  onCopyError?: (diff: string) => void;
  color?: string;
  background?: string;
  gradient?: boolean;
  gradientFrom?: string;
  gradientTo?: string;
  radius?: number | string;
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
  attributes?: Attributes;
}

function parseDiff(diff: string): DiffLine[] {
  if (!diff) return [];
  return diff.replace(/\r\n?/g, "\n").replace(/\n$/, "").split("\n").map((line) => {
    if (line.startsWith("+") && !line.startsWith("+++")) return { type: "added" as const, content: line.slice(1) };
    if (line.startsWith("-") && !line.startsWith("---")) return { type: "removed" as const, content: line.slice(1) };
    if (/^(diff --git |index |--- |\+\+\+ |@@ )/.test(line)) return { type: "header" as const, content: line };
    return { type: "context" as const, content: line.startsWith(" ") ? line.slice(1) : line };
  });
}

const diffStyles: Record<DiffLineType, { sign: string; background?: string; label: string }> = {
  added: { sign: "+", background: "rgba(46, 160, 67, .18)", label: "Added line" },
  removed: { sign: "-", background: "rgba(248, 81, 73, .18)", label: "Removed line" },
  context: { sign: " ", label: "Unchanged line" },
  header: { sign: " ", label: "Diff header" },
};

/** Added and removed lines of a change, with + and - markers. */
export function DiffView(props: DiffViewProps) {
  const {
    title, showLineNumbers = true, copyable = false,
    copyLabel = "Copy", copiedLabel = "Copied", onCopy, onCopyError,
    children, className = "", style, attributes,
  } = props;
  // Normalize so untyped (plain JS) callers cannot render or copy "undefined".
  const lines = (props.lines ?? parseDiff(props.diff ?? "")).map((line) => ({
    type: diffStyles[line.type] ? line.type : ("context" as const),
    content: line.content ?? "",
  }));
  const diffText =
    props.diff ?? lines.map((line) => line.type === "header" ? line.content : `${diffStyles[line.type].sign}${line.content}`).join("\n");
  const { copied, copy } = useCopied(diffText, onCopy, onCopyError);
  let oldNumber = 0;
  let newNumber = 0;
  const numbered = lines.map((line) => {
    if (line.type === "header") return { ...line, oldNumber: null, newNumber: null };
    if (line.type !== "added") oldNumber += 1;
    if (line.type !== "removed") newNumber += 1;
    return {
      ...line,
      oldNumber: line.type === "added" ? null : oldNumber,
      newNumber: line.type === "removed" ? null : newNumber,
    };
  });

  return (
    <figure
      {...attributes}
      className={`stackdiorama-diff-view overflow-hidden [font-family:var(--stackdiorama-font)] ${className} ${attributes?.className ?? ""}`.trim()}
      style={surfaceStyle(
        {
          margin: 0,
          background: "light-dark(#f6f8fa, #1f242c)",
          color: "light-dark(#1f2328, #e6edf3)",
          border: "1px solid var(--stackdiorama-border, #343b46)",
          borderRadius: "0.75rem",
          fontSize: "0.84375rem",
        },
        props,
        attributes,
        style,
      )}
    >
      {title || copyable ? (
        <figcaption
          className="flex items-center justify-between gap-[0.75rem] px-[0.75rem] py-[0.5rem] [font-size:0.8125rem] font-semibold"
          style={{ borderBottom: "1px solid color-mix(in srgb, currentColor 12%, transparent)" }}
        >
          <span className="min-w-0 overflow-hidden text-ellipsis whitespace-nowrap">{title}</span>
          {copyable ? (
            <CopyButton
              copied={copied}
              copyLabel={copyLabel}
              copiedLabel={copiedLabel}
              radius={props.radius ?? 12}
              disabled={!diffText}
              onClick={() => void copy(diffText)}
            />
          ) : null}
        </figcaption>
      ) : null}
      <pre
        className="m-0 overflow-x-auto [font-family:var(--stackdiorama-font-mono)]"
        style={{ padding: "0.75rem 0", lineHeight: 1.65 }}
      >
        <code style={{ display: "block", minWidth: "max-content" }}>
          {numbered.map((line, index) => {
            const kind = diffStyles[line.type];
            return (
              <span
                key={index}
                className={`stackdiorama-diff-view__line stackdiorama-diff-view__line--${line.type} flex`}
                style={{ padding: "0 1rem 0 0", background: safeBackground(kind.background) }}
              >
                {showLineNumbers ? (
                  <span
                    aria-hidden="true"
                    className="flex-none text-right select-none [font-variant-numeric:tabular-nums]"
                    style={{
                      width: `max(4.5rem, calc(${String(lines.length).length * 2 + 1}ch + 1.5rem))`,
                      boxSizing: "border-box",
                      paddingRight: "0.75rem",
                      opacity: 0.55,
                    }}
                  >
                    {line.oldNumber ?? ""} {line.newNumber ?? ""}
                  </span>
                ) : null}
                <span aria-hidden="true" className="flex-none text-center select-none" style={{ width: "1.375rem" }}>
                  {kind.sign}
                </span>
                <span className="sr-only">{kind.label}: </span>
                <span style={{ whiteSpace: "pre" }}>{line.content === "" ? " " : line.content}</span>
              </span>
            );
          })}
        </code>
      </pre>
      {children}
    </figure>
  );
}

export interface CopySnippetProps {
  /** Command or short text shown for copying. */
  command: string;
  /** Prompt shown before the command, for example "$". Pass "" to hide it. */
  prompt?: string;
  copyLabel?: string;
  copiedLabel?: string;
  onCopy?: (command: string) => void;
  /** Called when copying fails, for example when clipboard access is denied. */
  onCopyError?: (command: string) => void;
  color?: string;
  background?: string;
  gradient?: boolean;
  gradientFrom?: string;
  gradientTo?: string;
  radius?: number | string;
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
  attributes?: Attributes;
}

/**
 * One command with a copy button. Copying happens only through the
 * explicit button, never by clicking the command itself.
 */
export function CopySnippet(props: CopySnippetProps) {
  const {
    prompt = "$", copyLabel = "Copy", copiedLabel = "Copied", onCopy, onCopyError,
    children, className = "", style, attributes,
  } = props;
  const command = props.command ?? "";
  const { copied, copy } = useCopied(command, onCopy, onCopyError);

  return (
    <div
      {...attributes}
      className={`stackdiorama-copy-snippet flex items-center gap-[0.75rem] [font-family:var(--stackdiorama-font)] ${className} ${attributes?.className ?? ""}`.trim()}
      style={surfaceStyle(
        {
          background: "light-dark(#f6f8fa, #1f242c)",
          color: "light-dark(#1f2328, #e6edf3)",
          border: "1px solid var(--stackdiorama-border, #343b46)",
          borderRadius: "0.625rem",
          fontSize: "0.84375rem",
          padding: "0.5rem 0.5rem 0.5rem 0.875rem",
        },
        props,
        attributes,
        style,
      )}
    >
      <code
        className="flex-1 min-w-0 overflow-x-auto whitespace-nowrap [font-family:var(--stackdiorama-font-mono)]"
        style={{ scrollbarWidth: "none" }}
      >
        {prompt ? <span aria-hidden="true" style={{ opacity: 0.55, marginRight: "0.5rem" }}>{prompt}</span> : null}
        {command}
      </code>
      <CopyButton
        copied={copied}
        copyLabel={copyLabel}
        copiedLabel={copiedLabel}
        radius={props.radius ?? 10}
        disabled={!command}
        onClick={() => void copy(command)}
      />
      {children}
    </div>
  );
}

export default CodeBlock;
