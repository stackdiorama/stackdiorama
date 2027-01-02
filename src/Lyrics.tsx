import { useEffect, useRef } from "react";
import type { CSSProperties, HTMLAttributes, ReactNode } from "react";
import { customStyle, optionalColor, safeBackground, safeGradient } from "./customize";

export interface LyricLine {
  time?: number | null;
  end?: number | null;
  text: string;
  romaji?: string;
  section?: string;
}

export type LyricsVariant = "default" | "compact";
export type LyricsSize = "sm" | "md" | "lg";

export interface LyricsProps {
  lines: Array<LyricLine | string>;
  activeIndex?: number;
  currentTime?: number;
  /** default = roomy lines; compact = tighter line padding. */
  variant?: LyricsVariant;
  /** Line text size: a named size or pixels. */
  size?: LyricsSize | number;
  onSeekLine?: (line: LyricLine, index: number) => void;
  /** Aliases for `onSeekLine`; every supplied handler fires on a line click. */
  onSeek?: (line: LyricLine, index: number) => void;
  onLineClick?: (line: LyricLine, index: number) => void;
  /** Fired when the active line changes (not on first render). */
  onActiveChange?: (line: LyricLine | undefined, index: number) => void;
  /** Scroll the active line into view. Pauses for 4s while the user scrolls. */
  autoScroll?: boolean;
  /** Highlight the current word inside the active line. */
  karaoke?: boolean;
  showRomaji?: boolean;
  showTimes?: boolean;
  color?: string;
  activeColor?: string;
  align?: "left" | "center";
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
  attributes?: HTMLAttributes<HTMLElement> & Record<`data-${string}`, string | number | boolean | undefined>;
  background?: string;
  gradient?: boolean;
  gradientFrom?: string;
  gradientTo?: string;
  radius?: number | string;
}

function finiteTime(value: number | null | undefined): number | null {
  return value !== undefined && value !== null && Number.isFinite(value) ? value : null;
}

function formatTime(seconds: number): string {
  const total = Math.max(0, Math.floor(Number.isFinite(seconds) ? seconds : 0));
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, "0")}`;
}

function chunks(text: string): string[] {
  const parts = text.split(/(\u3000|\u3001|\u3002|\uFF01|\uFF1F)/);
  const out: string[] = [];
  let cur = "";
  parts.forEach((part) => {
    if (!part) return;
    cur += part;
    if (/^[\u3000\u3001\u3002\uFF01\uFF1F]$/.test(part)) {
      out.push(cur);
      cur = "";
    }
  });
  if (cur) out.push(cur);
  const final: string[] = [];
  out.forEach((chunk) => {
    const chars = Array.from(chunk);
    if (chars.length <= 7) final.push(chunk);
    else for (let i = 0; i < chars.length; i += 4) final.push(chars.slice(i, i + 4).join(""));
  });
  return final;
}

function WordSpans({ text, romaji, frac, color, activeColor }: {
  text: string; romaji?: boolean; frac: number | null; color?: string; activeColor?: string;
}) {
  const tokens = romaji ? text.split(/(\s+)/) : chunks(text);
  const total = tokens.reduce((sum, t) => sum + (t.trim() ? t.length : 0), 0);
  let acc = 0;
  return (
    <>
      {tokens.map((token, index) => {
        if (!token.trim()) return <span key={index}>{token}</span>;
        const start = total ? acc / total : 0;
        acc += token.length;
        const end = total ? acc / total : 1;
        const state = frac === null ? "" : frac >= end ? " sung" : frac >= start ? " now" : "";
        return (
          <span
            key={index}
            className={`stackdiorama-lyrics__word transition-colors duration-150${state}`}
            data-ws={start.toFixed(3)}
            data-we={end.toFixed(3)}
            style={state === " sung"
              ? { color: optionalColor(activeColor ?? color ?? "var(--stackdiorama-player-ink)") }
              : state === " now"
                ? { color: optionalColor(activeColor ?? "var(--stackdiorama-player-on)"), fontWeight: 800 }
                : frac !== null
                  ? { color: optionalColor(color ?? "var(--stackdiorama-player-muted)") }
                  : color
                    ? { color: optionalColor(color) }
                    : undefined}
          >
            {token}
          </span>
        );
      })}
    </>
  );
}

export function Lyrics({
  lines, activeIndex, currentTime, variant = "default", size,
  onSeekLine, onSeek, onLineClick, onActiveChange, autoScroll = true,
  karaoke = true, showRomaji = true, showTimes = true,
  color, activeColor, align = "left", className = "", style, children, attributes,
  background, gradient, gradientFrom, gradientTo, radius,
}: LyricsProps) {
  const lineFontSize = typeof size === "number"
    ? (Number.isFinite(size) && size > 0 ? size : undefined)
    : size === "sm" ? 14 : size === "lg" ? 19 : size === "md" ? 16 : undefined;
  const seekLine = onSeekLine || onSeek || onLineClick
    ? (line: LyricLine, index: number) => {
        onSeekLine?.(line, index);
        onSeek?.(line, index);
        onLineClick?.(line, index);
      }
    : undefined;
  /* Original lyric text is rendered exactly as supplied: lines are never
     rewritten, trimmed, or replaced with placeholder lyrics. */
  const normalized: LyricLine[] = (Array.isArray(lines) ? lines : [])
    .map((line) => (typeof line === "string" ? { text: line } : line));
  let active = activeIndex !== undefined && Number.isFinite(activeIndex)
    && activeIndex >= 0 && activeIndex < normalized.length ? Math.floor(activeIndex) : -1;
  const now = finiteTime(currentTime);
  if (activeIndex === undefined && now !== null) {
    let bestTime = -Infinity;
    normalized.forEach((line, index) => {
      const time = finiteTime(line.time);
      if (time !== null && time <= now && time >= bestTime) {
        bestTime = time;
        active = index;
      }
    });
  }
  const rootRef = useRef<HTMLDivElement>(null);
  const holdUntilRef = useRef(0);
  const progUntilRef = useRef(0);
  const prevActiveRef = useRef(active);
  const activeLine = active >= 0 ? normalized[active] : undefined;

  useEffect(() => {
    if (prevActiveRef.current === active) return;
    prevActiveRef.current = active;
    onActiveChange?.(activeLine, active);
  }, [active, activeLine, onActiveChange]);

  useEffect(() => {
    if (!autoScroll || active < 0 || Date.now() <= holdUntilRef.current) return;
    const root = rootRef.current;
    const el = root?.querySelector<HTMLElement>("[aria-current]");
    if (!root || !el) return;
    progUntilRef.current = Date.now() + 900;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    root.scrollTo({
      top: el.offsetTop - root.clientHeight / 2 + el.offsetHeight / 2,
      behavior: reduce ? "auto" : "smooth",
    });
  }, [active, autoScroll]);

  const hold = () => { holdUntilRef.current = Date.now() + 4000; };

  return (
    <div
      ref={rootRef}
      aria-label="Lyrics"
      {...attributes}
      onWheel={(event) => { attributes?.onWheel?.(event); hold(); }}
      onTouchStart={(event) => { attributes?.onTouchStart?.(event); hold(); }}
      onScroll={(event) => {
        attributes?.onScroll?.(event);
        if (Date.now() > progUntilRef.current && autoScroll) hold();
      }}
      data-variant={variant}
      className={safeGradient(`stackdiorama-lyrics stackdiorama-lyrics--${variant} relative min-h-0 flex-1 overflow-y-auto overscroll-contain px-[0.625rem] pt-[0.625rem] pb-[1.125rem] [font-family:var(--stackdiorama-font)] [scrollbar-width:thin] [mask-image:linear-gradient(180deg,transparent,#000_1.625rem,#000_calc(100%-1.625rem),transparent)] [-webkit-mask-image:linear-gradient(180deg,transparent,#000_1.625rem,#000_calc(100%-1.625rem),transparent)] ${className} ${attributes?.className ?? ""}`).trim()}
      style={customStyle(
        { color: optionalColor(color ?? "var(--stackdiorama-player-ink)"), ...style, ...attributes?.style },
        { background: safeBackground(background), gradient, gradientFrom, gradientTo,
          radius: typeof radius === "number" ? (Number.isFinite(radius) ? `${radius / 16}rem` : undefined) : radius },
        style,
      )}
    >
      {normalized.map((line, index) => {
        const isActive = index === active;
        const lineTime = finiteTime(line.time);
        const unsung = lineTime === null;
        const nextTime = normalized.slice(index + 1)
          .map((l) => finiteTime(l.time))
          .find((time) => time !== null && (lineTime === null || time > lineTime));
        const rawEnd = finiteTime(line.end) ?? nextTime ?? (lineTime !== null ? lineTime + 4 : null);
        const end = rawEnd !== null && lineTime !== null && rawEnd > lineTime ? rawEnd : null;
        const frac = karaoke && isActive && now !== null && lineTime !== null && end !== null
          ? Math.max(0, Math.min(1, (now - lineTime) / Math.max(0.1, end - lineTime)))
          : null;
        const lineStyle: CSSProperties | undefined = color || (isActive && activeColor)
          ? { color: optionalColor(isActive ? activeColor ?? color : color) }
          : undefined;
        const lineClass = [
          `stackdiorama-lyrics__line grid w-full items-start gap-[0.625rem] rounded-[0.625rem] border-0 bg-transparent px-[0.625rem] ${variant === "compact" ? "py-[0.25rem]" : "py-[0.5625rem]"}`,
          showTimes ? "[grid-template-columns:2.625rem_minmax(0,1fr)]" : "[grid-template-columns:minmax(0,1fr)]",
          align === "center" ? "text-center" : "text-left",
          "[color:var(--stackdiorama-player-muted)] transition-[background,color,opacity] duration-250",
          "hover:[background:var(--stackdiorama-player-hover)] hover:[color:var(--stackdiorama-player-ink)]",
          isActive
            ? "is-active opacity-100 [background:color-mix(in_srgb,var(--stackdiorama-coral)_11%,var(--stackdiorama-player-bg))] [color:var(--stackdiorama-player-ink)]"
            : unsung
              ? "is-unsung opacity-[0.42]"
              : index < active && active >= 0
                ? "is-past opacity-[0.58]"
                : "",
          seekLine ? "cursor-pointer" : "",
        ].join(" ");
        const content = (
          <>
            {showTimes && (
              <span
                className="pt-[0.3125rem] font-mono text-[0.6875rem] [color:var(--stackdiorama-player-faint)]"
                style={isActive ? { color: optionalColor(activeColor ?? "var(--stackdiorama-player-on)"), fontWeight: 700 } : undefined}
              >
                {lineTime === null ? "\u2014" : formatTime(lineTime)}
              </span>
            )}
            <span className="min-w-0">
              <span
                className={`block text-[1rem] leading-[1.5] font-semibold tracking-[0.01em] ${isActive ? "text-[1.09375rem] font-extrabold" : ""}`}
                style={{
                  lineHeight: `${(((lineFontSize ?? 16) + (isActive ? 1.5 : 0)) * 1.5) / 16}rem`,
                  ...(lineFontSize !== undefined
                    ? { fontSize: `${(isActive ? lineFontSize + 1.5 : lineFontSize) / 16}rem` }
                    : {}),
                  ...(isActive && activeColor && frac === null ? { color: optionalColor(activeColor) } : {}),
                }}
              >
                <WordSpans text={line.text} frac={frac} color={color} activeColor={activeColor} />
              </span>
              {showRomaji && line.romaji && (
                <span
                  className="mt-[0.0625rem] block text-[0.78125rem] leading-[1.5] [color:var(--stackdiorama-player-muted)]"
                  style={color ? { color: optionalColor(color) } : undefined}
                >
                  <WordSpans text={line.romaji} romaji frac={frac} color={color} activeColor={activeColor} />
                </span>
              )}
            </span>
          </>
        );
        return (
          <div key={index}>
            {line.section && (
              <div className={`px-[0.625rem] pt-[1rem] pb-[0.25rem] text-[0.65625rem] font-extrabold tracking-[0.09em] uppercase [color:var(--stackdiorama-player-faint)] ${align === "center" ? "text-center" : showTimes ? "pl-[3.875rem]" : ""}`}>
                {line.section}
              </div>
            )}
            {seekLine ? (
              <button
                type="button"
                className={lineClass}
                style={lineStyle}
                aria-current={isActive || undefined}
                aria-label={lineTime === null ? line.text : `Seek to ${formatTime(lineTime)} \u2014 ${line.text}`}
                onClick={() => seekLine(line, index)}
              >
                {content}
              </button>
            ) : (
              <p className={`${lineClass} m-0`} style={lineStyle} aria-current={isActive || undefined}>
                {content}
              </p>
            )}
          </div>
        );
      })}
      {children}
    </div>
  );
}

export default Lyrics;
