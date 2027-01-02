import { useId, useRef, useState } from "react";
import type { CSSProperties, HTMLAttributes, MouseEventHandler, ReactNode } from "react";
import { customStyle, optionalColor, safeBackground, safeGradient, safeStyleValue } from "./customize";

export interface EqPreset {
  name: string;
  /** Gain per band in decibels, one entry per band. */
  values: number[];
}

export type EqSlidersVariant = "default" | "card" | "outline";
export type EqSlidersSize = "sm" | "md" | "lg";

export interface EqSlidersProps {
  /** Gain per band in decibels (controlled). */
  value?: number[];
  /** Initial gain per band in decibels (uncontrolled). */
  defaultValue?: number[];
  /** Band labels, low to high. Defaults to five common frequencies. */
  bands?: string[];
  /** Preset profiles offered as buttons. Defaults to common listening profiles. */
  presets?: EqPreset[];
  /** Active preset name (controlled). */
  preset?: string;
  /** Initial active preset name (uncontrolled). */
  defaultPreset?: string;
  /** Minimum gain in decibels. */
  min?: number;
  /** Maximum gain in decibels. */
  max?: number;
  step?: number;
  disabled?: boolean;
  showValues?: boolean;
  showPresets?: boolean;
  showBandLabels?: boolean;
  /** Visible heading above the presets; also names the group for assistive tech. */
  label?: string;
  /** Optional icon shown before the label, or on its own above the presets. */
  icon?: ReactNode;
  /** Formats a gain for the value readout and aria-valuetext. Defaults to "+3 dB" style. */
  formatValue?: (value: number) => string;
  /** "card" adds a surface, border and padding; "outline" adds border and padding only. */
  variant?: EqSlidersVariant;
  /** Scales slider height, preset buttons and text. Defaults to "md". */
  size?: EqSlidersSize;
  /** Called with the next gains and the preset name, or "Custom" after a manual change. */
  onChange?: (value: number[], preset: string) => void;
  /** Called when one band moves, with its index, gain, all gains and its label. */
  onBandChange?: (index: number, value: number, values: number[], band: string) => void;
  /** Called when an adjustment ends (pointer up, key up, blur) and after a preset is picked. */
  onChangeEnd?: (value: number[], preset: string) => void;
  onPresetChange?: (preset: string, value: number[]) => void;
  onClick?: MouseEventHandler<HTMLDivElement>;
  /** Accent for the sliders and the active preset; also sets the root text color. */
  color?: string;
  background?: string;
  gradient?: boolean;
  gradientFrom?: string;
  gradientTo?: string;
  radius?: number | string;
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
  attributes?: HTMLAttributes<HTMLElement> & Record<`data-${string}`, string | number | boolean | undefined>;
}

export const defaultEqBands = ["60 Hz", "250 Hz", "1 kHz", "4 kHz", "12 kHz"];

export const defaultEqPresets: EqPreset[] = [
  { name: "Flat", values: [0, 0, 0, 0, 0] },
  { name: "Bass boost", values: [8, 5, 0, -1, 0] },
  { name: "Vocal", values: [-2, 1, 5, 4, 1] },
  { name: "Rock", values: [5, 2, -1, 3, 6] },
];

const sizes = {
  sm: { sliderHeight: "6rem", presetFont: "0.75rem", presetPadding: "0.3125rem 0.6875rem", textFont: "0.6875rem", gap: "0.5rem", padding: "0.75rem" },
  md: { sliderHeight: "8.75rem", presetFont: "0.8125rem", presetPadding: "0.4375rem 0.875rem", textFont: "0.75rem", gap: "0.75rem", padding: "1rem" },
  lg: { sliderHeight: "11.25rem", presetFont: "0.875rem", presetPadding: "0.5625rem 1.0625rem", textFont: "0.8125rem", gap: "1rem", padding: "1.25rem" },
};

function formatDb(value: number): string {
  const rounded = Math.round(value * 10) / 10;
  return `${rounded > 0 ? "+" : ""}${rounded} dB`;
}

export function EqSliders(props: EqSlidersProps) {
  const {
    value, defaultValue, bands = defaultEqBands, presets = defaultEqPresets,
    preset, defaultPreset = "Flat", min = -12, max = 12, step = 0.1,
    disabled = false, showValues = true, showPresets = true, showBandLabels = true,
    label, icon, formatValue, variant = "default", size = "md",
    onChange, onBandChange, onChangeEnd, onPresetChange, onClick, color, background,
    gradient, gradientFrom, gradientTo, radius, children, className = "", style, attributes,
  } = props;
  const baseId = useId();
  const [innerValue, setInnerValue] = useState<number[]>(
    () => defaultValue ?? presets.find((item) => item.name === defaultPreset)?.values ?? bands.map(() => 0),
  );
  const [innerPreset, setInnerPreset] = useState(defaultPreset);
  const dirtyRef = useRef(false);
  const [preview, setPreview] = useState<number[] | null>(null);
  const pendingRef = useRef<{ values: number[]; preset: string } | null>(null);
  const clamp = (gain: number) =>
    Number.isFinite(gain) ? Math.min(max, Math.max(min, gain)) : 0;
  const gains = bands.map((_, index) => clamp((preview ?? value ?? innerValue)[index] ?? 0));
  const activePreset = preset ?? innerPreset;
  const dims = sizes[size];
  const format = formatValue ?? formatDb;
  // Native range thumbs cannot take a gradient, so they use the first stop.
  const accent = color ?? (gradient ? gradientFrom : undefined);
  const activeBackground = gradient
    ? safeGradient(`linear-gradient(135deg, ${gradientFrom ?? color ?? "var(--stackdiorama-coral)"}, ${gradientTo ?? "var(--stackdiorama-orange)"})`)
    : (accent ?? "var(--stackdiorama-coral)");

  const apply = (next: number[], name: string) => {
    dirtyRef.current = true;
    setPreview(next);
    pendingRef.current = { values: next, preset: name };
    if (value === undefined) setInnerValue(next);
    if (preset === undefined) setInnerPreset(name);
    onChange?.(next, name);
  };

  const setBand = (index: number, gain: number) => {
    dirtyRef.current = true;
    const next = gains.slice();
    next[index] = clamp(gain);
    const match = presets.find((item) =>
      bands.every((_, i) => clamp(item.values[i] ?? 0) === next[i]));
    apply(next, match ? match.name : "Custom");
    onBandChange?.(index, next[index], next, bands[index]);
  };

  const applyPreset = (item: EqPreset) => {
    const next = bands.map((_, index) => clamp(item.values[index] ?? 0));
    apply(next, item.name);
    onPresetChange?.(item.name, next);
    endChange();
  };

  const endChange = () => {
    const pending = pendingRef.current;
    setPreview(null);
    if (!dirtyRef.current || !pending) return;
    dirtyRef.current = false;
    pendingRef.current = null;
    onChangeEnd?.(pending.values, pending.preset);
  };

  return (
    <div
      {...attributes}
      role={label ? "group" : attributes?.role}
      aria-labelledby={label ? `${baseId}-label` : attributes?.["aria-labelledby"]}
      data-variant={variant}
      data-size={size}
      onClick={(event) => { attributes?.onClick?.(event); onClick?.(event); }}
      className={`stackdiorama-eq-sliders stackdiorama-eq-sliders--${variant} stackdiorama-eq-sliders--${size}${disabled ? " stackdiorama-eq-sliders--disabled" : ""} [font-family:var(--stackdiorama-font)] [color:var(--stackdiorama-text)] ${className} ${attributes?.className ?? ""}`.trim()}
      style={customStyle(
        {
          background: safeBackground(variant === "card" ? "var(--stackdiorama-surface)" : undefined),
          color: optionalColor(color),
          border: safeStyleValue(variant === "default" ? undefined : "1px solid var(--stackdiorama-border)"),
          borderRadius: radius ?? (variant === "default" ? undefined : "1rem"),
          padding: variant === "default" ? undefined : dims.padding,
          ...attributes?.style,
        },
        { color: optionalColor(color), background: safeBackground(background), gradient, gradientFrom, gradientTo, radius },
        style,
      )}
    >
      {label || icon ? (
        <div className="stackdiorama-eq-sliders__header flex items-center gap-[0.5rem] [margin-bottom:0.75rem]">
          {icon ? <span className="stackdiorama-eq-sliders__icon inline-flex items-center">{icon}</span> : null}
          {label ? <span id={`${baseId}-label`} className="[font-size:0.875rem] font-bold">{label}</span> : null}
        </div>
      ) : null}
      {showPresets && presets.length > 0 ? (
        <div className="stackdiorama-eq-sliders__presets flex flex-wrap gap-[0.5rem] [margin-bottom:1rem]" role="group" aria-label="Equalizer presets">
          {presets.map((item, presetIndex) => {
            const active = item.name === activePreset;
            return (
              <button
                key={`${item.name}-${presetIndex}`}
                type="button"
                disabled={disabled}
                aria-pressed={active}
                onClick={() => applyPreset(item)}
                className="stackdiorama-eq-sliders__preset [font:inherit] font-semibold rounded-full cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
                style={{
                  fontSize: dims.presetFont,
                  padding: dims.presetPadding,
                  border: safeStyleValue(`1px solid ${active ? (accent ?? "var(--stackdiorama-coral)") : "var(--stackdiorama-border)"}`),
                  background: safeBackground(active ? activeBackground : "var(--stackdiorama-surface)"),
                  color: optionalColor(active ? "var(--stackdiorama-on-coral, #fff)" : "var(--stackdiorama-text)"),
                }}
              >
                {item.name}
              </button>
            );
          })}
          {activePreset === "Custom" ? (
            <span className="inline-flex items-center font-semibold [color:var(--stackdiorama-muted)] px-[0.375rem]" style={{ fontSize: dims.presetFont }}>Custom</span>
          ) : null}
        </div>
      ) : null}
      <div className="stackdiorama-eq-sliders__bands flex items-stretch justify-between" style={{ gap: dims.gap }}>
        {bands.map((band, index) => (
          <div key={`${band}-${index}`} className="stackdiorama-eq-sliders__band flex flex-col items-center gap-[0.5rem] flex-1 min-w-0">
            {showValues ? (
              <output
                htmlFor={`${baseId}-band-${index}`}
                className="font-semibold [font-variant-numeric:tabular-nums] [color:var(--stackdiorama-muted)] whitespace-nowrap"
                style={{ fontSize: dims.textFont }}
                aria-hidden="true"
              >
                {format(gains[index])}
              </output>
            ) : null}
            <input
              id={`${baseId}-band-${index}`}
              type="range"
              className="stackdiorama-eq-sliders__slider [accent-color:var(--stackdiorama-coral)] [touch-action:none] cursor-pointer disabled:cursor-not-allowed"
              style={{ writingMode: "vertical-lr", direction: "rtl", height: dims.sliderHeight, width: "1.75rem", accentColor: optionalColor(accent), touchAction: "none" }}
              min={min}
              max={max}
              step={step}
              value={gains[index]}
              disabled={disabled}
              aria-label={`${band} gain`}
              aria-valuetext={format(gains[index])}
              onChange={(event) => setBand(index, Number(event.target.value))}
              onPointerUp={endChange}
              onPointerCancel={endChange}
              onKeyUp={(event) => {
                if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End", "PageUp", "PageDown"]
                  .includes(event.key)) endChange();
              }}
              onBlur={endChange}
            />
            {showBandLabels ? (
              <span className="[color:var(--stackdiorama-muted)] whitespace-nowrap" style={{ fontSize: dims.textFont }}>{band}</span>
            ) : null}
          </div>
        ))}
      </div>
      {children}
    </div>
  );
}

export default EqSliders;
