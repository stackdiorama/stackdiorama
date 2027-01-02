import { useEffect, useRef, useState } from "react";
import type {
  CSSProperties,
  HTMLAttributes,
  KeyboardEvent,
  MouseEvent,
  MouseEventHandler,
  ReactNode,
} from "react";
import { customStyle, optionalColor, safeBackground, safePaint, safeStyleValue } from "./customize";

/**
 * Foundations define the typography, color, spacing, radius, elevation,
 * motion, breakpoints, and design tokens used by every Stackdiorama
 * component. Each section renders its approved values and stays
 * customizable through the shared color, background, gradient, and radius
 * props. Copying only ever happens from an explicit Copy button.
 */

export type FoundationAttributes = HTMLAttributes<HTMLElement> &
  Record<`data-${string}`, string | number | boolean | undefined>;

/** Fired when an item inside a foundation section is selected. */
export type FoundationItemHandler<T> = (
  item: T,
  index: number,
  event: MouseEvent<HTMLElement> | KeyboardEvent<HTMLElement>,
) => void;

/**
 * Makes an item selectable only when a handler is supplied. Clicks on
 * nested controls (for example the explicit Copy button) never select
 * the item, so copying still happens from the Copy button only.
 */
function itemClickProps<T>(
  item: T,
  index: number,
  onSelect?: FoundationItemHandler<T>,
  onItemClick?: FoundationItemHandler<T>,
) {
  if (!onSelect && !onItemClick) return {};
  return {
    role: "button" as const,
    tabIndex: 0,
    onClick: (event: MouseEvent<HTMLElement>) => {
      const target = event.target as HTMLElement;
      if (target !== event.currentTarget && target.closest("button, a, input, select, textarea")) return;
      onSelect?.(item, index, event);
      onItemClick?.(item, index, event);
    },
    onKeyDown: (event: KeyboardEvent<HTMLElement>) => {
      if (event.target !== event.currentTarget) return;
      if (event.key !== "Enter" && event.key !== " ") return;
      event.preventDefault();
      onSelect?.(item, index, event);
      onItemClick?.(item, index, event);
    },
  };
}

function selectableClass<T>(
  onSelect?: FoundationItemHandler<T>,
  onItemClick?: FoundationItemHandler<T>,
) {
  return onSelect || onItemClick ? " cursor-pointer" : "";
}

interface SectionShellInput {
  name: string;
  title: string;
  description: string;
  showTitle: boolean;
  color?: string;
  background?: string;
  gradient?: boolean;
  gradientFrom?: string;
  gradientTo?: string;
  radius?: number | string;
  className: string;
  style?: CSSProperties;
  attributes?: FoundationAttributes;
  onClick?: MouseEventHandler<HTMLElement>;
  actions?: ReactNode;
  children: ReactNode;
}

function SectionShell({
  name,
  title,
  description,
  showTitle,
  color,
  background,
  gradient,
  gradientFrom,
  gradientTo,
  radius,
  className,
  style,
  attributes,
  onClick,
  actions,
  children,
}: SectionShellInput) {
  return (
    <section
      {...attributes}
      onClick={(event) => {
        attributes?.onClick?.(event);
        onClick?.(event);
      }}
      aria-label={attributes?.["aria-label"] ?? title}
        className={`stackdiorama-${name} block box-border min-w-0 max-w-full p-[1.25rem] [background:var(--stackdiorama-surface)] [border:0.0625rem_solid_var(--stackdiorama-border)] [color:var(--stackdiorama-text)] [font-family:var(--stackdiorama-font)] ${attributes?.className ?? ""} ${className}`.trim()}
      style={customStyle(
        { borderRadius: "0.875rem", ...attributes?.style },
        { color: optionalColor(color), background: safeBackground(background), gradient, gradientFrom, gradientTo, radius },
        style,
      )}
    >
      {showTitle ? (
        <header className="mb-[1rem] flex flex-wrap items-start justify-between gap-[0.75rem]">
          <div className="min-w-0">
            <h3 className="m-0 text-[1.0625rem] font-bold leading-[1.3]">{title}</h3>
            <p className="m-0 mt-[0.25rem] max-w-[40rem] text-[0.8125rem] leading-[1.55] [color:var(--stackdiorama-muted)]">
              {description}
            </p>
          </div>
          {actions ? (
            <div className="flex flex-none flex-wrap gap-[0.5rem]">{actions}</div>
          ) : null}
        </header>
      ) : actions ? (
        <div className="mb-[1rem] flex flex-wrap justify-end gap-[0.5rem]">{actions}</div>
      ) : null}
      {children}
    </section>
  );
}

function CopyButton({
  text,
  label = "Copy",
  onCopy,
  onCopyError,
}: {
  text: string;
  label?: string;
  onCopy?: (text: string) => void;
  onCopyError?: (text: string, error: unknown) => void;
}) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );
  async function copy() {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const area = document.createElement("textarea");
        area.value = text;
        area.style.position = "fixed";
        area.style.opacity = "0";
        document.body.appendChild(area);
        area.select();
        const ok = document.execCommand("copy");
        area.remove();
        if (!ok) throw new Error("Copy failed");
      }
      setState("copied");
      onCopy?.(text);
    } catch (error) {
      setState("failed");
      onCopyError?.(text, error);
    }
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setState("idle"), 1600);
  }
  return (
    <button
      type="button"
      onClick={copy}
      aria-live="polite"
      className="stackdiorama-foundations-copy inline-grid cursor-pointer rounded-[0.5625rem] px-[0.75rem] py-[0.4375rem] text-center text-[0.75rem] font-semibold [background:var(--stackdiorama-surface-2)] [border:0.0625rem_solid_var(--stackdiorama-border)] [color:var(--stackdiorama-text)] [font-family:var(--stackdiorama-font)]"
    >
      <span aria-hidden="true" className="invisible [grid-area:1/1]">{label}</span>
      <span className="[grid-area:1/1]">
        {state === "copied" ? "Copied" : state === "failed" ? "Copy failed" : label}
      </span>
    </button>
  );
}

function Mono({ children }: { children: ReactNode }) {
  return (
    <code className="text-[0.75rem] [font-family:var(--stackdiorama-font-mono)]">
      {children}
    </code>
  );
}

const fontStackText = [
  '--stackdiorama-font: "Stackdio Sans", "Plus Jakarta Sans", "Noto Sans JP",',
  '  "Hiragino Kaku Gothic ProN", "Yu Gothic", "Segoe UI", system-ui,',
  "  -apple-system, sans-serif;",
  '--stackdiorama-font-display: "Stackdio Sans", "Plus Jakarta Sans",',
  '  "Noto Sans JP", system-ui, sans-serif;',
  '--stackdiorama-font-serif: Georgia, "Times New Roman", serif;',
  '--stackdiorama-font-mono: "Stackdio Mono", "JetBrains Mono", ui-monospace,',
  '  "SFMono-Regular", Menlo, Consolas, monospace;',
].join("\n");

export interface TypographyFamily {
  name: string;
  role: string;
  detail: string;
  sample: string;
  weights: number[];
  fontFamily: string;
}

export const typographyFamilies: TypographyFamily[] = [
  {
    name: "Stackdio Sans",
    role: "Roman / Latin, primary",
    detail:
      "Plus Jakarta Sans is the Latin font in the Stackdio Sans stack. It supports ASCII and Latin Extended text at weights 400, 500, 600, 700, and 800.",
    sample: "AaBbGgQqRr 0123456789",
    weights: [400, 500, 600, 700, 800],
    fontFamily: "var(--stackdiorama-font)",
  },
  {
    name: "Noto Sans JP",
    role: "Japanese subset",
    detail:
      "Noto Sans JP is the Japanese font in the Stackdio Sans stack. It supports kana and kanji at weights 400, 500, 700, and 800.",
    sample:
      "\u3042\u3044\u3046\u3048\u304a \u30a2\u30a4\u30a6\u30a8\u30aa \u97f3\u697d",
    weights: [400, 500, 700, 800],
    fontFamily: '"Noto Sans JP", var(--stackdiorama-font)',
  },
  {
    name: "Stackdio Mono",
    role: "Code and metadata",
    detail:
      "JetBrains Mono is the font in the Stackdio Mono stack. It is used for code, tokens, durations, and file names at weights 400 and 600.",
    sample: "03:46, OGG, 72kbps, <Button />",
    weights: [400, 600],
    fontFamily: "var(--stackdiorama-font-mono)",
  },
];

export interface TypographyProps {
  title?: string;
  description?: string;
  showTitle?: boolean;
  /** Custom font families. Defaults to typographyFamilies. */
  families?: TypographyFamily[];
  /** Alias for families. */
  items?: TypographyFamily[];
  /** Font stack text shown and copied by the explicit Copy button. */
  fontStack?: string;
  headline?: ReactNode;
  copyLabel?: string;
  /** Called after the explicit Copy button copies the font stack. */
  onCopy?: (text: string) => void;
  onCopyError?: (text: string, error: unknown) => void;
  /** Makes family cards selectable. Never copies. */
  onSelect?: FoundationItemHandler<TypographyFamily>;
  onItemClick?: FoundationItemHandler<TypographyFamily>;
  onClick?: MouseEventHandler<HTMLElement>;
  color?: string;
  background?: string;
  gradient?: boolean;
  gradientFrom?: string;
  gradientTo?: string;
  radius?: number | string;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
  attributes?: FoundationAttributes;
}

export function Typography({
  title = "Typography",
  description = "Stackdio Sans is the interface font family. Latin text uses Plus Jakarta Sans, Japanese text uses Noto Sans JP, and code uses Stackdio Mono.",
  showTitle = true,
  families: familiesProp,
  items,
  fontStack = fontStackText,
  headline = "Indie music, your stack.",
  copyLabel = "Copy font stack",
  onCopy,
  onCopyError,
  onSelect,
  onItemClick,
  onClick,
  color,
  background,
  gradient,
  gradientFrom,
  gradientTo,
  radius,
  className = "",
  style,
  children,
  attributes,
}: TypographyProps) {
  const families = familiesProp ?? items ?? typographyFamilies;
  return (
    <SectionShell
      name="typography"
      title={title}
      description={description}
      showTitle={showTitle}
      color={color}
      background={background}
      gradient={gradient}
      gradientFrom={gradientFrom}
      gradientTo={gradientTo}
      radius={radius}
      className={className}
      style={style}
      attributes={attributes}
      onClick={onClick}
      actions={
        <CopyButton text={fontStack} label={copyLabel} onCopy={onCopy} onCopyError={onCopyError} />
      }
    >
      <div className="grid gap-[0.75rem] [grid-template-columns:repeat(auto-fit,minmax(min(13.75rem,100%),1fr))]">
        {families.map((family, index) => (
          <article
            key={`${family.name}-${index}`}
            {...itemClickProps(family, index, onSelect, onItemClick)}
            className={`rounded-[0.75rem] p-[1rem] [border:0.0625rem_solid_var(--stackdiorama-border)]${selectableClass(onSelect, onItemClick)}`}
          >
            <p className="m-0 text-[0.6875rem] font-semibold uppercase tracking-[0.08em] [color:var(--stackdiorama-muted)]">
              {family.role}
            </p>
            <h4 className="m-0 mt-[0.25rem] text-[1rem] font-bold">{family.name}</h4>
            <p className="m-0 mt-[0.375rem] text-[0.8125rem] leading-[1.55] [color:var(--stackdiorama-muted)]">
              {family.detail}
            </p>
            <p
              className="m-0 mt-[0.75rem] text-[1.25rem] leading-[1.35]"
              style={{ fontFamily: family.fontFamily }}
            >
              {family.sample}
            </p>
            <ul className="m-0 mt-[0.75rem] flex list-none flex-wrap gap-[0.375rem] p-0">
              {family.weights.map((weight) => (
                <li
                  key={weight}
                  className="rounded-[0.375rem] px-[0.5rem] py-[0.1875rem] text-[0.75rem] [background:var(--stackdiorama-surface-2)]"
                  style={{ fontFamily: family.fontFamily, fontWeight: weight }}
                >
                  {weight}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
      <div className="mt-[1rem] grid gap-[0.75rem]">
        <p className="m-0 text-[2.75rem] font-extrabold leading-[1.1] [font-family:var(--stackdiorama-font-display)]">
          {headline}
        </p>
        <p className="m-0 text-[0.90625rem] leading-[1.6]">
          Body copy, descriptions, and helper text. 1.6 line height. Latin and
          Japanese glyphs share one baseline in the same sentence: Kawaranai
          Rizumu (
          {"\u5909\u308f\u3089\u306a\u3044\u30ea\u30ba\u30e0"}) by ORU.
        </p>
        <p className="m-0 text-[0.75rem] [color:var(--stackdiorama-muted)] [font-family:var(--stackdiorama-font-mono)]">
          3:46, OGG Opus, 72 kbps, kawaranai-rizumu.ogg
        </p>
        <p className="m-0 text-[0.8125rem] leading-[1.55] [color:var(--stackdiorama-muted)]">
          Stackdio Sans ExtraBold is used for display headings. The serif stack
          is reserved for editorial quotations and is defined by{" "}
          <Mono>--stackdiorama-font-serif</Mono>. Font loading uses{" "}
          <Mono>font-display: swap</Mono>, so fallback text shows while the font
          loads and the fallback stack then resolves to the next available
          Latin, Japanese, or system font.
        </p>
      </div>
        <pre className="m-0 mt-[1rem] max-w-full overflow-x-auto rounded-[0.75rem] p-[1rem] text-[0.75rem] leading-[1.6] [background:var(--stackdiorama-surface-2)] [font-family:var(--stackdiorama-font-mono)]">
        {fontStack}
      </pre>
      {children}
    </SectionShell>
  );
}

export interface FoundationColor {
  name: string;
  hex: string;
  cssVariable: string;
  utility: string;
  token: string;
}

export const foundationColors: FoundationColor[] = [
  {
    name: "Coral",
    hex: "#FF5A5F",
    cssVariable: "--stackdiorama-coral",
    utility: "bg-stackdiorama-coral",
    token: "stackdioColors.coral",
  },
  {
    name: "Orange",
    hex: "#FF8A47",
    cssVariable: "--stackdiorama-orange",
    utility: "bg-stackdiorama-orange",
    token: "stackdioColors.orange",
  },
  {
    name: "Gold",
    hex: "#FFC145",
    cssVariable: "--stackdiorama-gold",
    utility: "bg-stackdiorama-gold",
    token: "stackdioColors.gold",
  },
  {
    name: "Teal",
    hex: "#147A6B",
    cssVariable: "--stackdiorama-teal",
    utility: "bg-stackdiorama-teal",
    token: "stackdioColors.teal",
  },
  {
    name: "Slate",
    hex: "#282D35",
    cssVariable: "--stackdiorama-slate",
    utility: "bg-stackdiorama-slate",
    token: "stackdioColors.slate",
  },
];

export interface ColorPaletteProps {
  title?: string;
  description?: string;
  showTitle?: boolean;
  colors?: FoundationColor[];
  /** Alias for colors. */
  items?: FoundationColor[];
  /** Name of the selected color, highlighted with a ring. */
  selectedName?: string;
  showGradient?: boolean;
  /** CSS background for the gradient bar. */
  gradientBar?: string;
  footer?: ReactNode;
  copyLabel?: string;
  /** Called after an explicit Copy button copies a token. */
  onCopy?: (text: string) => void;
  onCopyError?: (text: string, error: unknown) => void;
  /** Makes color cards selectable. Selecting never copies. */
  onSelect?: FoundationItemHandler<FoundationColor>;
  onItemClick?: FoundationItemHandler<FoundationColor>;
  onClick?: MouseEventHandler<HTMLElement>;
  color?: string;
  background?: string;
  gradient?: boolean;
  gradientFrom?: string;
  gradientTo?: string;
  radius?: number | string;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
  attributes?: FoundationAttributes;
}

export function ColorPalette({
  title = "ColorPalette",
  description = "The brand palette contains coral, orange, gold, teal, and slate. Each color is available as a CSS custom property, a Tailwind CSS utility, and a React theme token.",
  showTitle = true,
  colors: colorsProp,
  items,
  selectedName,
  showGradient = true,
  gradientBar = "linear-gradient(120deg, var(--stackdiorama-coral), var(--stackdiorama-orange) 55%, var(--stackdiorama-gold))",
  footer,
  copyLabel = "Copy tokens",
  onCopy,
  onCopyError,
  onSelect,
  onItemClick,
  onClick,
  color,
  background,
  gradient,
  gradientFrom,
  gradientTo,
  radius,
  className = "",
  style,
  children,
  attributes,
}: ColorPaletteProps) {
  const colors = colorsProp ?? items ?? foundationColors;
  const [internalSelected, setInternalSelected] = useState<string | undefined>(undefined);
  const activeName = selectedName ?? internalSelected;
  const allTokens = colors
    .map((entry) => `${entry.cssVariable}: ${entry.hex};`)
    .join("\n");
  return (
    <SectionShell
      name="color-palette"
      title={title}
      description={description}
      showTitle={showTitle}
      color={color}
      background={background}
      gradient={gradient}
      gradientFrom={gradientFrom}
      gradientTo={gradientTo}
      radius={radius}
      className={className}
      style={style}
      attributes={attributes}
      onClick={onClick}
      actions={<CopyButton text={allTokens} label={copyLabel} onCopy={onCopy} onCopyError={onCopyError} />}
    >
        <div className="grid gap-[0.75rem] [grid-template-columns:repeat(auto-fit,minmax(min(9.375rem,100%),1fr))]">
          {colors.map((entry, index) => (
            <article
              key={`${entry.name}-${index}`}
              {...itemClickProps(entry, index, (item, itemIndex, event) => { setInternalSelected(item.name); onSelect?.(item, itemIndex, event); }, onItemClick)}
              aria-pressed={activeName === entry.name}
              className={`overflow-hidden rounded-[1rem] [border:0.0625rem_solid_var(--stackdiorama-border)] [background:var(--stackdiorama-surface)]${selectableClass(onSelect, onItemClick)}${activeName === entry.name ? " [outline:0.125rem_solid_var(--stackdiorama-coral)] [outline-offset:0.125rem]" : ""}`}
            >
              <div
                className="flex h-[4.625rem] items-end p-[0.625rem] text-[0.8125rem] font-semibold text-white [font-family:var(--stackdiorama-font-mono)]"
                style={{ background: safeBackground(`var(${entry.cssVariable}, ${entry.hex})`) }}
              >
                {entry.hex}
              </div>
              <div className="grid gap-[0.25rem] p-[0.875rem]">
                <div className="flex items-center justify-between gap-[0.5rem]">
                  <h4 className="m-0 text-[0.9375rem] font-bold">{entry.name}</h4>
                <Mono>{entry.hex}</Mono>
              </div>
              <Mono>{entry.cssVariable}</Mono>
              <Mono>{entry.utility}</Mono>
              <Mono>{entry.token}</Mono>
              <div className="mt-[0.5rem]">
                <CopyButton
                  text={`${entry.cssVariable}: ${entry.hex};`}
                  label={`Copy ${entry.name}`}
                  onCopy={onCopy}
                  onCopyError={onCopyError}
                />
              </div>
            </div>
          </article>
        ))}
      </div>
      <p className="m-0 mt-[1rem] text-[0.8125rem] leading-[1.55] [color:var(--stackdiorama-muted)]">
        {footer ?? "Gradient: coral to orange to gold. Text: slate #282D35. Background: #F5F6F8."}
      </p>
      {showGradient ? (
        <div
          className="mt-[0.625rem] h-[0.875rem] rounded-[0.5625rem]"
          style={{ background: safeBackground(gradientBar) }}
          aria-hidden="true"
        />
      ) : null}
      {children}
    </SectionShell>
  );
}

export interface SpacingStep {
  step: number;
  /** Spacing value in rem (step x 0.25rem). */
  rem: number;
  /** Deprecated pixel equivalent, kept for existing callers. */
  pixels?: number;
  label?: string;
}

export const spacingScale: SpacingStep[] = [
  { step: 1, rem: 0.25 },
  { step: 2, rem: 0.5 },
  { step: 3, rem: 0.75 },
  { step: 4, rem: 1 },
  { step: 6, rem: 1.5 },
  { step: 8, rem: 2 },
  { step: 12, rem: 3 },
  { step: 16, rem: 4 },
];

export interface SpacingScaleProps {
  title?: string;
  description?: string;
  showTitle?: boolean;
  steps?: SpacingStep[];
  /** Alias for steps. */
  items?: SpacingStep[];
  barColor?: string;
  footer?: ReactNode;
  onSelect?: FoundationItemHandler<SpacingStep>;
  onItemClick?: FoundationItemHandler<SpacingStep>;
  onClick?: MouseEventHandler<HTMLElement>;
  color?: string;
  background?: string;
  gradient?: boolean;
  gradientFrom?: string;
  gradientTo?: string;
  radius?: number | string;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
  attributes?: FoundationAttributes;
}

export function SpacingScale({
  title = "SpacingScale",
  description = "Spacing uses a 0.25rem base unit. Padding, margin, and gap utilities are multiples of this value.",
  showTitle = true,
  steps: stepsProp,
  items,
  barColor = "var(--stackdiorama-coral)",
  footer,
  onSelect,
  onItemClick,
  onClick,
  color,
  background,
  gradient,
  gradientFrom,
  gradientTo,
  radius,
  className = "",
  style,
  children,
  attributes,
}: SpacingScaleProps) {
  const steps = stepsProp ?? items ?? spacingScale;
  return (
    <SectionShell
      name="spacing-scale"
      onClick={onClick}
      title={title}
      description={description}
      showTitle={showTitle}
      color={color}
      background={background}
      gradient={gradient}
      gradientFrom={gradientFrom}
      gradientTo={gradientTo}
      radius={radius}
      className={className}
      style={style}
      attributes={attributes}
    >
      <ul className="m-0 grid list-none gap-[0.625rem] p-0">
        {steps.map((entry, index) => (
          <li
            key={`${entry.step}-${index}`}
            {...itemClickProps(entry, index, onSelect, onItemClick)}
            className={`flex items-center gap-[0.875rem] text-[0.8125rem]${selectableClass(onSelect, onItemClick)}`}
          >
            <span className="w-[6.875rem] flex-none">
              <Mono>{entry.label ?? `p-${entry.step} / gap-${entry.step}`}</Mono>
            </span>
            <span
              className="block h-[0.875rem] flex-none rounded-[0.25rem]"
              style={{
                width: `${entry.rem ?? (entry.pixels ?? entry.step * 4) / 16}rem`,
                background: safeBackground(barColor),
              }}
              aria-hidden="true"
            />
            <span className="[color:var(--stackdiorama-muted)]">
              {entry.rem ?? (entry.pixels ?? entry.step * 4) / 16}rem
            </span>
          </li>
        ))}
      </ul>
      <p className="m-0 mt-[1rem] text-[0.8125rem] leading-[1.55] [color:var(--stackdiorama-muted)]">
        {footer ?? (
          <>
            Base unit <Mono>--spacing: 0.25rem</Mono>. Card padding p-4 / p-5,
            section gap gap-6, tap target at least 2.25rem.
          </>
        )}
      </p>
      {children}
    </SectionShell>
  );
}

export interface RadiusStep {
  name: string;
  pixels: number;
  use: string;
  utility?: string;
}

export const radiusScale: RadiusStep[] = [
  { name: "chip", pixels: 6, use: "Chips and small tags" },
  { name: "control", pixels: 9, use: "Buttons and inputs" },
  { name: "card", pixels: 12, use: "Cards" },
  { name: "panel", pixels: 14, use: "Panels" },
  { name: "hero", pixels: 16, use: "Heroes and modals" },
];

export interface RadiusProps {
  title?: string;
  description?: string;
  showTitle?: boolean;
  steps?: RadiusStep[];
  /** Alias for steps. */
  items?: RadiusStep[];
  showFull?: boolean;
  fullLabel?: string;
  fullUse?: string;
  onSelect?: FoundationItemHandler<RadiusStep>;
  onItemClick?: FoundationItemHandler<RadiusStep>;
  onClick?: MouseEventHandler<HTMLElement>;
  color?: string;
  background?: string;
  gradient?: boolean;
  gradientFrom?: string;
  gradientTo?: string;
  radius?: number | string;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
  attributes?: FoundationAttributes;
}

export function Radius({
  title = "Radius",
  description = "Radius tokens define corner sizes for chips, controls, cards, panels, and heroes. Full radius is reserved for switches, play buttons, and the Dynamic Island.",
  showTitle = true,
  steps: stepsProp,
  items,
  showFull = true,
  fullLabel = "full",
  fullUse = "Switches, play buttons, and the Dynamic Island only.",
  onSelect,
  onItemClick,
  onClick,
  color,
  background,
  gradient,
  gradientFrom,
  gradientTo,
  radius,
  className = "",
  style,
  children,
  attributes,
}: RadiusProps) {
  const steps = stepsProp ?? items ?? radiusScale;
  return (
    <SectionShell
      name="radius"
      onClick={onClick}
      title={title}
      description={description}
      showTitle={showTitle}
      color={color}
      background={background}
      gradient={gradient}
      gradientFrom={gradientFrom}
      gradientTo={gradientTo}
      radius={radius}
      className={className}
      style={style}
      attributes={attributes}
    >
        <div className="flex flex-wrap items-end gap-[0.75rem]">
        {steps.map((entry, index) => (
          <article
            key={`${entry.name}-${index}`}
            {...itemClickProps(entry, index, onSelect, onItemClick)}
            className={`grid gap-[0.5rem]${selectableClass(onSelect, onItemClick)}`}
          >
            <div
                className="h-[2.75rem] w-[3.5rem]"
                style={{
                  borderRadius: `${entry.pixels / 16}rem`,
                  background: safeBackground(`var(${foundationColors[index % foundationColors.length].cssVariable}, ${foundationColors[index % foundationColors.length].hex})`),
                }}
                aria-hidden="true"
              />
              <small className="[font-family:var(--stackdiorama-font-mono)]">
                {entry.pixels} {entry.name === "control" ? "button/input" : entry.name === "hero" ? "hero/modal" : entry.name}
              </small>
              <p className="m-0 text-[0.75rem] leading-[1.5] [color:var(--stackdiorama-muted)]">
              {entry.use}. <Mono>{entry.utility ?? `rounded-${entry.name}`}</Mono>
            </p>
          </article>
        ))}
        {showFull ? (
            <article className="grid gap-[0.5rem]">
              <div className="flex h-[2.75rem] w-[3.5rem] items-center justify-center rounded-full text-[0.8125rem] font-bold [background:var(--stackdiorama-surface-2)] [border:0.0625rem_solid_var(--stackdiorama-border)]">
              {fullLabel}
            </div>
            <p className="m-0 text-[0.75rem] leading-[1.5] [color:var(--stackdiorama-muted)]">
              {fullUse}
            </p>
          </article>
        ) : null}
      </div>
      {children}
    </SectionShell>
  );
}

export interface BrandmarkLayer {
  color: string;
  /** @deprecated Original artwork geometry is fixed; only color is used. */
  x?: number;
  /** @deprecated Original artwork geometry is fixed; only color is used. */
  y?: number;
  /** @deprecated Original artwork geometry is fixed; only color is used. */
  width?: number;
  /** @deprecated Original artwork geometry is fixed; only color is used. */
  height?: number;
  /** @deprecated Original artwork geometry is fixed; only color is used. */
  radius?: number;
}

export interface BrandmarkProps {
  /** Height of the original geometric mark in pixels; width keeps its ratio. */
  size?: number;
  /** Accessible label for the mark. */
  label?: string;
  /** Show the wordmark next to the geometric stack. */
  showWordmark?: boolean;
  wordmark?: string;
  topColor?: string;
  middleColor?: string;
  baseColor?: string;
  /** Custom colors for the original paths. Geometry is never changed. */
  layers?: BrandmarkLayer[];
  onClick?: MouseEventHandler<HTMLElement>;
  color?: string;
  background?: string;
  gradient?: boolean;
  gradientFrom?: string;
  gradientTo?: string;
  radius?: number | string;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
  attributes?: FoundationAttributes;
}

/**
 * Geometric Stack brandmark: coral on top, orange in the middle, gold at
 * the base. Never reorder the layers.
 */
export function Brandmark({
  size = 40,
  label = "Stackdio",
  showWordmark = false,
  wordmark = "Stackdio",
  topColor = "var(--stackdiorama-coral, #FF5A5F)",
  middleColor = "var(--stackdiorama-orange, #FF8A47)",
  baseColor = "var(--stackdiorama-gold, #FFC145)",
  layers,
  onClick,
  color,
  background,
  gradient,
  gradientFrom,
  gradientTo,
  radius,
  className = "",
  style,
  children,
  attributes,
}: BrandmarkProps) {
  const safeSize = Number.isFinite(size) && size > 0 ? size : 40;
  const resolvedTopColor = layers?.[0]?.color ?? topColor;
  const resolvedMiddleColor = layers?.[1]?.color ?? middleColor;
  const resolvedBaseColor = layers?.[2]?.color ?? baseColor;
  const resolvedCenterColor = layers?.[3]?.color ?? resolvedMiddleColor;
  return (
    <span
      {...attributes}
      onClick={(event) => {
        attributes?.onClick?.(event);
        onClick?.(event);
      }}
      role="img"
      aria-label={attributes?.["aria-label"] ?? label}
      className={`stackdiorama-brandmark inline-flex items-center gap-[0.625rem] [color:var(--stackdiorama-text)] [font-family:var(--stackdiorama-font)] ${attributes?.className ?? ""} ${className}`.trim()}
      style={customStyle(
        { ...attributes?.style },
        {
          color: optionalColor(color),
          background: safeBackground(background),
          gradient,
          gradientFrom,
          gradientTo,
          radius:
            typeof radius === "number" && Number.isFinite(radius)
              ? `${radius / 16}rem`
              : radius,
        },
        style,
      )}
    >
      <svg
        viewBox="0 0 712 828"
        width={`${(safeSize * 712) / 828 / 16}rem`}
        height={`${safeSize / 16}rem`}
        aria-hidden="true"
        className="block flex-none"
      >
        <path
          fill={safePaint(resolvedBaseColor)}
          d="m711 565-86-49-87 49 36 25-219 126-218-124 33-23-88-50-80 42-2 66 355 200 355-201Z"
        />
        <path
          fill={safePaint(resolvedMiddleColor)}
          d="m711 386-89-50-89 51 46 28-226 128-222-127 44-28-88-50-86 48-1 63 78 50 276 154 356-204Z"
        />
        <path
          fill={safePaint(resolvedTopColor)}
          d="M360 0 162 110l-1 57 52 29 146-82 207 122-211 123L49 180 0 208l2 60 351 201 358-205v-60Z"
        />
        <path
          fill={safePaint(resolvedCenterColor)}
          d="m214 256 88 52 54-29 54 29 90-51-142-82Z"
        />
      </svg>
      {showWordmark ? (
        <span
          className="font-extrabold leading-none tracking-[-0.01em]"
          style={{ fontSize: `${Math.max(12, safeSize / 2) / 16}rem` }}
        >
          {wordmark}
        </span>
      ) : null}
      {children}
    </span>
  );
}

export interface ElevationLevel {
  name: string;
  cssVariable: string;
  value: string;
  use: string;
}

export const elevationLevels: ElevationLevel[] = [
  {
    name: "shadow-card",
    cssVariable: "--stackdiorama-shadow",
    value:
      "0 0.0625rem 0.125rem rgb(40 45 53 / .05), 0 0.5rem 1.5rem -0.75rem rgb(40 45 53 / .14)",
    use: "Cards, sidebar",
  },
  {
    name: "shadow-raised",
    cssVariable: "--stackdiorama-shadow-raised",
    value: "0 0.75rem 2rem -0.75rem rgb(40 45 53 / .28)",
    use: "Menus, popovers",
  },
  {
    name: "shadow-overlay",
    cssVariable: "--stackdiorama-shadow-lg",
    value: "0 1.5rem 3rem -1rem rgb(40 45 53 / .28)",
    use: "Dialogs, drawers",
  },
];

export interface ElevationProps {
  title?: string;
  description?: string;
  showTitle?: boolean;
  levels?: ElevationLevel[];
  /** Alias for levels. */
  items?: ElevationLevel[];
  footer?: ReactNode;
  onSelect?: FoundationItemHandler<ElevationLevel>;
  onItemClick?: FoundationItemHandler<ElevationLevel>;
  onClick?: MouseEventHandler<HTMLElement>;
  color?: string;
  background?: string;
  gradient?: boolean;
  gradientFrom?: string;
  gradientTo?: string;
  radius?: number | string;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
  attributes?: FoundationAttributes;
}

export function Elevation({
  title = "Elevation",
  description = "Elevation tokens define shadows for cards, raised menus, popovers, dialogs, and drawers.",
  showTitle = true,
  levels: levelsProp,
  items,
  footer,
  onSelect,
  onItemClick,
  onClick,
  color,
  background,
  gradient,
  gradientFrom,
  gradientTo,
  radius,
  className = "",
  style,
  children,
  attributes,
}: ElevationProps) {
  const levels = levelsProp ?? items ?? elevationLevels;
  return (
    <SectionShell
      name="elevation"
      onClick={onClick}
      title={title}
      description={description}
      showTitle={showTitle}
      color={color}
      background={background}
      gradient={gradient}
      gradientFrom={gradientFrom}
      gradientTo={gradientTo}
      radius={radius}
      className={className}
      style={style}
      attributes={attributes}
    >
      <div className="grid gap-[1rem] p-[0.5rem] [grid-template-columns:repeat(auto-fit,minmax(min(12.5rem,100%),1fr))]">
        {levels.map((level, index) => (
          <article
            key={`${level.name}-${index}`}
            {...itemClickProps(level, index, onSelect, onItemClick)}
            className={`grid gap-[0.375rem] rounded-[0.875rem] p-[1.125rem] [background:var(--stackdiorama-surface)] [border:0.0625rem_solid_var(--stackdiorama-border)]${selectableClass(onSelect, onItemClick)}`}
            style={{ boxShadow: safeStyleValue(`var(${level.cssVariable}, ${level.value})`) }}
          >
            <h4 className="m-0 text-[0.9375rem] font-bold">{level.name}</h4>
            <p className="m-0 text-[0.8125rem] [color:var(--stackdiorama-muted)]">
              {level.use}
            </p>
            <Mono>{level.cssVariable}</Mono>
            <Mono>{level.value}</Mono>
          </article>
        ))}
      </div>
      <p className="m-0 mt-[0.5rem] text-[0.8125rem] leading-[1.55] [color:var(--stackdiorama-muted)]">
        {footer ?? "Soft shadow, no glow. Dark mode: deeper, same offsets."}
      </p>
      {children}
    </SectionShell>
  );
}

export type MotionMode = "once" | "loop" | "ping-pong";

export interface MotionPreset {
  name: string;
  duration: number;
  use: string;
}

export const motionPresets: MotionPreset[] = [
  { name: "duration-150", duration: 150, use: "Hover and press" },
  { name: "duration-300", duration: 300, use: "Menus and panels" },
  { name: "duration-450", duration: 450, use: "Drawer and shell" },
];

export interface MotionEasing {
  name: string;
  value: string;
}

export const motionEasings: MotionEasing[] = [
  { name: "ease-stack", value: "cubic-bezier(.25, 1, .3, 1)" },
  { name: "ease", value: "ease" },
  { name: "ease-in-out", value: "ease-in-out" },
  { name: "ease-out", value: "ease-out" },
  { name: "ease-in", value: "ease-in" },
  { name: "linear", value: "linear" },
  { name: "spring", value: "cubic-bezier(.34, 1.56, .64, 1)" },
  { name: "back", value: "cubic-bezier(.68, -0.55, .27, 1.55)" },
];

export interface MotionProps {
  title?: string;
  description?: string;
  showTitle?: boolean;
  /** Initial duration in milliseconds, 50 to 5000. */
  duration?: number;
  /** Initial playback mode. */
  mode?: MotionMode;
  /** Initial easing name from the easing presets. */
  easing?: string;
  /** Custom duration presets. Defaults to motionPresets. */
  presets?: MotionPreset[];
  /** Alias for presets. */
  items?: MotionPreset[];
  /** Custom easing presets. Defaults to motionEasings. */
  easings?: MotionEasing[];
  playLabel?: string;
  stopLabel?: string;
  copyLabel?: string;
  onDurationChange?: (duration: number) => void;
  onModeChange?: (mode: MotionMode) => void;
  onEasingChange?: (easing: MotionEasing) => void;
  onPlay?: (state: { duration: number; mode: MotionMode; easing: MotionEasing }) => void;
  onStop?: () => void;
  /** Fired when a duration preset is chosen. */
  onSelect?: FoundationItemHandler<MotionPreset>;
  onItemClick?: FoundationItemHandler<MotionPreset>;
  onClick?: MouseEventHandler<HTMLElement>;
  onCopy?: (text: string) => void;
  onCopyError?: (text: string, error: unknown) => void;
  color?: string;
  background?: string;
  gradient?: boolean;
  gradientFrom?: string;
  gradientTo?: string;
  radius?: number | string;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
  attributes?: FoundationAttributes;
}

export function Motion({
  title = "Motion",
  description = "Motion presets use 150ms for hover and press states, 300ms for panels, and 450ms for drawers and shells. The preview can replay, loop, or reverse the animation.",
  showTitle = true,
  duration: initialDuration = 300,
  mode: initialMode = "once",
  easing: initialEasing = "ease-stack",
  presets: presetsProp,
  items,
  easings: easingsProp,
  playLabel,
  stopLabel = "Stop",
  copyLabel = "Copy CSS",
  onDurationChange,
  onModeChange,
  onEasingChange,
  onPlay,
  onStop,
  onSelect,
  onItemClick,
  onClick,
  onCopy,
  onCopyError,
  color,
  background,
  gradient,
  gradientFrom,
  gradientTo,
  radius,
  className = "",
  style,
  children,
  attributes,
}: MotionProps) {
  const presets = presetsProp ?? items ?? motionPresets;
  const easings = easingsProp ?? motionEasings;
  const [duration, setDuration] = useState(initialDuration);
  const [durationText, setDurationText] = useState(String(initialDuration));
  const [mode, setMode] = useState<MotionMode>(initialMode);
  const [easingName, setEasingName] = useState(initialEasing);
  // Follow controlled prop changes without losing internal interaction.
  const [prevProps, setPrevProps] = useState({ initialDuration, initialMode, initialEasing });
  if (
    prevProps.initialDuration !== initialDuration ||
    prevProps.initialMode !== initialMode ||
    prevProps.initialEasing !== initialEasing
  ) {
    setPrevProps({ initialDuration, initialMode, initialEasing });
    setDuration(initialDuration);
    setDurationText(String(initialDuration));
    setMode(initialMode);
    setEasingName(initialEasing);
  }
  function changeDuration(next: number) {
    setDuration(next);
    setDurationText(String(next));
    onDurationChange?.(next);
  }
  function changeMode(next: MotionMode) {
    setMode(next);
    onModeChange?.(next);
  }
  function changeEasing(entry: MotionEasing) {
    setEasingName(entry.name);
    onEasingChange?.(entry);
  }
  const [playing, setPlaying] = useState(false);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const animationRef = useRef<Animation | null>(null);
  const easing =
    easings.find((entry) => entry.name === easingName) ??
    easings[0] ?? { name: "ease", value: "ease" };
  const cssText = [
    "--stackdiorama-ease: cubic-bezier(.25, 1, .3, 1);",
    `transition: transform ${duration}ms ${easing.value};`,
  ].join("\n");

  useEffect(
    () => () => {
      animationRef.current?.cancel();
    },
    [],
  );

  function stop(notify = true) {
    const wasPlaying = animationRef.current !== null;
    animationRef.current?.cancel();
    animationRef.current = null;
    setPlaying(false);
    if (notify && wasPlaying) onStop?.();
  }

  function play() {
    const stage = stageRef.current;
    if (!stage) return;
    stop(false);
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      stage.style.transform = "translateX(0) scale(1)";
      onPlay?.({ duration, mode, easing });
      return;
    }
    const stageBox = stage.parentElement;
    const travel = Math.max(
      0,
      (stageBox ? stageBox.clientWidth - 32 : stage.clientWidth) - 40,
    );
    const animation = stage.animate(
      [
        { transform: "translateX(0) scale(1)" },
        { transform: `translateX(${travel}px) scale(1.08)` },
      ],
      {
        duration: Math.min(5000, Math.max(50, duration)),
        easing: easing.value,
        iterations: mode === "once" ? 1 : Infinity,
        direction: mode === "ping-pong" ? "alternate" : "normal",
        fill: "forwards",
      },
    );
    animationRef.current = animation;
    setPlaying(true);
    onPlay?.({ duration, mode, easing });
    animation.onfinish = () => {
      if (animationRef.current === animation) animationRef.current = null;
      setPlaying(false);
    };
  }

  const controlClass =
    "cursor-pointer rounded-[0.5625rem] px-[0.75rem] py-[0.4375rem] text-[0.75rem] font-semibold [background:var(--stackdiorama-surface-2)] [border:0.0625rem_solid_var(--stackdiorama-border)] [color:var(--stackdiorama-text)] [font-family:var(--stackdiorama-font)]";
  const activeClass =
    "[background:var(--stackdiorama-coral)] [border-color:transparent] [color:#fff]";

  return (
    <SectionShell
      name="motion"
      onClick={onClick}
      title={title}
      description={description}
      showTitle={showTitle}
      color={color}
      background={background}
      gradient={gradient}
      gradientFrom={gradientFrom}
      gradientTo={gradientTo}
      radius={radius}
      className={className}
      style={style}
      attributes={attributes}
      actions={<CopyButton text={cssText} label={copyLabel} onCopy={onCopy} onCopyError={onCopyError} />}
    >
      <div className="grid gap-[0.75rem] [grid-template-columns:repeat(auto-fit,minmax(min(10.625rem,100%),1fr))]">
        {presets.map((preset, index) => (
          <button
            key={`${preset.name}-${index}`}
            type="button"
            aria-pressed={duration === preset.duration}
            onClick={(event) => {
              changeDuration(preset.duration);
              onSelect?.(preset, index, event);
              onItemClick?.(preset, index, event);
            }}
            className={`rounded-[0.75rem] p-[0.875rem] text-left [border:0.0625rem_solid_var(--stackdiorama-border)] [color:var(--stackdiorama-text)] [font-family:var(--stackdiorama-font)] ${
              duration === preset.duration
                ? "[background:var(--stackdiorama-surface-2)]"
                : "[background:var(--stackdiorama-surface)]"
            }`}
          >
            <Mono>{preset.name}</Mono>
            <span className="mt-[0.25rem] block text-[0.8125rem] [color:var(--stackdiorama-muted)]">
              {preset.use}, {preset.duration}ms
            </span>
          </button>
        ))}
        <button
          type="button"
          aria-pressed={duration === 600}
          onClick={() => changeDuration(600)}
          className={`rounded-[0.75rem] p-[0.875rem] text-left [border:0.0625rem_solid_var(--stackdiorama-border)] [color:var(--stackdiorama-text)] [font-family:var(--stackdiorama-font)] ${
            duration === 600
              ? "[background:var(--stackdiorama-surface-2)]"
              : "[background:var(--stackdiorama-surface)]"
          }`}
        >
          <Mono>duration-[600ms]</Mono>
          <span className="mt-[0.25rem] block text-[0.8125rem] [color:var(--stackdiorama-muted)]">
            Custom, set below
          </span>
        </button>
      </div>
      <div className="mt-[1rem] overflow-hidden rounded-[0.875rem] p-[1rem] [background:var(--stackdiorama-surface-2)]">
        <div ref={stageRef} className="w-[2.5rem]">
          <Brandmark size={40} label="Motion preview" />
        </div>
      </div>
      <div className="mt-[0.875rem] flex flex-wrap items-center gap-[0.5rem]">
        <button
          type="button"
          onClick={play}
          className={`${controlClass} ${activeClass}`}
        >
          {playLabel ?? (playing ? "Replay motion" : "Play motion")}
        </button>
        <button type="button" onClick={() => stop()} className={controlClass}>
          {stopLabel}
        </button>
        {(
          [
            ["once", "Once"],
            ["loop", "Loop"],
            ["ping-pong", "Ping-pong"],
          ] as [MotionMode, string][]
        ).map(([value, label]) => (
          <button
            key={value}
            type="button"
            aria-pressed={mode === value}
            onClick={() => changeMode(value)}
            className={`${controlClass} ${mode === value ? activeClass : ""}`}
          >
            {label}
          </button>
        ))}
        <label className="flex items-center gap-[0.375rem] text-[0.75rem] font-semibold">
          Duration
          <input
            type="number"
            min={50}
            max={5000}
            step={50}
            value={durationText}
            onChange={(event) => {
              setDurationText(event.target.value);
              const parsed = Number(event.target.value);
              if (parsed >= 50 && parsed <= 5000) {
                setDuration(parsed);
                onDurationChange?.(parsed);
              }
            }}
            onBlur={() => {
              const parsed = Number(durationText);
              const clamped = Number.isFinite(parsed) && parsed > 0
                ? Math.min(5000, Math.max(50, parsed))
                : duration;
              if (clamped !== duration) changeDuration(clamped);
              else setDurationText(String(duration));
            }}
            className="w-[5.25rem] rounded-[0.5625rem] px-[0.5rem] py-[0.375rem] text-[0.75rem] [background:var(--stackdiorama-surface)] [border:0.0625rem_solid_var(--stackdiorama-border)] [color:var(--stackdiorama-text)]"
          />
          ms
        </label>
        <span className="text-[0.75rem] font-semibold">Easing</span>
        {easings.map((entry, index) => (
          <button
            key={`${entry.name}-${index}`}
            type="button"
            aria-pressed={easingName === entry.name}
            title={entry.value}
            onClick={() => changeEasing(entry)}
            className={`${controlClass} ${easingName === entry.name ? activeClass : ""}`}
          >
            {entry.name}
          </button>
        ))}
      </div>
      <p className="m-0 mt-[0.75rem] text-[0.8125rem] leading-[1.55] [color:var(--stackdiorama-muted)]">
        <Mono>--stackdiorama-ease</Mono> is{" "}
        <Mono>cubic-bezier(.25, 1, .3, 1)</Mono>. 150 / 300 / 450ms presets,
        custom duration 50 to 5000ms, once, loop, or ping-pong. Reduced motion
        is respected.
      </p>
      {children}
    </SectionShell>
  );
}

export interface BreakpointStep {
  name: string;
  range: string;
  use: string;
  token?: string;
}

export const breakpointScale: BreakpointStep[] = [
  { name: "base", range: "< 640", use: "Phone, bottom nav, 1 column" },
  {
    name: "sm:",
    range: ">= 640",
    use: "Large phone",
    token: "--breakpoint-sm: 40rem",
  },
  {
    name: "md:",
    range: ">= 768",
    use: "Tablet, 2-column grids",
    token: "--breakpoint-md: 48rem",
  },
  {
    name: "lg:",
    range: ">= 1024",
    use: "Sidebar docks (below lg it is a drawer)",
    token: "--breakpoint-lg: 64rem",
  },
  {
    name: "xl:",
    range: ">= 1280",
    use: "Desktop shell",
    token: "--breakpoint-xl: 80rem",
  },
  {
    name: "2xl:",
    range: ">= 1536",
    use: "Wide, content max-w-[90rem]",
    token: "--breakpoint-2xl: 96rem",
  },
];

export interface BreakpointsProps {
  title?: string;
  description?: string;
  showTitle?: boolean;
  steps?: BreakpointStep[];
  /** Alias for steps. */
  items?: BreakpointStep[];
  barColor?: string;
  footer?: ReactNode;
  onSelect?: FoundationItemHandler<BreakpointStep>;
  onItemClick?: FoundationItemHandler<BreakpointStep>;
  onClick?: MouseEventHandler<HTMLElement>;
  color?: string;
  background?: string;
  gradient?: boolean;
  gradientFrom?: string;
  gradientTo?: string;
  radius?: number | string;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
  attributes?: FoundationAttributes;
}

export function Breakpoints({
  title = "Breakpoints",
  description = "Breakpoints follow a mobile-first layout model. Base styles apply to phones, and breakpoint variants apply to larger screens.",
  showTitle = true,
  steps: stepsProp,
  items,
  barColor = "var(--stackdiorama-teal)",
  footer,
  onSelect,
  onItemClick,
  onClick,
  color,
  background,
  gradient,
  gradientFrom,
  gradientTo,
  radius,
  className = "",
  style,
  children,
  attributes,
}: BreakpointsProps) {
  const steps = stepsProp ?? items ?? breakpointScale;
  return (
    <SectionShell
      name="breakpoints"
      onClick={onClick}
      title={title}
      description={description}
      showTitle={showTitle}
      color={color}
      background={background}
      gradient={gradient}
      gradientFrom={gradientFrom}
      gradientTo={gradientTo}
      radius={radius}
      className={className}
      style={style}
      attributes={attributes}
    >
      <ul className="m-0 grid list-none gap-[0.625rem] p-0">
        {steps.map((entry, index) => (
          <li
            key={`${entry.name}-${index}`}
            {...itemClickProps(entry, index, onSelect, onItemClick)}
            className={`flex flex-wrap items-center gap-[0.75rem] text-[0.8125rem]${selectableClass(onSelect, onItemClick)}`}
          >
            <span className="w-[3.25rem] flex-none font-bold">
              <Mono>{entry.name}</Mono>
            </span>
            <span
              className="block h-[0.875rem] min-w-[2.5rem] shrink rounded-[0.25rem]"
              style={{ width: `${18 + index * 14}%`, opacity: 0.45 + index * 0.11, background: safeBackground(barColor) }}
              aria-hidden="true"
            />
            <span className="min-w-[11.25rem] flex-1 [color:var(--stackdiorama-muted)]">
              {entry.range} - {entry.use}
              {entry.token ? (
                <>
                  {" "}
                  <Mono>{entry.token}</Mono>
                </>
              ) : null}
            </span>
          </li>
        ))}
      </ul>
      {footer ? (
        <p className="m-0 mt-[1rem] text-[0.8125rem] leading-[1.55] [color:var(--stackdiorama-muted)]">
          {footer}
        </p>
      ) : null}
      {children}
    </SectionShell>
  );
}

export const designTokensTheme = [
  '@import "tailwindcss";',
  "@custom-variant dark {",
  "  @media (prefers-color-scheme: dark) {",
  "    &:where(",
  '      :root:not([data-theme="light"]):not([data-theme="dark"]),',
  '      :root:not([data-theme="light"]) *:not([data-theme="light"], [data-theme="light"] *, [data-theme="dark"], [data-theme="dark"] *)',
  "    ) {",
  "      @slot;",
  "    }",
  "  }",
  '  &:where([data-theme="dark"], [data-theme="dark"] *:not([data-theme="light"], [data-theme="light"] *)) {',
  "    @slot;",
  "  }",
  "}",
  "",
  "@theme inline {",
  "  --color-stackdiorama-coral: var(--stackdiorama-coral);",
  "  --color-stackdiorama-orange: var(--stackdiorama-orange);",
  "  --color-stackdiorama-gold: var(--stackdiorama-gold);",
  "  --color-stackdiorama-teal: var(--stackdiorama-teal);",
  "  --color-stackdiorama-slate: var(--stackdiorama-slate);",
  "  --color-stackdiorama-surface: var(--stackdiorama-surface);",
  "  --color-stackdiorama-text: var(--stackdiorama-text);",
  "  --color-stackdiorama-muted: var(--stackdiorama-muted);",
  "  --color-stackdiorama-border: var(--stackdiorama-border);",
  "  --color-stackdiorama-danger: var(--stackdiorama-danger);",
  "  --font-stackdiorama: var(--stackdiorama-font);",
  "  --font-stackdiorama-mono: var(--stackdiorama-font-mono);",
  "  --text-stackdiorama-sm: var(--stackdiorama-font-size-sm);",
  "  --text-stackdiorama-md: var(--stackdiorama-font-size-md);",
  "  --text-stackdiorama-lg: var(--stackdiorama-font-size-lg);",
  "  --text-stackdiorama-xl: var(--stackdiorama-font-size-xl);",
  "  --spacing-stackdiorama-1: var(--stackdiorama-space-1);",
  "  --spacing-stackdiorama-2: var(--stackdiorama-space-2);",
  "  --spacing-stackdiorama-3: var(--stackdiorama-space-3);",
  "  --spacing-stackdiorama-4: var(--stackdiorama-space-4);",
  "  --spacing-stackdiorama-5: var(--stackdiorama-space-5);",
  "  --spacing-stackdiorama-6: var(--stackdiorama-space-6);",
  "  --spacing-stackdiorama-icon-sm: var(--stackdiorama-icon-sm);",
  "  --spacing-stackdiorama-icon-md: var(--stackdiorama-icon-md);",
  "  --spacing-stackdiorama-icon-lg: var(--stackdiorama-icon-lg);",
  "  --radius-stackdiorama-sm: var(--stackdiorama-radius-sm);",
  "  --radius-stackdiorama: var(--stackdiorama-radius);",
  "  --radius-stackdiorama-lg: var(--stackdiorama-radius-lg);",
  "  --radius-stackdiorama-xl: var(--stackdiorama-radius-xl);",
  "  --radius-stackdiorama-pill: var(--stackdiorama-radius-pill);",
  "  --shadow-stackdiorama: var(--stackdiorama-shadow);",
  "  --shadow-stackdiorama-lg: var(--stackdiorama-shadow-lg);",
  "  --breakpoint-stackdiorama-sm: 35rem;",
  "  --breakpoint-stackdiorama-md: 45rem;",
  "  --breakpoint-stackdiorama-lg: 53.75rem;",
  "}",
].join("\n");

export const designTokensJson = JSON.stringify(
  {
    $schema: "https://www.designtokens.org/schemas/2025.10/format.json",
    name: "Stackdiorama",
    package: "@stackdio/stackdiorama",
    repository: "stackdiorama/stackdiorama",
    product: "Stackdio",
    version: "1.0.0",
    tailwind: { version: 4, themeFile: "src/theme.css" },
    color: {
      coral: { $type: "color", $value: "#FF5A5F" },
      orange: { $type: "color", $value: "#FF8A47" },
      gold: { $type: "color", $value: "#FFC145" },
      teal: { $type: "color", $value: "#147A6B" },
      slate: { $type: "color", $value: "#282D35" },
      ink: { $type: "color", $value: "#20242C" },
      muted: { $type: "color", $value: "#68707D" },
      faint: { $type: "color", $value: "#98A0AC" },
      bg: { $type: "color", $value: "#F5F6F8" },
      surface: { $type: "color", $value: "#FFFFFF" },
      surface2: { $type: "color", $value: "#EEF0F3" },
      line: { $type: "color", $value: "#E3E6EB" },
      ok: { $type: "color", $value: "#147A6B" },
      err: { $type: "color", $value: "#D92D20" },
      warn: { $type: "color", $value: "#B54708" },
    },
    fontFamily: {
      sans: {
        $type: "fontFamily",
        $value: [
          "Stackdio Sans",
          "Plus Jakarta Sans",
          "Noto Sans JP",
          "Hiragino Kaku Gothic ProN",
          "Yu Gothic",
          "Segoe UI",
          "system-ui",
          "sans-serif",
        ],
      },
      display: {
        $type: "fontFamily",
        $value: [
          "Stackdio Sans",
          "Plus Jakarta Sans",
          "Noto Sans JP",
          "system-ui",
          "sans-serif",
        ],
      },
      mono: {
        $type: "fontFamily",
        $value: [
          "Stackdio Mono",
          "JetBrains Mono",
          "ui-monospace",
          "Menlo",
          "Consolas",
          "monospace",
        ],
      },
    },
    spacing: { base: { $type: "dimension", $value: "0.25rem" } },
    radius: {
      chip: { $type: "dimension", $value: "0.375rem" },
      control: { $type: "dimension", $value: "0.5625rem" },
      card: { $type: "dimension", $value: "0.75rem" },
      panel: { $type: "dimension", $value: "0.875rem" },
      hero: { $type: "dimension", $value: "1rem" },
    },
    shadow: {
      card: {
        $type: "shadow",
        $value:
          "0 0.0625rem 0.125rem rgb(40 45 53 / .05), 0 0.5rem 1.5rem -0.75rem rgb(40 45 53 / .14)",
      },
      raised: {
        $type: "shadow",
        $value: "0 0.75rem 2rem -0.75rem rgb(40 45 53 / .28)",
      },
      overlay: {
        $type: "shadow",
        $value: "0 1.5rem 3rem -1rem rgb(40 45 53 / .28)",
      },
    },
    motion: {
      easeStack: { $type: "cubicBezier", $value: [0.25, 1, 0.3, 1] },
      duration: {
        $type: "duration",
        $value: { fast: "150ms", base: "300ms", slow: "450ms" },
      },
    },
    breakpoint: {
      sm: { $type: "dimension", $value: "40rem" },
      md: { $type: "dimension", $value: "48rem" },
      lg: { $type: "dimension", $value: "64rem" },
      xl: { $type: "dimension", $value: "80rem" },
      "2xl": { $type: "dimension", $value: "96rem" },
    },
  },
  null,
  2,
);

export type DesignTokenUtilityRow = [string, string];

export const tokenUtilityRows: DesignTokenUtilityRow[] = [
  [
    "--color-stackdiorama-coral",
    "bg-stackdiorama-coral, text-stackdiorama-coral, border-stackdiorama-coral",
  ],
  [
    "--color-stackdiorama-orange / gold",
    "bg-stackdiorama-orange, text-stackdiorama-gold",
  ],
  [
    "--color-stackdiorama-teal / slate",
    "bg-stackdiorama-teal, bg-stackdiorama-slate, text-stackdiorama-slate",
  ],
  [
    "--color-stackdiorama-surface / border",
    "bg-stackdiorama-surface, bg-stackdiorama-bg, border-stackdiorama-border",
  ],
  [
    "--font-stackdiorama / mono",
    "font-stackdiorama, font-stackdiorama-mono",
  ],
  ["--spacing-stackdiorama-*", "p-stackdiorama-4, gap-stackdiorama-4"],
  [
    "--radius-stackdiorama-*",
    "rounded-stackdiorama-sm, rounded-stackdiorama, rounded-stackdiorama-lg, rounded-stackdiorama-pill",
  ],
  ["--shadow-stackdiorama-*", "shadow-stackdiorama, shadow-stackdiorama-lg"],
  [
    "--breakpoint-stackdiorama-*",
    "stackdiorama-sm:, stackdiorama-md:, stackdiorama-lg: variants",
  ],
  ["dark variant", "dark: utilities via data-theme"],
];

export interface DesignTokensProps {
  title?: string;
  description?: string;
  showTitle?: boolean;
  /** Custom @theme text shown, copied, and used instead of the default. */
  themeText?: string;
  /** Custom tokens.json text copied and downloaded. */
  tokensJson?: string;
  /** Custom token to utility rows. Defaults to tokenUtilityRows. */
  utilityRows?: DesignTokenUtilityRow[];
  /** Alias for utilityRows. */
  items?: DesignTokenUtilityRow[];
  fileName?: string;
  showDownload?: boolean;
  themeLabel?: string;
  footer?: ReactNode;
  onCopy?: (text: string) => void;
  onCopyError?: (text: string, error: unknown) => void;
  onDownload?: (fileName: string, contents: string) => void;
  onSelect?: FoundationItemHandler<DesignTokenUtilityRow>;
  onItemClick?: FoundationItemHandler<DesignTokenUtilityRow>;
  onClick?: MouseEventHandler<HTMLElement>;
  color?: string;
  background?: string;
  gradient?: boolean;
  gradientFrom?: string;
  gradientTo?: string;
  radius?: number | string;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
  attributes?: FoundationAttributes;
}

export function DesignTokens({
  title = "DesignTokens",
  description = "Design tokens are defined in one Tailwind CSS v4 @theme block. The same tokens are available in tokens.json for copying, downloading, or sharing.",
  showTitle = true,
  themeText = designTokensTheme,
  tokensJson = designTokensJson,
  utilityRows: utilityRowsProp,
  items,
  fileName = "tokens.json",
  showDownload = true,
  themeLabel = "src/theme.css - Tailwind CSS v4",
  footer,
  onCopy,
  onCopyError,
  onDownload,
  onSelect,
  onItemClick,
  onClick,
  color,
  background,
  gradient,
  gradientFrom,
  gradientTo,
  radius,
  className = "",
  style,
  children,
  attributes,
}: DesignTokensProps) {
  const utilityRows = utilityRowsProp ?? items ?? tokenUtilityRows;
  function downloadTokens() {
    const url = URL.createObjectURL(
      new Blob([tokensJson], { type: "application/json" }),
    );
    const link = document.createElement("a");
    link.href = url;
    link.download = fileName;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    onDownload?.(fileName, tokensJson);
  }
  return (
    <SectionShell
      name="design-tokens"
      onClick={onClick}
      title={title}
      description={description}
      showTitle={showTitle}
      color={color}
      background={background}
      gradient={gradient}
      gradientFrom={gradientFrom}
      gradientTo={gradientTo}
      radius={radius}
      className={className}
      style={style}
      attributes={attributes}
      actions={
        <>
          <CopyButton text={themeText} label="Copy @theme" onCopy={onCopy} onCopyError={onCopyError} />
          <CopyButton
            text={tokensJson}
            label={`Copy ${fileName}`}
            onCopy={onCopy}
            onCopyError={onCopyError}
          />
          {showDownload ? (
            <button
              type="button"
              onClick={downloadTokens}
              className="stackdiorama-foundations-copy cursor-pointer rounded-[0.5625rem] px-[0.75rem] py-[0.4375rem] text-[0.75rem] font-semibold [background:var(--stackdiorama-surface-2)] [border:0.0625rem_solid_var(--stackdiorama-border)] [color:var(--stackdiorama-text)] [font-family:var(--stackdiorama-font)]"
            >
              Download {fileName}
            </button>
          ) : null}
        </>
      }
    >
        <p className="m-0 text-[0.8125rem] font-semibold">{themeLabel}</p>
        <pre className="m-0 mt-[0.5rem] max-h-[26.25rem] max-w-full overflow-auto rounded-[0.75rem] p-[1rem] text-[0.75rem] leading-[1.6] [background:var(--stackdiorama-surface-2)] [font-family:var(--stackdiorama-font-mono)]">
        {themeText}
      </pre>
      <h4 className="m-0 mt-[1.25rem] text-[0.9375rem] font-bold">
        Utility mapping - token to Tailwind v4 utilities
      </h4>
      <div className="mt-[0.625rem] overflow-x-auto">
        <table className="w-full border-collapse text-left text-[0.8125rem]">
          <thead>
            <tr className="[border-bottom:0.0625rem_solid_var(--stackdiorama-border)]">
              <th className="py-[0.5rem] pr-[1rem] font-bold">Token</th>
              <th className="py-[0.5rem] font-bold">Utilities</th>
            </tr>
          </thead>
          <tbody>
            {utilityRows.map((row, index) => {
              const [token, utilities] = row;
              return (
              <tr
                key={`${token}-${index}`}
                {...itemClickProps(row, index, onSelect, onItemClick)}
                className={`[border-bottom:0.0625rem_solid_var(--stackdiorama-border)]${selectableClass(onSelect, onItemClick)}`}
              >
                <td className="py-[0.5rem] pr-[1rem] align-top">
                  <Mono>{token}</Mono>
                </td>
                <td className="py-[0.5rem] align-top [color:var(--stackdiorama-muted)]">
                  <Mono>{utilities}</Mono>
                </td>
              </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p className="m-0 mt-[1rem] text-[0.8125rem] leading-[1.55] [color:var(--stackdiorama-muted)]">
        {footer ??
          "Tailwind CSS v4 only. CSS-first @theme, no tailwind.config.js. tokens.json copy / download. Dark via data-theme."}
      </p>
      {children}
    </SectionShell>
  );
}

export const componentMapText = [
  "src/",
  "  index.ts        existing-components list",
  "                  (not a component import path)",
  "  Button.tsx, TextField.tsx, FullPlayer.tsx, ...",
  "                  every component directly under src/ -",
  "                  no Components/ segment, no category folders",
  "  DesignTokens.ts, TrackMetadata.ts",
  "  Brandmark.tsx, Toast.tsx, PlayerProvider.tsx, ...",
  "  Icons/          CamelCase folder, one file per icon",
  "    index.ts      exports every icon - optional,",
  "                  only for a full render / gallery",
  "    PlayIcon.tsx, PauseIcon.tsx, HeartIcon.tsx, ...",
  "    VisaIcon.tsx, QRISIcon.tsx, ApplePayIcon.tsx, ...",
  "  styles/",
  "    theme.css     Tailwind CSS v4 @theme tokens",
  "    tokens.json   same tokens, copy / share",
].join("\n");

export const componentImportText = [
  'import Button from "@stackdio/stackdiorama/Button";',
  'import { Button as RootButton } from "@stackdio/stackdiorama";',
  'import PlayIcon from "@stackdio/stackdiorama/Icons/PlayIcon";',
].join("\n");

export interface ComponentMapRule {
  term: string;
  detail: string;
}

export const componentMapRules: ComponentMapRule[] = [
  {
    term: "Imports",
    detail:
      "Import each component as the default export from @stackdio/stackdiorama/<ComponentName>, or as a named export from the package root @stackdio/stackdiorama. Components sit directly under src/, with no Components segment. PascalCase component name, one import per component.",
  },
  {
    term: "Icons",
    detail:
      "Import each icon from @stackdio/stackdiorama/Icons/<IconName> so unused icons tree-shake out. Icons/index.ts exports every icon; import all icons from @stackdio/stackdiorama/Icons only for a full render.",
  },
  {
    term: "Variants",
    detail:
      "Visual variants are selected with props such as variant, tone, size, loading, and disabled.",
  },
  {
    term: "Controlled state",
    detail:
      "Selection components use checked and onChange. Fields use value and onChange. Overlays use open and onOpenChange.",
  },
  {
    term: "Player state",
    detail:
      "Playback state is shared by FullPlayer, MiniPlayerBar, FloatingPlayer, AudioBar, and DynamicIsland.",
  },
  {
    term: "Overlays",
    detail:
      "Toast displays one notification at a time. DynamicIsland supports top and bottom positions, and temporary notifications hide automatically.",
  },
  {
    term: "Styling",
    detail:
      "Utilities and tokens come from the Tailwind CSS v4 @theme block in src/theme.css. Dark mode uses the data-theme attribute.",
  },
];

export interface ReactComponentMapProps {
  title?: string;
  description?: string;
  showTitle?: boolean;
  mapText?: string;
  importText?: string;
  /** Custom rules. Defaults to componentMapRules. */
  rules?: ComponentMapRule[];
  /** Alias for rules. */
  items?: ComponentMapRule[];
  footer?: ReactNode;
  copyLabel?: string;
  onCopy?: (text: string) => void;
  onCopyError?: (text: string, error: unknown) => void;
  onSelect?: FoundationItemHandler<ComponentMapRule>;
  onItemClick?: FoundationItemHandler<ComponentMapRule>;
  onClick?: MouseEventHandler<HTMLElement>;
  color?: string;
  background?: string;
  gradient?: boolean;
  gradientFrom?: string;
  gradientTo?: string;
  radius?: number | string;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
  attributes?: FoundationAttributes;
}

export function ReactComponentMap({
  title = "ReactComponentMap",
  description = "Components live directly under src/ and icons in the CamelCase Icons/ folder. Names are PascalCase, props are camelCase, and each component exports a props type.",
  showTitle = true,
  mapText = componentMapText,
  importText = componentImportText,
  rules: rulesProp,
  items,
  footer,
  copyLabel = "Copy imports",
  onCopy,
  onCopyError,
  onSelect,
  onItemClick,
  onClick,
  color,
  background,
  gradient,
  gradientFrom,
  gradientTo,
  radius,
  className = "",
  style,
  children,
  attributes,
}: ReactComponentMapProps) {
  const rules = rulesProp ?? items ?? componentMapRules;
  return (
    <SectionShell
      name="react-component-map"
      onClick={onClick}
      title={title}
      description={description}
      showTitle={showTitle}
      color={color}
      background={background}
      gradient={gradient}
      gradientFrom={gradientFrom}
      gradientTo={gradientTo}
      radius={radius}
      className={className}
      style={style}
      attributes={attributes}
      actions={
        <CopyButton
          text={importText}
          label={copyLabel}
          onCopy={onCopy}
          onCopyError={onCopyError}
        />
      }
    >
        <pre className="m-0 max-w-full overflow-x-auto rounded-[0.75rem] p-[1rem] text-[0.75rem] leading-[1.65] [background:var(--stackdiorama-surface-2)] [font-family:var(--stackdiorama-font-mono)]">
          {mapText}
        </pre>
        <pre className="m-0 mt-[0.75rem] max-w-full overflow-x-auto rounded-[0.75rem] p-[1rem] text-[0.75rem] leading-[1.65] [background:var(--stackdiorama-surface-2)] [font-family:var(--stackdiorama-font-mono)]">
        {importText}
      </pre>
      <dl className="m-0 mt-[1rem] grid gap-[0.75rem]">
        {rules.map((rule, index) => (
          <div
            key={`${rule.term}-${index}`}
            {...itemClickProps(rule, index, onSelect, onItemClick)}
            className={`grid gap-[0.125rem]${selectableClass(onSelect, onItemClick)}`}
          >
            <dt className="text-[0.8125rem] font-bold">{rule.term}</dt>
            <dd className="m-0 text-[0.8125rem] leading-[1.55] [color:var(--stackdiorama-muted)]">
              {rule.detail}
            </dd>
          </div>
        ))}
      </dl>
      <p className="m-0 mt-[1rem] text-[0.8125rem] leading-[1.55] [color:var(--stackdiorama-muted)]">
        {footer ?? (
          <>
            PascalCase components, camelCase props, one component per file,
            named export plus Props interface, import from
            @stackdio/stackdiorama/&lt;ComponentName&gt;, icons from
            Icons/&lt;IconName&gt;, no barrel import from package root.
          </>
        )}
      </p>
      {children}
    </SectionShell>
  );
}

export type FoundationSection =
  | "typography"
  | "color-palette"
  | "spacing-scale"
  | "radius"
  | "brandmark"
  | "elevation"
  | "motion"
  | "breakpoints"
  | "design-tokens"
  | "react-component-map";

export interface FoundationsSectionProps {
  typography?: TypographyProps;
  colorPalette?: ColorPaletteProps;
  spacingScale?: SpacingScaleProps;
  radius?: RadiusProps;
  brandmark?: BrandmarkProps;
  elevation?: ElevationProps;
  motion?: MotionProps;
  breakpoints?: BreakpointsProps;
  designTokens?: DesignTokensProps;
  reactComponentMap?: ReactComponentMapProps;
}

export interface FoundationsProps {
  title?: string;
  description?: string;
  showTitle?: boolean;
  /** Sections to render, in the given order. Defaults to every section. */
  sections?: FoundationSection[];
  /** Per-section props. They override the shared customization props. */
  sectionProps?: FoundationsSectionProps;
  brandmarkSizes?: number[];
  brandmarkTitle?: string;
  brandmarkDescription?: string;
  /** Forwarded to every section with an explicit Copy button. */
  onCopy?: (text: string) => void;
  onCopyError?: (text: string, error: unknown) => void;
  /** Fired when a section is clicked. */
  onSelect?: FoundationItemHandler<FoundationSection>;
  onSectionClick?: FoundationItemHandler<FoundationSection>;
  onClick?: MouseEventHandler<HTMLElement>;
  color?: string;
  background?: string;
  gradient?: boolean;
  gradientFrom?: string;
  gradientTo?: string;
  radius?: number | string;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
  attributes?: FoundationAttributes;
}

export function Foundations({
  title = "Foundations",
  description = "Foundations define the typography, color, spacing, radius, elevation, motion, breakpoints, and design tokens used by every Stackdiorama component.",
  showTitle = true,
  sections,
  sectionProps,
  brandmarkSizes = [64, 40, 24],
  brandmarkTitle = "Brandmark",
  brandmarkDescription = "Geometric Stack. Coral on top, orange in the middle, gold at the base. Never reorder the layers.",
  onCopy,
  onCopyError,
  onSelect,
  onSectionClick,
  onClick,
  color,
  background,
  gradient,
  gradientFrom,
  gradientTo,
  radius,
  className = "",
  style,
  children,
  attributes,
}: FoundationsProps) {
  const shared = { color: optionalColor(color), background: safeBackground(background), gradient, gradientFrom, gradientTo, radius };
  const copy = { onCopy, onCopyError };
  function sectionClick(name: FoundationSection, index: number) {
    return (event: MouseEvent<HTMLElement>) => {
      onSelect?.(name, index, event);
      onSectionClick?.(name, index, event);
    };
  }
  function withSectionClick<T extends { onClick?: MouseEventHandler<HTMLElement> }>(
    name: FoundationSection,
    index: number,
    props?: T,
  ): T {
    return {
      ...(props as T),
      onClick: (event: MouseEvent<HTMLElement>) => {
        props?.onClick?.(event);
        sectionClick(name, index)(event);
      },
    };
  }
  const order: FoundationSection[] = sections
    ? [...new Set(sections)]
    : [
        "typography",
        "color-palette",
        "spacing-scale",
        "radius",
        "brandmark",
        "elevation",
        "motion",
        "breakpoints",
        "design-tokens",
        "react-component-map",
      ];
  function renderSection(name: FoundationSection, index: number): ReactNode {
    switch (name) {
      case "typography":
        return (
          <Typography
            key={name}
            {...shared}
            {...copy}
            {...withSectionClick(name, index, sectionProps?.typography)}
          />
        );
      case "color-palette":
        return (
          <ColorPalette
            key={name}
            {...shared}
            {...copy}
            {...withSectionClick(name, index, sectionProps?.colorPalette)}
          />
        );
      case "spacing-scale":
        return (
          <SpacingScale
            key={name}
            {...shared}
            {...withSectionClick(name, index, sectionProps?.spacingScale)}
          />
        );
      case "radius":
        return (
          <Radius
            key={name}
            {...shared}
            {...withSectionClick(name, index, sectionProps?.radius)}
          />
        );
      case "brandmark":
        return (
          <SectionShell
            key={name}
            name="brandmark-section"
            title={brandmarkTitle}
            description={brandmarkDescription}
            showTitle
            {...shared}
            className=""
            onClick={sectionClick(name, index)}
          >
            <div className="flex flex-wrap items-center gap-[1.5rem]">
              {brandmarkSizes.map((size, sizeIndex) => (
                <Brandmark
                  key={`${size}-${sizeIndex}`}
                  {...sectionProps?.brandmark}
                  size={size}
                  showWordmark={
                    sectionProps?.brandmark?.showWordmark ?? sizeIndex === 0
                  }
                />
              ))}
            </div>
            <p className="m-0 mt-[1rem] text-[0.8125rem] leading-[1.55] [color:var(--stackdiorama-muted)]">
              Spacing: 4 / 8 / 12 / 16 / 24 / 32. Soft shadow, no glow. Tap
              target at least 2.25rem.
            </p>
          </SectionShell>
        );
      case "elevation":
        return (
          <Elevation
            key={name}
            {...shared}
            {...withSectionClick(name, index, sectionProps?.elevation)}
          />
        );
      case "motion":
        return (
          <Motion
            key={name}
            {...shared}
            {...copy}
            {...withSectionClick(name, index, sectionProps?.motion)}
          />
        );
      case "breakpoints":
        return (
          <Breakpoints
            key={name}
            {...shared}
            {...withSectionClick(name, index, sectionProps?.breakpoints)}
          />
        );
      case "design-tokens":
        return (
          <DesignTokens
            key={name}
            {...shared}
            {...copy}
            {...withSectionClick(name, index, sectionProps?.designTokens)}
          />
        );
      case "react-component-map":
        return (
          <ReactComponentMap
            key={name}
            {...shared}
            {...copy}
            {...withSectionClick(name, index, sectionProps?.reactComponentMap)}
          />
        );
    }
  }
  return (
    <div
      {...attributes}
      onClick={(event) => {
        attributes?.onClick?.(event);
        onClick?.(event);
      }}
      aria-label={attributes?.["aria-label"] ?? title}
      className={`stackdiorama-foundations grid gap-[1.25rem] [color:var(--stackdiorama-text)] [font-family:var(--stackdiorama-font)] ${attributes?.className ?? ""} ${className}`.trim()}
      style={customStyle(
        { ...attributes?.style },
        { color: optionalColor(color), background: safeBackground(background), gradient, gradientFrom, gradientTo, radius },
        style,
      )}
    >
      {showTitle ? (
        <header>
          <h2 className="m-0 text-[1.75rem] font-extrabold leading-[1.2]">{title}</h2>
          <p className="m-0 mt-[0.375rem] max-w-[45rem] text-[0.875rem] leading-[1.6] [color:var(--stackdiorama-muted)]">
            {description}
          </p>
        </header>
      ) : null}
      {order.map((name, index) => renderSection(name, index))}
      {children}
    </div>
  );
}

export default Foundations;
