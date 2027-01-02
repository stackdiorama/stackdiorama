import { useEffect, useRef, useState } from "react";
import type { CSSProperties, HTMLAttributes, KeyboardEvent, PointerEvent, ReactNode } from "react";

import { AudioTrackBar, audioTrackBarStyleMeta, audioTrackBarStyles } from "./AudioTrackBar";
import type { AudioTrackBarStyle } from "./AudioTrackBar";
import { customStyle, optionalColor, safeBackground, safeGradient, safeStyleValue } from "./customize";

/** Native Space progress styles. */
export const progressBarStyles = [
  "default", "gradient", "thunder", "striped", "segmented", "dotted",
  "wave", "steps", "buffered", "indeterminate", "ring",
] as const;
export type ProgressBarStyle = (typeof progressBarStyles)[number];
export type ProgressBarVariant = ProgressBarStyle | AudioTrackBarStyle | "dot" | "cubic";
/** Old Space list-row description for every native progress style. */
export const progressBarStyleMeta: Record<ProgressBarStyle, string> = {
  default: "Solid coral",
  gradient: "Coral \u2192 orange \u2192 gold",
  thunder: "Lightning, beat-reactive",
  striped: "Animated diagonal",
  segmented: "Block segments",
  dotted: "Dot trail",
  wave: "Wave edge",
  steps: "Chapter steps",
  buffered: "Played + buffered",
  indeterminate: "Loading, unknown %",
  ring: "Circular ring",
};
/** Every ProgressBar variant: native progress styles plus all track styles. */
export const progressBarVariants = [...progressBarStyles, ...audioTrackBarStyles] as const;

export interface ProgressBarProps {
  /** Controlled value. Omit with defaultValue for uncontrolled seeking. */
  value?: number;
  defaultValue?: number;
  /** Maximum value; value and onSeek use this scale. Default 100. */
  max?: number;
  variant?: ProgressBarVariant;
  /** list renders the DOM bar, canvas renders the Space canvas preview. */
  mode?: "list" | "canvas";
  height?: number;
  color?: string;
  /** Space name for the primary color. */
  colorA?: string;
  secondaryColor?: string;
  /** Space name for the secondary color. */
  colorB?: string;
  trackColor?: string;
  /** Buffered position on the same scale as value (buffered variant). */
  bufferedValue?: number;
  /** Buffered fill color (buffered variant). Defaults to a tint of color. */
  bufferedColor?: string;
  disabled?: boolean;
  glow?: number;
  showLabels?: boolean;
  playing?: boolean;
  peaks?: number[];
  /** Live analyser: drives audio-style variants and thunder/wave canvas motion. */
  analyser?: AnalyserNode | null;
  /** Animate live analyser peaks while playing. Default true. */
  animated?: boolean;
  /** Envelope seed for audio-style variants when no peaks are supplied. */
  seed?: number;
  /** Beat energy 0 to 1 for audio-style variants. Defaults to the analyser beat. */
  energy?: number;
  /** Fired when live beat energy crosses the threshold upward. */
  onBeat?: (beat: number) => void;
  /** Drag with preview, release seeks. Default true; false is click-only. */
  draggable?: boolean;
  onSeek?: (value: number) => void;
  onChange?: (value: number) => void;
  /** Fires when a seek gesture starts, with the starting value. */
  onSeekStart?: (value: number) => void;
  /** Live drag preview value; onSeek commits on release. */
  onSeekPreview?: (value: number) => void;
  /** Fires when a seek gesture ends, with the final value. */
  onSeekEnd?: (value: number) => void;
  label?: string;
  background?: string;
  radius?: number | string;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
  attributes?: HTMLAttributes<HTMLElement> & Record<`data-${string}`, string | number | boolean | undefined>;
  gradient?: boolean;
  gradientFrom?: string;
  gradientTo?: string;
}

const legacy: Record<string, AudioTrackBarStyle> = { dot: "grey-dots", cubic: "rounded-bars" };
const nativeHeights: Partial<Record<ProgressBarStyle, number>> = { thunder: 14, dotted: 14, wave: 16, ring: 44 };

function clampPct(value: number, max: number) {
  if (!Number.isFinite(value) || max <= 0) return 0;
  return Math.min(100, Math.max(0, (value / max) * 100));
}

export function ProgressBar(props: ProgressBarProps) {
  const {
    value: valueProp, defaultValue = 0, max = 100, variant: variantProp = "default", mode: modeProp = "list", height, color, colorA,
    secondaryColor, colorB, trackColor, bufferedValue, bufferedColor, disabled = false, glow, showLabels = false,
    playing = false, peaks, analyser, animated, seed, energy, onBeat, draggable = true, onSeek, onChange, onSeekStart, onSeekPreview, onSeekEnd, label,
    background, radius, className = "", style, children, attributes,
    gradient, gradientFrom, gradientTo,
  } = props;
  /* Unknown variants/modes from plain JS fall back to the Space
     defaults instead of rendering an unstyled bar. */
  const variant: ProgressBarVariant =
    (progressBarVariants as readonly string[]).includes(variantProp)
      || variantProp in legacy ? variantProp : "default";
  const mode = modeProp === "canvas" ? "canvas" : "list";
  const safeMax = Number.isFinite(max) && max > 0 ? max : 100;
  const [internalValue, setInternalValue] = useState(defaultValue);
  const value = valueProp ?? internalValue;
  const pct = clampPct(value, safeMax);
  const [preview, setPreview] = useState<number | null>(null);
  const draggingRef = useRef(false);
  const dragPointerRef = useRef<number | null>(null);
  const previewRef = useRef<number | null>(null);
  const shownPct = preview ?? pct;
  const seekable = Boolean(onSeek || onChange || valueProp === undefined) && !disabled && variant !== "indeterminate";
  const primary = colorA ?? color;
  const secondary = colorB ?? secondaryColor;

  const seek = (nextPct: number) => {
    const next = (Math.min(100, Math.max(0, nextPct)) / 100) * safeMax;
    if (valueProp === undefined) setInternalValue(next);
    onSeek?.(next);
    onChange?.(next);
  };
  const pctFromPointer = (event: PointerEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    if (!rect.width) return 0;
    // Canvas mode draws its track inset by the same pad ProgressCanvas
    // uses, so map the pointer over the drawn track, not the full box;
    // otherwise clicking the knob at 0% would seek past the start.
    const pad = mode === "canvas" && variant !== "ring"
      ? Math.min(26, Math.max(14, rect.width * 0.05)) : 0;
    const span = Math.max(1, rect.width - pad * 2);
    return Math.min(100, Math.max(0, ((event.clientX - rect.left - pad) / span) * 100));
  };
  const toValue = (nextPct: number) => (Math.min(100, Math.max(0, nextPct)) / 100) * safeMax;
  const pointerHandlers = seekable ? {
    onPointerDown: (event: PointerEvent<HTMLElement>) => {
      attributes?.onPointerDown?.(event as PointerEvent<HTMLElement>);
      if (event.defaultPrevented || draggingRef.current || (event.pointerType === "mouse" && event.button !== 0)) return;
      const next = pctFromPointer(event);
      onSeekStart?.(toValue(pct));
      if (!draggable) { seek(next); onSeekEnd?.(toValue(next)); return; }
      try { event.currentTarget.setPointerCapture(event.pointerId); } catch { /* capture is best effort */ }
      draggingRef.current = true;
      dragPointerRef.current = event.pointerId;
      previewRef.current = next;
      setPreview(next);
      onSeekPreview?.(toValue(next));
    },
    onPointerMove: (event: PointerEvent<HTMLElement>) => {
      attributes?.onPointerMove?.(event as PointerEvent<HTMLElement>);
      if (!draggingRef.current || event.pointerId !== dragPointerRef.current) return;
      const next = pctFromPointer(event);
      previewRef.current = next;
      setPreview(next);
      onSeekPreview?.(toValue(next));
    },
    onPointerUp: (event: PointerEvent<HTMLElement>) => {
      attributes?.onPointerUp?.(event as PointerEvent<HTMLElement>);
      if (!draggingRef.current || event.pointerId !== dragPointerRef.current) return;
      draggingRef.current = false;
      dragPointerRef.current = null;
      previewRef.current = null;
      const next = pctFromPointer(event);
      seek(next);
      setPreview(null);
      onSeekEnd?.(toValue(next));
    },
    onPointerCancel: (event: PointerEvent<HTMLElement>) => {
      attributes?.onPointerCancel?.(event as PointerEvent<HTMLElement>);
      if (!draggingRef.current || event.pointerId !== dragPointerRef.current) return;
      if (previewRef.current !== null) onSeekEnd?.(toValue(previewRef.current));
      draggingRef.current = false;
      dragPointerRef.current = null;
      previewRef.current = null;
      setPreview(null);
    },
  } : {
    onPointerDown: attributes?.onPointerDown,
    onPointerMove: attributes?.onPointerMove,
    onPointerUp: attributes?.onPointerUp,
    onPointerCancel: attributes?.onPointerCancel,
  };
  const onKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    attributes?.onKeyDown?.(event as KeyboardEvent<HTMLElement>);
    if (!seekable || event.defaultPrevented) return;
    const step = event.shiftKey ? 10 : 1;
    let next: number | null = null;
    if (event.key === "ArrowRight" || event.key === "ArrowUp") next = pct + step;
    if (event.key === "ArrowLeft" || event.key === "ArrowDown") next = pct - step;
    if (event.key === "PageUp") next = pct + 10;
    if (event.key === "PageDown") next = pct - 10;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = 100;
    if (next === null) return;
    event.preventDefault();
    const clamped = Math.min(100, Math.max(0, next));
    onSeekStart?.(toValue(pct));
    onSeekPreview?.(toValue(clamped));
    seek(clamped);
    onSeekEnd?.(toValue(clamped));
  };
  const a11y = {
    role: seekable ? "slider" : "progressbar",
    "aria-label": attributes?.["aria-label"] ?? label ?? `${variant} progress`,
    "aria-valuemin": 0,
    "aria-valuemax": safeMax,
    // Indeterminate progress has no current value to announce.
    "aria-valuenow": variant === "indeterminate"
      ? undefined
      : Math.round((shownPct / 100) * safeMax),
    tabIndex: seekable ? 0 : undefined,
    "aria-disabled": disabled || undefined,
    onKeyDown,
  } as const;

  const isAudioStyle = (audioTrackBarStyles as readonly string[]).includes(variant) || variant in legacy;
  if (isAudioStyle) {
    const audioVariant = (legacy[variant] ?? variant) as AudioTrackBarStyle;
    const canvasMode = mode === "canvas";
    const boxHeight = height !== undefined && Number.isFinite(height) && height > 0
      ? height : canvasMode ? 150 : 44;
    const track = (
      <AudioTrackBar
        value={value} max={safeMax} variant={audioVariant}
        height={canvasMode ? Math.max(24, boxHeight - 48) : boxHeight}
        color={primary} secondaryColor={secondary} trackColor={trackColor}
        glow={glow} playing={playing} peaks={peaks}
        analyser={analyser} animated={animated} seed={seed} energy={energy} onBeat={onBeat}
        draggable={draggable} disabled={disabled} onSeek={(next) => { if (valueProp === undefined) setInternalValue(next); onSeek?.(next); }} onChange={(next) => { if (valueProp === undefined) setInternalValue(next); onChange?.(next); }}
        onSeekStart={onSeekStart} onSeekPreview={onSeekPreview} onSeekEnd={onSeekEnd} label={label}
        background={canvasMode ? undefined : background ?? "#05070A"}
        radius={canvasMode ? 0 : radius ?? 10}
        className={canvasMode ? "" : className} style={canvasMode ? undefined : style}
        attributes={attributes} gradient={gradient} gradientFrom={gradientFrom} gradientTo={gradientTo}
      >{children}</AudioTrackBar>
    );
    /* Canvas mode: the old Space drew the audio style inside a dark
       panel inset 18px from the 150px canvas, track inset 10px/24px. */
    const body = canvasMode ? (
      <div className={`stackdiorama-progress-audio-canvas ${className}`.trim()}
        style={{ position: "relative", height: `${boxHeight / 16}rem`, ...style }}>
        <div aria-hidden="true" style={{
          position: "absolute", left: 0, right: 0, top: "1.125rem",
          height: `${Math.max(24, boxHeight - 36) / 16}rem`,
          background: safeBackground(background ?? "#05070A"),
          borderRadius: typeof radius === "number"
            ? `${radius / 16}rem` : radius ?? "0.75rem",
        }} />
        <div style={{ position: "absolute", left: "0.625rem", right: "0.625rem", top: "1.5rem" }}>
          {track}
        </div>
      </div>
    ) : track;
    if (!showLabels) return body;
    const [metaLabel, metaDesc] = audioTrackBarStyleMeta[audioVariant];
    const number = audioTrackBarStyles.indexOf(audioVariant) + 1;
    return (
      <div className="stackdiorama-progress-row">
        <span className="stackdiorama-progress-row__name">
          {label ?? `${number} \u00b7 ${metaLabel}`}
          {label ? null : <small>{audioVariant} \u00b7 {metaDesc}</small>}
        </span>
        {body}
        <span className="stackdiorama-progress-row__val">{Math.round(shownPct)}%</span>
      </div>
    );
  }

  const native = (progressBarStyles as readonly string[]).includes(variant)
    ? variant as ProgressBarStyle : "default";
  if (mode === "canvas") {
    return (
      <ProgressCanvas
        variant={native} pct={shownPct} playing={playing} analyser={analyser}
        animated={animated} energy={energy} onBeat={onBeat}
        color={primary} secondary={secondary}
        bufferedPct={bufferedValue !== undefined ? clampPct(bufferedValue, safeMax) : undefined}
        bufferedColor={bufferedColor} trackColor={trackColor} height={height}
        background={background} radius={radius} gradient={gradient}
        gradientFrom={gradientFrom} gradientTo={gradientTo}
        className={className} style={style} attributes={attributes} a11y={a11y}
        pointerHandlers={pointerHandlers} seekable={seekable}
      >{children}</ProgressCanvas>
    );
  }

  const barHeight = height !== undefined && Number.isFinite(height) && height > 0
    ? height : nativeHeights[native] ?? 10;
  const fillStyle: CSSProperties = { width: `${shownPct}%` };
  if (native === "default" && primary) fillStyle.background = safeBackground(primary);
  if (native === "gradient") {
    fillStyle.background = safeBackground(gradient === false
      ? (background ?? primary ?? "var(--stackdiorama-coral)")
      : safeGradient(`linear-gradient(120deg, ${gradientFrom ?? primary ?? "#FF5A5F"}, ${secondary ?? "#FF8A47"} 55%, ${gradientTo ?? "#FFC145"})`));
  }
  if (native === "thunder" && (primary || secondary)) {
    fillStyle.background = safeBackground(gradient === false
      ? (primary ?? secondary)
      : safeGradient(`linear-gradient(90deg, ${primary ?? "#38BDF8"}, ${secondary ?? "#818CF8"})`));
  }
  if ((native === "segmented" || native === "dotted" || native === "wave" || native === "steps" || native === "striped" || native === "buffered" || native === "indeterminate") && (primary || secondary)) {
    /* Pattern fills read these variables; a backgroundColor would paint
       under the pattern and fill its transparent gaps. */
    const patternVars = fillStyle as Record<string, string>;
    const safePrimary = optionalColor(primary);
    if (safePrimary) patternVars["--stackdiorama-progress-color"] = safePrimary;
    const safeSecondary = optionalColor(secondary);
    if (safeSecondary) patternVars["--stackdiorama-progress-color-2"] = safeSecondary;
  }

  const bar = (
    <div
      {...attributes}
      {...a11y}
      {...pointerHandlers}
      className={`stackdiorama-progress stackdiorama-progress--${native} ${attributes?.className ?? ""} ${className}`.trim()}
      style={customStyle(
        {
          height: `${barHeight / 16}rem`,
          ...(native === "ring" ? { width: `${barHeight / 16}rem`, ["--stackdiorama-progress-p" as string]: shownPct } : {}),
          ...(trackColor && native !== "ring"
            ? { ["--stackdiorama-progress-track" as string]: safeBackground(trackColor) } : {}),
          ...(native === "ring" && (primary || trackColor) ? { background: safeGradient(`conic-gradient(${primary ?? "var(--stackdiorama-coral)"} calc(var(--stackdiorama-progress-p, 0) * 1%), ${trackColor ?? "var(--stackdiorama-surface-2)"} 0)`) } : {}),
          cursor: safeStyleValue(seekable ? "pointer" : undefined),
          touchAction: seekable && draggable ? "none" : undefined,
          ...attributes?.style,
        },
        { background: safeBackground(native === "gradient" ? undefined : background), radius: typeof radius === "number" ? (Number.isFinite(radius) ? `${radius / 16}rem` : undefined) : radius ?? "6.1875rem", gradient: native === "gradient" ? undefined : gradient, gradientFrom, gradientTo },
        style,
      )}
      data-draggable={draggable || undefined} data-disabled={disabled || undefined}
    >
      {native === "buffered" && (
        <span className="stackdiorama-progress__buf" style={{ width: `${Math.max(shownPct, bufferedValue !== undefined ? clampPct(bufferedValue, safeMax) : shownPct)}%`, ...(bufferedColor ? { background: safeBackground(bufferedColor) } : primary ? { background: safeBackground(`color-mix(in srgb, ${primary} 28%, transparent)`) } : null) }} />
      )}
      <i style={fillStyle} />
      {children}
    </div>
  );

  if (!showLabels) return bar;
  return (
    <div className="stackdiorama-progress-row">
      <span className="stackdiorama-progress-row__name">
        {label ?? native}
        {label ? null : <small>{progressBarStyleMeta[native]}</small>}
      </span>
      {bar}
      <span className="stackdiorama-progress-row__val">{Math.round(shownPct)}%</span>
    </div>
  );
}

export function Progress(props: ProgressBarProps) { return <ProgressBar {...props} />; }

/* Canvas mode: port of the Space drawProgressCanvas (150px box, DPR backing,
   IntersectionObserver + visibility pause, only a visible canvas draws). */
function ProgressCanvas({ variant, pct, playing, analyser, animated, energy, onBeat, color, secondary, bufferedPct, bufferedColor, trackColor, height, background, radius, gradient, gradientFrom, gradientTo, className, style, attributes, a11y, pointerHandlers, seekable, children }: {
  variant: ProgressBarStyle; pct: number; playing: boolean;
  analyser?: AnalyserNode | null; animated?: boolean;
  energy?: number; onBeat?: (beat: number) => void;
  color?: string; secondary?: string;
  bufferedPct?: number; bufferedColor?: string; trackColor?: string; height?: number;
  background?: string; radius?: number | string; gradient?: boolean;
  gradientFrom?: string; gradientTo?: string;
  className: string; style?: CSSProperties;
  attributes?: ProgressBarProps["attributes"]; a11y: Record<string, unknown>;
  pointerHandlers: Record<string, unknown>; seekable: boolean; children?: ReactNode;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  const state = useRef({ pct, playing, analyser, animated, energy, onBeat, variant, color: optionalColor(color), secondary, bufferedPct, bufferedColor, trackColor, background: safeBackground(background), gradient, gradientFrom, gradientTo });
  state.current = { pct, playing, analyser, animated, energy, onBeat, variant, color: optionalColor(color), secondary, bufferedPct, bufferedColor, trackColor, background: safeBackground(background), gradient, gradientFrom, gradientTo };
  /* Beat state survives effect restarts on pct/color changes, so the
     rolling bass average never resets mid-track. */
  const beatRef = useRef({ analyser: null as AnalyserNode | null, bassAvg: 0, beat: 0, prev: 0,
    freq: null as Uint8Array<ArrayBuffer> | null, time: null as Uint8Array<ArrayBuffer> | null });

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    let raf = 0;
    let visible = true;
    const draw = () => {
      const { pct: p, playing: isPlaying, analyser, animated, energy, onBeat, variant: v, color: c, secondary: c2, bufferedPct: buf, bufferedColor, trackColor, background, gradient, gradientFrom, gradientTo } = state.current;
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const bw = Math.round(rect.width * dpr);
      const bh = Math.round(rect.height * dpr);
      if (canvas.width !== bw || canvas.height !== bh) {
        canvas.width = bw;
        canvas.height = bh;
      }
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const W = rect.width, H = rect.height;
      const theme = canvas.closest("[data-theme]")?.getAttribute("data-theme");
      const dark = theme === "dark"
        || (!theme && window.matchMedia("(prefers-color-scheme: dark)").matches);
      const resolve = (value: string | undefined) => {
        if (!value) return value;
        const match = /^var\(\s*(--[\w-]+)\s*(?:,([\s\S]*))?\)$/.exec(value.trim());
        if (!match) return value;
        return getComputedStyle(canvas).getPropertyValue(match[1]).trim()
          || (match[2]?.trim() ?? value);
      };
      const rc = resolve(c); const rc2 = resolve(c2);
      const rFrom = resolve(gradientFrom); const rTo = resolve(gradientTo);
      const rBuf = resolve(bufferedColor); const rBg = resolve(background);
      const trackCol = resolve(trackColor) ?? (dark ? "#3A4049" : "#E3E6EB");
      const inkCol = dark ? "#F2F4F7" : "#20242C";
      const knobCol = dark ? "#1D2129" : "#FFFFFF";
      const pad = Math.min(26, Math.max(14, W * 0.05)), x0 = pad, x1 = W - pad, y = H / 2, w = x1 - x0, px = x0 + (w * p) / 100;
      /* Thunder/wave move with the real beat only: a live analyser while
         playing. Indeterminate/striped are loading motion, not a beat.
         Everything else holds one exact static frame. */
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const liveBeat = !reduced && isPlaying && animated !== false
        && (Boolean(analyser) || Number.isFinite(energy))
        && (v === "thunder" || v === "wave");
      const now = !reduced && (liveBeat || v === "indeterminate" || v === "striped")
        ? performance.now() : 0;
      let beat = Number.isFinite(energy)
        ? Math.max(0, Math.min(1, energy as number)) : 0;
      if (liveBeat && analyser && !Number.isFinite(energy)
        && analyser.context.state === "running") {
        try {
          const bs = beatRef.current;
          if (bs.analyser !== analyser) {
            bs.analyser = analyser; bs.bassAvg = 0; bs.beat = 0; bs.prev = 0;
          }
          if (!bs.freq || bs.freq.length !== analyser.frequencyBinCount) {
            bs.freq = new Uint8Array(analyser.frequencyBinCount);
          }
          if (!bs.time || bs.time.length !== analyser.fftSize) {
            bs.time = new Uint8Array(analyser.fftSize);
          }
          analyser.getByteFrequencyData(bs.freq);
          analyser.getByteTimeDomainData(bs.time);
          const binHz = analyser.context.sampleRate / analyser.fftSize;
          const b0 = Math.max(1, Math.floor(30 / binHz));
          const b1 = Math.min(bs.freq.length - 1, Math.ceil(160 / binHz));
          let sum = 0;
          for (let i = b0; i <= b1; i += 1) sum += bs.freq[i];
          const bass = sum / (b1 - b0 + 1) / 255;
          let sq = 0;
          for (let i = 0; i < bs.time.length; i += 1) {
            const d = (bs.time[i] - 128) / 128;
            sq += d * d;
          }
          const rms = Math.sqrt(sq / bs.time.length);
          const onset = bass - bs.bassAvg;
          bs.bassAvg += (bass - bs.bassAvg) * 0.06;
          const hit = Math.max(0, Math.min(1, onset * 3.2 + rms * 0.55));
          bs.beat = Math.max(hit, bs.beat * 0.86);
          beat = Math.min(1, bs.beat * 1.2);
          if (beat >= 0.6 && bs.prev < 0.6) {
            try { onBeat?.(beat); } catch { /* consumer error must not kill the frame */ }
          }
          bs.prev = beat;
        } catch { beat = 0; }
      }
      if (!isPlaying) beat = 0;
      ctx.clearRect(0, 0, W, H);
      ctx.lineCap = "round"; ctx.lineJoin = "round";
      /* An invalid consumer color must not throw out of addColorStop
         and kill the frame; fall back to the Space preset stop. */
      const stop = (g: CanvasGradient, offset: number, col: string, fallback: string) => {
        try { g.addColorStop(offset, col); } catch { g.addColorStop(offset, fallback); }
      };
      const grad = ctx.createLinearGradient(x0, 0, x1, 0);
      stop(grad, 0, rFrom ?? rc ?? "#FF5A5F", "#FF5A5F");
      stop(grad, 0.55, rc2 ?? "#FF8A47", "#FF8A47");
      stop(grad, 1, rTo ?? "#FFC145", "#FFC145");
      const fill: string | CanvasGradient = v === "gradient" && gradient !== false
        ? grad
        : gradient
          ? grad
          : (rc ?? rFrom ?? "#FF5A5F");
      const rr = (x: number, yy: number, ww: number, hh: number, r: number) => {
        ctx.beginPath();
        if (ctx.roundRect) ctx.roundRect(x, yy, ww, hh, Math.min(r, ww / 2, hh / 2));
        else ctx.rect(x, yy, ww, hh);
      };
      const trackLine = (h: number, col: string) => { ctx.fillStyle = col; rr(x0, y - h / 2, w, h, h / 2); ctx.fill(); };
      const fillLine = (h: number, fill: string | CanvasGradient) => {
        if (px <= x0) return;
        ctx.fillStyle = fill; rr(x0, y - h / 2, Math.max(h, px - x0), h, h / 2); ctx.fill();
      };
      if (v === "thunder") {
        const pts: [number, number][] = [];
        for (let i = 0; i <= 64; i++) {
          const seed = Math.sin(i * 127.1 + Math.floor(now / 90) * 311.7) * 43758.5453;
          const jitter = (seed - Math.floor(seed) - 0.5) * (7 + beat * 43);
          pts.push([x0 + (w * i) / 64, y + jitter * (liveBeat ? 1 : 0.35)]);
        }
        ctx.strokeStyle = trackCol; ctx.lineWidth = 3; ctx.beginPath();
        pts.forEach((pt, i) => (i === 0 ? ctx.moveTo(pt[0], pt[1]) : ctx.lineTo(pt[0], pt[1])));
        ctx.stroke();
        const tg = ctx.createLinearGradient(x0, 0, x1, 0);
        stop(tg, 0, rc ?? (isPlaying ? "#38BDF8" : "#FF8A47"), isPlaying ? "#38BDF8" : "#FF8A47");
        stop(tg, 1, rc2 ?? (isPlaying ? "#818CF8" : "#FFC145"), isPlaying ? "#818CF8" : "#FFC145");
        ctx.strokeStyle = gradient === false ? (rc ?? rc2 ?? (isPlaying ? "#38BDF8" : "#FF8A47")) : tg;
        ctx.lineWidth = 5; ctx.beginPath();
        let drawn = false;
        pts.forEach((pt) => { if (pt[0] <= px) { if (!drawn) { ctx.moveTo(pt[0], pt[1]); drawn = true; } else ctx.lineTo(pt[0], pt[1]); } });
        if (drawn) ctx.lineTo(px, y);
        ctx.stroke();
        ctx.fillStyle = isPlaying ? "#BAE6FD" : "#FFC145";
        ctx.beginPath();
        ctx.moveTo(px + 3, y - 27); ctx.lineTo(px - 10, y + 3); ctx.lineTo(px - 1, y + 3);
        ctx.lineTo(px - 5, y + 27); ctx.lineTo(px + 11, y - 5); ctx.lineTo(px + 2, y - 5);
        ctx.closePath(); ctx.fill();
      } else if (v === "ring") {
        const r = Math.max(0, Math.min(58, H / 2 - 12)), cx = W / 2;
        if (r > 0) {
          ctx.strokeStyle = trackCol; ctx.lineWidth = 11;
          ctx.beginPath(); ctx.arc(cx, y, r, 0, Math.PI * 2); ctx.stroke();
          ctx.strokeStyle = fill; ctx.beginPath();
          ctx.arc(cx, y, r, -Math.PI / 2, -Math.PI / 2 + (Math.PI * 2 * p) / 100); ctx.stroke();
        }
        ctx.fillStyle = inkCol;
        ctx.font = "700 26px 'Stackdio Sans','Plus Jakarta Sans','Noto Sans JP',sans-serif";
        ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.fillText(`${Math.round(p)}%`, cx, y);
      } else if (v === "segmented" || v === "steps") {
        const seg = v === "steps" ? 10 : W < 420 ? 24 : 36, sw = w / seg;
        for (let si = 0; si < seg; si++) {
          ctx.fillStyle = ((si + 0.5) / seg) * 100 <= p ? fill : trackCol;
          rr(x0 + si * sw + 1.5, y - 11, Math.max(2, sw - 3), 22, 4); ctx.fill();
        }
      } else if (v === "dotted") {
        const dots = Math.max(18, Math.min(44, Math.round(w / 22)));
        for (let di = 0; di < dots; di++) {
          const lit = (di / (dots - 1)) * 100 <= p;
          ctx.fillStyle = lit ? (rc ?? "#FF8A47") : trackCol;
          ctx.beginPath(); ctx.arc(x0 + (di / (dots - 1)) * w, y, lit ? 7 : 5, 0, Math.PI * 2); ctx.fill();
        }
      } else if (v === "wave") {
        trackLine(7, trackCol);
        ctx.strokeStyle = fill; ctx.lineWidth = 7; ctx.beginPath();
        for (let wi = 0; wi <= 80; wi++) {
          const wx = x0 + (w * wi) / 80;
          if (wx > px) break;
          const wy = y + Math.sin(wi * 0.55 + now / 180) * (6 + beat * 16);
          if (wi === 0) ctx.moveTo(wx, wy); else ctx.lineTo(wx, wy);
        }
        ctx.stroke();
      } else if (v === "striped") {
        trackLine(20, trackCol);
        ctx.save(); rr(x0, y - 10, Math.max(0, px - x0), 20, 10); ctx.clip();
        for (let sx = x0 - 26; sx < px + 26; sx += 26) {
          ctx.fillStyle = gradient === false ? (rc ?? "#FF5A5F")
            : ((sx / 26) | 0) % 2 ? (rc2 ?? "#FF8A47") : (rc ?? "#FF5A5F");
          const off = (now / 28) % 26;
          ctx.beginPath();
          ctx.moveTo(sx + off, y + 12); ctx.lineTo(sx + 13 + off, y - 12);
          ctx.lineTo(sx + 26 + off, y - 12); ctx.lineTo(sx + 13 + off, y + 12);
          ctx.closePath(); ctx.fill();
        }
        ctx.restore();
      } else if (v === "indeterminate") {
        trackLine(14, trackCol);
        const span = w * 0.34, off = ((now / 1400) % 1) * (w + span) - span;
        ctx.fillStyle = fill;
        rr(Math.max(x0, x0 + off), y - 7, Math.min(span, x1 - Math.max(x0, x0 + off)), 14, 7); ctx.fill();
      } else if (v === "buffered") {
        trackLine(14, trackCol);
        ctx.fillStyle = rBuf ?? "rgba(27,156,136,.4)";
        rr(x0, y - 7, (w * Math.max(p, buf ?? p)) / 100, 14, 7); ctx.fill();
        fillLine(14, rc ?? "#1B9C88");
      } else {
        trackLine(14, trackCol);
        fillLine(14, v === "gradient" && gradient !== false ? grad : (rBg ?? rc ?? "#FF5A5F"));
        ctx.fillStyle = rc ?? "#FF5A5F"; ctx.beginPath(); ctx.arc(px, y, 11, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = knobCol; ctx.lineWidth = 3.5; ctx.stroke();
      }
    };
    const moving = () => {
      const s = state.current;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
      if (s.variant === "indeterminate" || s.variant === "striped") return true;
      return s.playing && s.animated !== false
        && (Boolean(s.analyser) || Number.isFinite(s.energy))
        && (s.variant === "thunder" || s.variant === "wave");
    };
    const loop = () => {
      raf = 0;
      if (!visible || document.hidden || !document.hasFocus() || !moving()) return;
      draw();
      raf = requestAnimationFrame(loop);
    };
    const wake = () => {
      draw();
      if (!raf && visible && !document.hidden && document.hasFocus() && moving()) {
        raf = requestAnimationFrame(loop);
      }
    };
    const observer = typeof IntersectionObserver !== "undefined"
      ? new IntersectionObserver((entries) => {
          visible = entries[0]?.isIntersecting ?? true;
          if (visible) wake();
        })
      : null;
    observer?.observe(canvas);
    const resize = typeof window.ResizeObserver === "undefined"
      ? null : new window.ResizeObserver(() => wake());
    resize?.observe(canvas);
    const scheme = window.matchMedia("(prefers-color-scheme: dark)");
    scheme.addEventListener?.("change", wake);
    document.addEventListener("visibilitychange", wake);
    window.addEventListener("focus", wake);
    wake();
    return () => {
      cancelAnimationFrame(raf); observer?.disconnect(); resize?.disconnect();
      scheme.removeEventListener?.("change", wake);
      document.removeEventListener("visibilitychange", wake);
      window.removeEventListener("focus", wake);
    };
  }, [pct, playing, variant, analyser, animated, color, secondary,
    bufferedPct, bufferedColor, trackColor, background, gradient,
    gradientFrom, gradientTo, height]);

  return (
    <canvas
      ref={ref}
      {...attributes}
      {...a11y}
      {...pointerHandlers}
      data-variant={variant}
      className={`stackdiorama-progress-canvas stackdiorama-progress-canvas--${variant} ${attributes?.className ?? ""} ${className}`.trim()}
      style={customStyle({ width: "100%", height: height !== undefined && Number.isFinite(height) && height > 0 ? `${height / 16}rem` : "9.375rem", display: "block", cursor: safeStyleValue(seekable ? "pointer" : undefined), touchAction: seekable ? "none" : undefined, ...attributes?.style }, { background: safeBackground(background), radius: typeof radius === "number" ? (Number.isFinite(radius) ? `${radius / 16}rem` : undefined) : radius }, style)}
    >{children}</canvas>
  );
}

export default ProgressBar;
