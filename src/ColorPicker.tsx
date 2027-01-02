import { useEffect, useId, useRef, useState } from "react";
import type {
  CSSProperties, FocusEvent, HTMLAttributes, KeyboardEvent, MouseEvent, ReactNode,
} from "react";
import { customStyle, optionalColor, safeBackground, safeGradient, safeStyleValue } from "./customize";

export interface ColorSwatch {
  value: string;
  label: string;
}

export const BRAND_SWATCHES: ColorSwatch[] = [
  { value: "#FF5A5F", label: "Coral" },
  { value: "#FF8A47", label: "Orange" },
  { value: "#FFC145", label: "Gold" },
  { value: "#147A6B", label: "Teal" },
  { value: "#282D35", label: "Slate" },
  { value: "#38BDF8", label: "Sky" },
  { value: "#818CF8", label: "Violet" },
  { value: "#F472B6", label: "Rose" },
];

export type ColorPickerVariant = "outline" | "filled" | "ghost";
export type ColorPickerSize = "sm" | "md" | "lg";

export interface ColorPickerProps {
  value?: string;
  defaultValue?: string;
  /** Fires once per actual change with the normalized "#RRGGBB" value. */
  onChange?: (hex: string) => void;
  /**
   * Fires on every explicit pick (swatch click or arrow key, hex field
   * commit), including picking the color that is already selected.
   */
  onSelect?: (hex: string) => void;
  /** Root click; composed with `attributes.onClick`, which runs first. */
  onClick?: (event: MouseEvent<HTMLDivElement>) => void;
  /** Root focus (bubbles from the swatches and hex field); composed with `attributes.onFocus`. */
  onFocus?: (event: FocusEvent<HTMLDivElement>) => void;
  /** Root blur (bubbles from the swatches and hex field); composed with `attributes.onBlur`. */
  onBlur?: (event: FocusEvent<HTMLDivElement>) => void;
  /** Root keydown; composed with `attributes.onKeyDown`, which runs first. */
  onKeyDown?: (event: KeyboardEvent<HTMLDivElement>) => void;
  onMouseEnter?: (event: MouseEvent<HTMLDivElement>) => void;
  onMouseLeave?: (event: MouseEvent<HTMLDivElement>) => void;
  /** Hex swatches ("#rgb" or "#rrggbb"); entries that are not hex are ignored. */
  swatches?: Array<string | ColorSwatch>;
  label?: ReactNode;
  hint?: string;
  error?: string;
  disabled?: boolean;
  required?: boolean;
  name?: string;
  id?: string;
  "aria-label"?: string;
  /** Show the custom hex text field next to the swatches. */
  allowCustom?: boolean;
  /** Label of the custom hex text field. */
  customLabel?: string;
  /** Placeholder of the custom hex text field. */
  placeholder?: string;
  /** Show the native custom color input next to the spectrum. Defaults to true. */
  showNativeInput?: boolean;
  /** Swatch diameter; a number is read as px and rendered in rem. Overrides the size preset. */
  swatchSize?: number | string;
  /** Hex field style: bordered, filled, or borderless until hover. */
  variant?: ColorPickerVariant;
  size?: ColorPickerSize;
  /** Leading icon, shown before the label, or before the swatches when there is no label. */
  icon?: ReactNode;
  children?: ReactNode;
  /** Text and selected-ring color. */
  color?: string;
  /** Root background, used while the gradient is disabled. */
  background?: string;
  /** Enable the root background gradient. The preview always shows the selected color. */
  gradient?: boolean;
  gradientFrom?: string;
  gradientTo?: string;
  /** Corner radius; a number is read as px and rendered in rem. */
  radius?: number | string;
  className?: string;
  style?: CSSProperties;
  attributes?: HTMLAttributes<HTMLElement> & Record<`data-${string}`, string | number | boolean | undefined>;
}

/** Normalize "#rgb" or "#rrggbb" (hash optional) to "#RRGGBB", else null. */
export function normalizeHex(input: string): string | null {
  const raw = input.trim().replace(/^#/, "");
  if (/^[0-9a-fA-F]{3}$/.test(raw)) {
    return `#${raw.split("").map((char) => char + char).join("")}`.toUpperCase();
  }
  if (/^[0-9a-fA-F]{6}$/.test(raw)) return `#${raw}`.toUpperCase();
  return null;
}

function checkColor(hex: string): string {
  const normalized = normalizeHex(hex);
  if (!normalized) return "#FFFFFF";
  const red = parseInt(normalized.slice(1, 3), 16);
  const green = parseInt(normalized.slice(3, 5), 16);
  const blue = parseInt(normalized.slice(5, 7), 16);
  const luminance = (0.299 * red + 0.587 * green + 0.114 * blue) / 255;
  return luminance > 0.65 ? "#282D35" : "#FFFFFF";
}

interface Hsv { hue: number; saturation: number; value: number }

function hexToHsv(hex: string): Hsv {
  const normalized = normalizeHex(hex) ?? "#FF5A5F";
  const red = parseInt(normalized.slice(1, 3), 16) / 255;
  const green = parseInt(normalized.slice(3, 5), 16) / 255;
  const blue = parseInt(normalized.slice(5, 7), 16) / 255;
  const max = Math.max(red, green, blue);
  const min = Math.min(red, green, blue);
  const delta = max - min;
  let hue = 0;
  if (delta > 0) {
    if (max === red) hue = 60 * (((green - blue) / delta) % 6);
    else if (max === green) hue = 60 * ((blue - red) / delta + 2);
    else hue = 60 * ((red - green) / delta + 4);
  }
  return {
    hue: (hue + 360) % 360,
    saturation: max === 0 ? 0 : delta / max,
    value: max,
  };
}

function hsvToHex({ hue, saturation, value }: Hsv): string {
  const chroma = value * saturation;
  const segment = ((hue % 360) + 360) % 360 / 60;
  const second = chroma * (1 - Math.abs((segment % 2) - 1));
  const match = value - chroma;
  const [red, green, blue] = segment < 1 ? [chroma, second, 0]
    : segment < 2 ? [second, chroma, 0]
    : segment < 3 ? [0, chroma, second]
    : segment < 4 ? [0, second, chroma]
    : segment < 5 ? [second, 0, chroma]
    : [chroma, 0, second];
  const channel = (part: number) =>
    Math.round((part + match) * 255).toString(16).padStart(2, "0");
  return `#${channel(red)}${channel(green)}${channel(blue)}`.toUpperCase();
}

/** A numeric size is read as px and rendered in rem; strings pass through. */
function remSize(value: number | string): string {
  return typeof value === "number" ? `${value / 16}rem` : value;
}

const sizeClasses: Record<ColorPickerSize, {
  swatch: string; preview: string; hex: string; input: string; small: string;
}> = {
  sm: {
    swatch: "1.75rem",
    preview: "h-[1.375rem] w-[1.375rem]",
    hex: "text-[0.8125rem]",
    input: "w-[6.5rem] [padding:0.375rem_0.5rem] text-[0.8125rem]",
    small: "text-[0.75rem]",
  },
  md: {
    swatch: "2.375rem",
    preview: "h-[3.25rem] w-[3.25rem]",
    hex: "text-[0.875rem]",
    input: "w-[7.5rem] [padding:0.5rem_0.625rem]",
    small: "text-[0.8125rem]",
  },
  lg: {
    swatch: "2.75rem",
    preview: "h-[2.125rem] w-[2.125rem]",
    hex: "text-[1rem]",
    input: "w-[8.5rem] [padding:0.625rem_0.75rem] text-[0.9375rem]",
    small: "text-[0.875rem]",
  },
};

const variantClasses: Record<ColorPickerVariant, string> = {
  outline: "[border:0.0625rem_solid_var(--stackdiorama-border)] [background:var(--stackdiorama-surface)]",
  filled: "[border:0.0625rem_solid_transparent] [background:var(--stackdiorama-surface-2)]",
  ghost: "[border:0.0625rem_solid_transparent] bg-transparent hover:[background:var(--stackdiorama-surface-2)]",
};

/**
 * Brand color swatches plus a custom saturation/brightness and hue picker and a hex field. Shows the selected hex
 * and a preview. Controlled with `value` + `onChange`, or uncontrolled
 * with `defaultValue`. Colors come from the stackdiorama tokens, so the
 * component follows the device color scheme by default.
 */
export function ColorPicker({
  value, defaultValue = "#FF5A5F", onChange, onSelect,
  onClick, onFocus, onBlur, onKeyDown, onMouseEnter, onMouseLeave,
  swatches = BRAND_SWATCHES,
  label, hint, error, disabled = false, required = false, name, id,
  allowCustom = true, customLabel = "Custom hex", placeholder = "#FF5A5F", showNativeInput = true,
  swatchSize, variant = "outline", size = "md", icon, children, color, background,
  gradient, gradientFrom, gradientTo, radius, className = "", style, attributes, ...rest
}: ColorPickerProps) {
  const generatedId = useId();
  const fieldId = id ?? attributes?.id ?? generatedId;
  const hexId = `${fieldId}-hex`;
  const labelId = `${fieldId}-label`;
  const hintId = `${fieldId}-hint`;
  const errorId = `${fieldId}-error`;

  const [internalValue, setInternalValue] = useState(
    () => normalizeHex(defaultValue) ?? "#FF5A5F",
  );
  const selected = value === undefined
    ? internalValue
    : normalizeHex(value) ?? normalizeHex(defaultValue) ?? "#FF5A5F";
  const [hexText, setHexText] = useState(selected);
  const [hue, setHue] = useState(() => hexToHsv(selected).hue);
  const spectrumRef = useRef<HTMLDivElement | null>(null);
  const [hexInvalid, setHexInvalid] = useState(false);
  const swatchRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const swatchList: ColorSwatch[] = swatches.flatMap((swatch) => {
    const normalized = normalizeHex(typeof swatch === "string" ? swatch : swatch.value);
    if (!normalized) return [];
    return [{ value: normalized, label: typeof swatch === "string" ? normalized : swatch.label }];
  });
  const selectedIndex = swatchList.findIndex((swatch) => swatch.value === selected);
  const sizes = sizeClasses[size] ?? sizeClasses.md;
  const swatchDimension = swatchSize !== undefined &&
    (typeof swatchSize === "string" ? swatchSize !== "" : Number.isFinite(swatchSize) && swatchSize > 0)
    ? remSize(swatchSize)
    : sizes.swatch;
  const radiusValue = radius === undefined ? undefined : remSize(radius);

  useEffect(() => {
    setHexText(selected);
    setHexInvalid(false);
    const next = hexToHsv(selected);
    if (next.saturation > 0 && next.value > 0) setHue(next.hue);
  }, [selected]);

  function commit(hex: string) {
    const normalized = normalizeHex(hex);
    if (!normalized || disabled) return;
    setHexText(normalized);
    setHexInvalid(false);
    onSelect?.(normalized);
    if (normalized === selected) return;
    if (value === undefined) setInternalValue(normalized);
    onChange?.(normalized);
  }

  function commitHexText() {
    const normalized = normalizeHex(hexText);
    if (normalized) commit(normalized);
    else setHexInvalid(true);
  }

  function onSwatchKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    if (swatchList.length === 0) return;
    let next = -1;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") next = (index + 1) % swatchList.length;
    else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      next = (index - 1 + swatchList.length) % swatchList.length;
    } else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = swatchList.length - 1;
    if (next >= 0) {
      event.preventDefault();
      swatchRefs.current[next]?.focus();
      commit(swatchList[next].value);
    }
  }

  const hsv = { ...hexToHsv(selected), hue };
  const selectedName = selectedIndex >= 0 ? swatchList[selectedIndex].label : "Custom";

  function pickSpectrum(clientX: number, clientY: number) {
    const node = spectrumRef.current;
    if (!node || disabled) return;
    const rect = node.getBoundingClientRect();
    const saturation = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
    const value = Math.min(1, Math.max(0, 1 - (clientY - rect.top) / rect.height));
    commit(hsvToHex({ hue, saturation, value }));
  }

  const accent = color ?? "var(--stackdiorama-coral)";
  const note = error ?? (hexInvalid ? "Enter a hex color like #FF5A5F" : undefined);
  const describedBy = [hint && !note ? hintId : undefined, note ? errorId : undefined]
    .filter(Boolean).join(" ") || undefined;
  const iconNode = icon ? (
    <span aria-hidden="true" className="stackdiorama-color-picker__icon inline-flex shrink-0 items-center">
      {icon}
    </span>
  ) : null;

  return (
    <div
      {...attributes}
      id={fieldId}
      data-variant={variant}
      data-size={size}
      className={`stackdiorama-color-picker grid gap-[0.375rem] [font-family:var(--stackdiorama-font)] [color:var(--stackdiorama-text)] ${attributes?.className ?? ""} ${className}`.trim()}
      style={customStyle(
        { ...attributes?.style, ["--stackdiorama-accent" as string]: safeBackground(accent) },
        { color: optionalColor(color), background: safeBackground(background), gradient, gradientFrom, gradientTo, radius: radiusValue },
        style,
      )}
      onClick={(event) => { attributes?.onClick?.(event); onClick?.(event); }}
      onFocus={(event) => { attributes?.onFocus?.(event); onFocus?.(event); }}
      onBlur={(event) => { attributes?.onBlur?.(event); onBlur?.(event); }}
      onKeyDown={(event) => { attributes?.onKeyDown?.(event); onKeyDown?.(event); }}
      onMouseEnter={(event) => { attributes?.onMouseEnter?.(event); onMouseEnter?.(event); }}
      onMouseLeave={(event) => { attributes?.onMouseLeave?.(event); onMouseLeave?.(event); }}
    >
      {label ? (
        <span className="inline-flex items-center [gap:var(--stackdiorama-space-2)] font-semibold" id={labelId}>
          {iconNode}
          {label}
        </span>
      ) : null}
      <div className="flex flex-wrap items-center [gap:var(--stackdiorama-space-3)]">
        {label ? null : iconNode}
        <div
          role="radiogroup"
          aria-labelledby={label ? labelId : undefined}
          aria-label={label ? undefined : rest["aria-label"] ?? "Color swatches"}
          aria-invalid={note ? true : undefined}
          aria-required={required || undefined}
          aria-describedby={describedBy}
          className="flex flex-wrap items-center gap-[0.5625rem]"
        >
          {swatchList.map((swatch, index) => {
            const isSelected = index === selectedIndex;
            return (
              <button
                key={`${swatch.value}-${swatch.label}-${index}`}
                ref={(node) => { swatchRefs.current[index] = node; }}
                type="button"
                role="radio"
                aria-checked={isSelected}
                aria-label={`${swatch.label} ${swatch.value}`}
                title={`${swatch.label} ${swatch.value}`}
                disabled={disabled}
                tabIndex={isSelected || (selectedIndex < 0 && index === 0) ? 0 : -1}
                  className="stackdiorama-color-picker__swatch relative flex items-center justify-center [border:0.0625rem_solid_var(--stackdiorama-border-2)] p-0 cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 focus-visible:[outline:0.125rem_solid_var(--stackdiorama-accent)] focus-visible:[outline-offset:0.125rem]"
                style={{
                  width: swatchDimension,
                  height: swatchDimension,
                  background: safeBackground(swatch.value),
                  borderRadius: radiusValue ?? "0.5625rem",
                  boxShadow: safeStyleValue(isSelected ? "0 0 0 0.125rem var(--stackdiorama-surface), 0 0 0 0.25rem var(--stackdiorama-text)" : undefined),
                  color: optionalColor(checkColor(swatch.value)),
                }}
                onClick={() => commit(swatch.value)}
                onKeyDown={(event) => onSwatchKeyDown(event, index)}
              >
                {isSelected ? <span className="sr-only">Selected</span> : null}
              </button>
            );
          })}
        </div>
        <span className="inline-flex items-center gap-[0.75rem]">
          <span
            aria-hidden="true"
            className={`stackdiorama-color-picker__preview inline-block flex-none ${sizes.preview} [border:0.0625rem_solid_var(--stackdiorama-border-2)]`}
            style={{ background: safeBackground(selected), borderRadius: radiusValue ?? "0.6875rem" }}
          />
          <span className="min-w-0">
            <b className="block">{selectedName}</b>
            <span
              className={`stackdiorama-color-picker__hex block [font-family:var(--stackdiorama-font-mono)] [color:var(--stackdiorama-muted)] ${sizes.hex}`}
              aria-live="polite"
            >
              {selected}
            </span>
          </span>
          {allowCustom && showNativeInput ? (
            <label
              className="stackdiorama-color-picker__custom relative inline-flex min-h-[2.25rem] cursor-pointer items-center rounded-[0.5625rem] [border:0.09375rem_solid_var(--stackdiorama-border-2)] [background:var(--stackdiorama-surface)] px-[0.75rem] text-[0.8125rem] font-bold [color:var(--stackdiorama-text)] hover:[border-color:var(--stackdiorama-orange)]"
            >
              Custom
              <input
                type="color"
                aria-label="Pick a custom color"
                value={selected.toLowerCase()}
                disabled={disabled}
                className="absolute h-[0.0625rem] w-[0.0625rem] opacity-0"
                onChange={(event) => commit(event.target.value)}
              />
            </label>
          ) : null}
        </span>
      </div>
      {allowCustom ? (
        <div className="grid gap-[0.625rem]">
          <div
            ref={spectrumRef}
            role="slider"
            tabIndex={disabled ? -1 : 0}
            aria-label="Color spectrum, saturation and brightness"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(hsv.saturation * 100)}
            aria-valuetext={`${selected}, saturation ${Math.round(hsv.saturation * 100)} percent, brightness ${Math.round(hsv.value * 100)} percent`}
            aria-disabled={disabled || undefined}
            className="stackdiorama-color-picker__spectrum relative h-[10rem] w-full touch-none rounded-[0.5625rem] [border:0.0625rem_solid_var(--stackdiorama-border-2)] focus-visible:[outline:0.1875rem_solid_rgba(255,138,71,0.55)] focus-visible:[outline-offset:0.125rem]"
            style={{
              background: safeGradient(`linear-gradient(to top, #000000, transparent), linear-gradient(to right, #ffffff, hsl(${hue} 100% 50%))`),
              cursor: safeStyleValue(disabled ? "not-allowed" : "crosshair"),
              opacity: disabled ? 0.5 : undefined,
            }}
            onPointerDown={(event) => {
              if (disabled || (event.pointerType === "mouse" && event.button !== 0)) return;
              try { event.currentTarget.setPointerCapture(event.pointerId); } catch { /* released */ }
              pickSpectrum(event.clientX, event.clientY);
            }}
            onPointerMove={(event) => {
              if (event.buttons === 1) pickSpectrum(event.clientX, event.clientY);
            }}
            onKeyDown={(event) => {
              const step = event.shiftKey ? 0.1 : 0.01;
              let { saturation, value } = hsv;
              if (event.key === "ArrowRight") saturation = Math.min(1, saturation + step);
              else if (event.key === "ArrowLeft") saturation = Math.max(0, saturation - step);
              else if (event.key === "ArrowUp") value = Math.min(1, value + step);
              else if (event.key === "ArrowDown") value = Math.max(0, value - step);
              else if (event.key === "Home") saturation = 0;
              else if (event.key === "End") saturation = 1;
              else if (event.key === "PageUp") value = Math.min(1, value + 0.1);
              else if (event.key === "PageDown") value = Math.max(0, value - 0.1);
              else return;
              event.preventDefault();
              commit(hsvToHex({ hue, saturation, value }));
            }}
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute h-[1rem] w-[1rem] -translate-x-1/2 -translate-y-1/2 rounded-full [border:0.125rem_solid_#ffffff] [box-shadow:0_0_0_0.0625rem_rgba(0,0,0,0.45)]"
              style={{
                left: `${hsv.saturation * 100}%`,
                top: `${(1 - hsv.value) * 100}%`,
                background: safeBackground(selected),
              }}
            />
          </div>
          <input
            type="range"
            min={0}
            max={360}
            step={1}
            value={Math.round(hue)}
            disabled={disabled}
            aria-label="Hue"
            aria-valuetext={`${Math.round(hue)} degrees`}
            className="stackdiorama-color-picker__hue h-[0.75rem] w-full cursor-pointer appearance-none rounded-full disabled:cursor-not-allowed disabled:opacity-50"
            style={{
              background: "linear-gradient(to right, #ff0000, #ffff00, #00ff00, #00ffff, #0000ff, #ff00ff, #ff0000)",
            }}
            onChange={(event) => {
              const nextHue = Number(event.target.value);
              setHue(nextHue);
              commit(hsvToHex({ ...hsv, hue: nextHue }));
            }}
          />
        </div>
      ) : null}
      {allowCustom ? (
        <div className="flex flex-wrap items-center [gap:var(--stackdiorama-space-2)]">
          <label className={`${sizes.small} [color:var(--stackdiorama-muted)]`} htmlFor={hexId}>
            {customLabel}
          </label>
          <input
            id={hexId}
            type="text"
            value={hexText}
            disabled={disabled}
            placeholder={placeholder}
            autoComplete="off"
            spellCheck={false}
            aria-invalid={note ? true : undefined}
            aria-describedby={describedBy}
            className={`stackdiorama-color-picker__hex-input ${sizes.input} ${variantClasses[variant] ?? variantClasses.outline} [border-radius:var(--stackdiorama-radius-sm)] [font-family:var(--stackdiorama-font-mono)] [color:var(--stackdiorama-text)] outline-none placeholder:[color:var(--stackdiorama-faint)] focus-visible:[outline:0.125rem_solid_var(--stackdiorama-accent)] focus-visible:[outline-offset:0.0625rem] disabled:opacity-50${note ? " [border-color:var(--stackdiorama-danger)]" : ""}`}
            style={{ borderRadius: radiusValue }}
            onChange={(event) => {
              setHexText(event.target.value);
              setHexInvalid(false);
              const normalized = normalizeHex(event.target.value);
              if (normalized && event.target.value.trim().replace(/^#/, "").length === 6) {
                commit(normalized);
              }
            }}
            onBlur={commitHexText}
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                event.preventDefault();
                commitHexText();
              } else if (event.key === "Escape") {
                setHexText(selected);
                setHexInvalid(false);
              }
            }}
          />
        </div>
      ) : null}
      {name ? <input type="hidden" name={name} value={selected} disabled={disabled} /> : null}
      {hint && !note ? (
        <p className={`m-0 ${sizes.small} [color:var(--stackdiorama-muted)]`} id={hintId}>{hint}</p>
      ) : null}
      {note ? (
        <p className={`m-0 ${sizes.small} [color:var(--stackdiorama-danger)]`} id={errorId} role="alert">{note}</p>
      ) : null}
      {children}
    </div>
  );
}

export default ColorPicker;
