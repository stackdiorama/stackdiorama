import { useEffect, useRef, useState } from "react";
import type { CSSProperties, HTMLAttributes, KeyboardEvent, MouseEvent, PointerEvent, ReactNode } from "react";

import { customStyle, optionalColor, safeBackground } from "./customize";

export const audioTrackBarStyles = [
  "standard", "particle-blue", "lightning", "laser", "plasma", "neon", "particle-green",
  "gold-spark", "cyan-glass", "neon-pink", "white-electric",
  "rainbow-particle", "laser-scan", "fire-ember", "ice-crystal",
  "galaxy-particle", "thin-line", "grey-dots", "rounded-bars",
  "hairline-ticks", "mono-particle",
] as const;
export type AudioTrackBarStyle = (typeof audioTrackBarStyles)[number];
/** Old Space picker label and description for every track style. */
export const audioTrackBarStyleMeta: Record<AudioTrackBarStyle, [string, string]> = {
  standard: ["Standard Waveform", "default tall rounded bars, grey with coral progress"],
  "particle-blue": ["Blue Particle", "dotted particle columns"],
  lightning: ["Lightning", "real branching bolt"],
  laser: ["Laser", "sharp red laser spikes"],
  plasma: ["Plasma", "purple plasma smoke"],
  neon: ["Neon", "orange neon tube wave"],
  "particle-green": ["Green Particle", "dense green particles"],
  "gold-spark": ["Gold Spark", "gold spark columns"],
  "cyan-glass": ["Cyan Glass", "glass tube bars"],
  "neon-pink": ["Pink Neon", "pink neon wave line"],
  "white-electric": ["White Electric", "white bolt over bars"],
  "rainbow-particle": ["Rainbow Particle", "rainbow particle band"],
  "laser-scan": ["Laser Scanning", "blue scan lines + playhead"],
  "fire-ember": ["Fire Ember", "flame columns + embers"],
  "ice-crystal": ["Ice Crystal", "faceted crystal shards"],
  "galaxy-particle": ["Galaxy Particle", "nebula stars + dust"],
  "thin-line": ["Thin White Line", "minimalist \u00b7 low-CPU"],
  "grey-dots": ["Grey Dots", "minimalist \u00b7 low-CPU"],
  "rounded-bars": ["Blue Rounded Bars", "minimalist \u00b7 low-CPU"],
  "hairline-ticks": ["Hairline Beat Ticks", "minimalist \u00b7 low-CPU"],
  "mono-particle": ["Monochrome Particle", "minimalist \u00b7 low-CPU"],
};
/** Pre-Space names kept as aliases. */
export type AudioTrackBarLegacyStyle =
  | "default" | "waveform" | "standard-waveform"
  | "particle" | "green-particle" | "pink-neon" | "laser-scanning"
  | "minimal-line" | "minimal-dots" | "minimal-bars" | "minimal-hairline" | "minimal-particle";
const legacyStyles: Record<AudioTrackBarLegacyStyle, AudioTrackBarStyle> = {
  default: "standard", waveform: "standard", "standard-waveform": "standard",
  particle: "particle-blue", "green-particle": "particle-green",
  "pink-neon": "neon-pink", "laser-scanning": "laser-scan",
  "minimal-line": "thin-line", "minimal-dots": "grey-dots",
  "minimal-bars": "rounded-bars", "minimal-hairline": "hairline-ticks",
  "minimal-particle": "mono-particle",
};
export function normalizeAudioTrackBarStyle(
  style: AudioTrackBarStyle | AudioTrackBarLegacyStyle | undefined,
): AudioTrackBarStyle {
  if (!style) return "standard";
  const legacy = (legacyStyles as Record<string, AudioTrackBarStyle>)[style];
  if (legacy) return legacy;
  /* Unknown runtime values fall back instead of crashing the preset lookup. */
  return (audioTrackBarStyles as readonly string[]).includes(style)
    ? style as AudioTrackBarStyle : "standard";
}

export interface AudioTrackBarProps {
  /** Played position from 0 to 100. */
  value: number;
  /** Maximum value; value and onSeek use this scale. Default 100. */
  max?: number;
  /** Visual style. The same style works tall as a waveform or short as progress. */
  variant?: AudioTrackBarStyle | AudioTrackBarLegacyStyle;
  styleName?: AudioTrackBarStyle | AudioTrackBarLegacyStyle;
  /** Height in pixels. Tall for waveform bars, short for a progress track. Wins over size. */
  height?: number;
  /** Preset height: sm 28 (progress track), md 56 (default), lg 96 (waveform). */
  size?: "sm" | "md" | "lg";
  /** Canvas width. Defaults to the full width of its container. */
  width?: number | string;
  color?: string;
  /** Space name for the primary color. */
  colorA?: string;
  secondaryColor?: string;
  /** Space name for the secondary color. */
  colorB?: string;
  /** Glow intensity multiplier, 0 to 2. Default 1. */
  glow?: number;
  /** Animate live analyser peaks while playing. Static peaks never move. Default true; reduced-motion always wins. */
  animated?: boolean;
  /** Explicit real-beat animation switch. Requires a live analyser; never synthesizes motion. */
  beatAnimated?: boolean;
  /** Show position labels under the bar. */
  showLabels?: boolean;
  /** Live analyser; its frequency data drives the peaks. */
  analyser?: AnalyserNode | null;
  trackColor?: string;
  /** Backdrop behind the canvas. The gradient props paint the played bar, not this. */
  background?: string;
  radius?: number | string;
  playing?: boolean;
  /** Waveform peaks or analyser levels from 0 to 1. */
  peaks?: number[];
  /** Envelope seed when no peaks are supplied. One seed per track. */
  seed?: number;
  /** Beat energy 0 to 1. Defaults to the live analyser beat while playing. */
  energy?: number;
  /** Beat energy at which onBeat fires on a rising edge. Default 0.6. */
  beatThreshold?: number;
  /** Fired when live beat energy crosses beatThreshold upward. */
  onBeat?: (beat: number) => void;
  levels?: number[];
  /** Drag or tap to seek. Enabled by default; false is click-only seeking. */
  draggable?: boolean;
  /** Display only: no seeking, clicking, or keyboard focus. */
  disabled?: boolean;
  onClick?: (event: MouseEvent<HTMLCanvasElement>) => void;
  onSeek?: (value: number) => void;
  onChange?: (value: number) => void;
  /** Fires when a seek gesture starts (pointer down or keyboard seek), with the starting value. */
  onSeekStart?: (value: number) => void;
  /** Live drag preview value; onSeek commits on release. */
  onSeekPreview?: (value: number) => void;
  /** Fires when a seek gesture ends (pointer up/cancel or keyboard seek), with the final value. */
  onSeekEnd?: (value: number) => void;
  label?: string;
  /** Fallback content rendered inside the canvas element. */
  children?: ReactNode;
  attributes?: HTMLAttributes<HTMLElement> & Record<`data-${string}`, string | number | boolean | undefined>;
  className?: string;
  style?: CSSProperties;
  /** Played-bar gradient on (default) or off for a solid color. Does not paint the background. */
  gradient?: boolean;
  /** Played-bar gradient start. Defaults to color/colorA, then the variant preset. */
  gradientFrom?: string;
  /** Played-bar gradient end. Defaults to secondaryColor/colorB, then the variant preset. */
  gradientTo?: string;
}

const presets: Record<AudioTrackBarStyle, [string, string]> = {
  standard: ["#FF5A5F", "#FF5A5F"],
  "particle-blue": ["#38BDF8", "#2563EB"], lightning: ["#7DD3FC", "#2563EB"],
  laser: ["#FF2A2A", "#FF7A59"], plasma: ["#C084FC", "#7C3AED"],
  neon: ["#FF8A1E", "#FFC145"], "particle-green": ["#4ADE80", "#16A34A"],
  "gold-spark": ["#FFC145", "#F59E0B"], "cyan-glass": ["#22D3EE", "#0891B2"],
  "neon-pink": ["#FF2E88", "#FF7AB6"], "white-electric": ["#FFFFFF", "#BAE6FD"],
  "rainbow-particle": ["#FF2E88", "#2563EB"], "laser-scan": ["#38BDF8", "#2563EB"],
  "fire-ember": ["#FF7A1A", "#DC2626"], "ice-crystal": ["#7DD3FC", "#2563EB"],
  "galaxy-particle": ["#C084FC", "#38BDF8"], "thin-line": ["#FFFFFF", "#C7CEDA"],
  "grey-dots": ["#E7EBF0", "#98A0AC"], "rounded-bars": ["#2E9BFF", "#2563EB"],
  "hairline-ticks": ["#FFFFFF", "#C7CEDA"], "mono-particle": ["#FFFFFF", "#98A0AC"],
};
const minimal = new Set<AudioTrackBarStyle>([
  "standard", "thin-line", "grey-dots", "rounded-bars", "hairline-ticks", "mono-particle",
]);

function hexRgb(hex: string): [number, number, number] | null {
  const value = hex.trim();
  const short = /^#([0-9a-f]{3})$/i.exec(value);
  if (short) {
    return [...short[1]].map((digit) => parseInt(digit + digit, 16)) as
      [number, number, number];
  }
  const match = /^#([0-9a-f]{6})$/i.exec(value);
  if (match) {
    const n = parseInt(match[1], 16);
    return [n >> 16 & 255, n >> 8 & 255, n & 255];
  }
  const rgb = /^rgba?\(\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})(?:\s*,\s*[\d.]+)?\s*\)$/i
    .exec(value);
  if (!rgb) return null;
  return [Number(rgb[1]), Number(rgb[2]), Number(rgb[3])]
    .map((channel) => Math.max(0, Math.min(255, channel))) as
    [number, number, number];
}
function mix(a: string, b: string, t: number, alpha: number): string {
  const A = hexRgb(a);
  const B = hexRgb(b);
  if (!A || !B) return t < 0.5 ? a : b;
  return `rgba(${A.map((v, i) => Math.round(v + (B[i] - v) * t)).join(",")},${alpha})`;
}
function rand(n: number): number {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}
/* Space waveform envelope: seeded bars, neighbour-smoothed, so every
   track keeps its own shape and a static frame never reshuffles. */
const ampCache = new Map<number, number[]>();
function seededAmp(seed: number): number[] {
  const hit = ampCache.get(seed);
  if (hit) return hit;
  const raw: number[] = [];
  let x = (seed + 3) * 37 + 11;
  for (let i = 0; i < 128; i++) {
    x = (x * 9301 + 49297) % 233280;
    raw.push(18 + (x / 233280) * 82);
  }
  const out = raw.map((v, i) => {
    const smooth = (raw[Math.max(0, i - 1)] + v * 2 + raw[Math.min(127, i + 1)]) / 4;
    return 0.16 + Math.pow(smooth / 100, 1.25) * 0.84;
  });
  if (ampCache.size > 64) ampCache.clear();
  ampCache.set(seed, out);
  return out;
}

interface BeatState {
  analyser: AnalyserNode;
  bassAvg: number;
  beat: number;
  prevBeat: number;
  freq: Uint8Array<ArrayBuffer> | null;
  time: Uint8Array<ArrayBuffer> | null;
}
const analyserCache = new WeakMap<HTMLCanvasElement, BeatState>();

/* Beat energy from the real analyser only: bass onset over its rolling
   average plus time-domain RMS, decaying between hits. */
function analyserEnergy(
  canvas: HTMLCanvasElement,
  props: AudioTrackBarProps,
): number {
  const node = props.analyser;
  if (!node || !props.playing || node.context.state !== "running") return 0;
  let state = analyserCache.get(canvas)?.analyser === props.analyser
    ? analyserCache.get(canvas) : undefined;
  if (!state) {
    state = { analyser: node, bassAvg: 0, beat: 0, prevBeat: 0, freq: null, time: null };
    analyserCache.set(canvas, state);
  }
  try {
    if (!state.freq || state.freq.length !== node.frequencyBinCount) {
      state.freq = new Uint8Array(node.frequencyBinCount);
    }
    if (!state.time || state.time.length !== node.fftSize) {
      state.time = new Uint8Array(node.fftSize);
    }
    node.getByteFrequencyData(state.freq);
    node.getByteTimeDomainData(state.time);
    const binHz = node.context.sampleRate / node.fftSize;
    const b0 = Math.max(1, Math.floor(30 / binHz));
    const b1 = Math.min(state.freq.length - 1, Math.ceil(160 / binHz));
    let bsum = 0;
    for (let i = b0; i <= b1; i++) bsum += state.freq[i];
    const bass = bsum / (b1 - b0 + 1) / 255;
    let sq = 0;
    for (let i = 0; i < state.time.length; i++) {
      const d = (state.time[i] - 128) / 128;
      sq += d * d;
    }
    const rms = Math.sqrt(sq / state.time.length);
    const onset = bass - state.bassAvg;
    state.bassAvg += (bass - state.bassAvg) * 0.06;
    const hit = Math.max(0, Math.min(1, onset * 3.2 + rms * 0.55));
    state.beat = Math.max(hit, state.beat * 0.86);
    const energy = Math.min(1, state.beat * 1.2);
    const threshold = Number.isFinite(props.beatThreshold)
      ? Math.max(0, Math.min(1, props.beatThreshold as number)) : 0.6;
    if (energy >= threshold && state.prevBeat < threshold) props.onBeat?.(energy);
    state.prevBeat = energy;
    return energy;
  } catch {
    /* A closed or detached analyser must not kill the frame loop. */
    return 0;
  }
}

function draw(canvas: HTMLCanvasElement, props: Required<Pick<AudioTrackBarProps,
  "value" | "height" | "playing">> & AudioTrackBarProps & { variant: AudioTrackBarStyle },
  timeMs: number, live: boolean) {
  const rect = canvas.getBoundingClientRect();
  const W = rect.width;
  const H = rect.height || props.height;
  if (W < 8 || H < 1) return;
  const dpr = Math.min(window.devicePixelRatio || 1, W < 640 ? 1.5 : 2);
  const bw = Math.round(W * dpr);
  const bh = Math.round(H * dpr);
  if (canvas.width !== bw) canvas.width = bw;
  if (canvas.height !== bh) canvas.height = bh;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const id = props.variant;
  const [preset, preset2] = presets[id];
  // White presets are drawn for a dark player surface. On a light
  // surface (explicit light theme, or no dark preference) they would
  // vanish, so the preset alone falls back to slate; any explicit
  // color or backdrop keeps the exact Space white.
  /* A transparent background paints no backdrop, so it must not
     suppress the light-surface fallback below: Player passes
     background="transparent" by default. */
  const hasBackdrop = Boolean(props.background)
    && props.background?.trim().toLowerCase() !== "transparent";
  const themed = canvas.closest("[data-theme]");
  let darkSurface = themed
    ? themed.getAttribute("data-theme") === "dark"
    : window.matchMedia("(prefers-color-scheme: dark)").matches;
  if (!themed && !hasBackdrop) {
    /* A dark stage card (the Space track stage) keeps white presets
       exact even without a theme attribute or background prop. */
    let node: HTMLElement | null = canvas.parentElement;
    for (let depth = 0; node && depth < 6; depth++, node = node.parentElement) {
      const bg = getComputedStyle(node).backgroundColor;
      const parts = /rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/.exec(bg);
      if (!parts || (parts[4] !== undefined && Number(parts[4]) < 0.5)) continue;
      const lum = (0.2126 * Number(parts[1]) + 0.7152 * Number(parts[2])
        + 0.0722 * Number(parts[3])) / 255;
      darkSurface = lum < 0.35;
      break;
    }
  }
  const lightFallback =
    !darkSurface && !hasBackdrop && !props.colorA && !props.color &&
    (preset === "#FFFFFF" || preset === "#E7EBF0");
  const lightPreset = lightFallback ? "#475569" : preset;
  /* Canvas cannot paint CSS variables: token colors resolve against
     the canvas so addColorStop never throws on var(--token). */
  const resolve = (value: string | undefined): string | undefined => {
    if (!value) return value;
    const match = /^var\(\s*(--[\w-]+)\s*(?:,([\s\S]*))?\)$/.exec(value.trim());
    if (!match) return value;
    return getComputedStyle(canvas).getPropertyValue(match[1]).trim()
      || (match[2]?.trim() ?? value);
  };
  const a = resolve(props.gradientFrom ?? props.colorA ?? props.color) ?? lightPreset;
  const b = props.gradient === false
    ? a
    : resolve(props.gradientTo ?? props.colorB ?? props.secondaryColor) ?? preset2;
  const trackColor = resolve(props.trackColor);
  const custom = props.gradient === false || Boolean(
    props.gradientFrom || props.gradientTo || props.colorA || props.color ||
    props.colorB || props.secondaryColor,
  );
  const glow = Number.isFinite(props.glow)
    ? Math.max(0, Math.min(2, props.glow as number)) : 1;
  /* Frozen phase 1.4 unless a live analyser is playing: the Space
     static frame, never a reshuffle on resize or seek. */
  const t = live ? timeMs / 1000 : 1.4;
  const energy = Number.isFinite(props.energy)
    ? Math.max(0, Math.min(1, props.energy as number))
    : analyserEnergy(canvas, props);
  const seed = Number.isFinite(props.seed) ? Math.floor(props.seed as number) : 0;
  const supplied = props.peaks ?? props.levels;
  const amp = supplied && supplied.length
    ? supplied.map((v) => Number.isFinite(v) ? Math.max(0, Math.min(1, v)) : 0)
    : seededAmp(seed);
  const ampAt = (x: number) => {
    const pos = Math.max(0, Math.min(1, x)) * (amp.length - 1);
    const lo = Math.floor(pos);
    const hi = Math.min(amp.length - 1, lo + 1);
    return amp[lo] + (amp[hi] - amp[lo]) * (pos - lo);
  };
  const stop = (gradient: CanvasGradient, offset: number, color: string) => {
    try { gradient.addColorStop(offset, color); }
    catch { gradient.addColorStop(offset, preset); }
  };
  const cy = H / 2;
  const pct = Math.max(0, Math.min(100, props.value)) / 100;
  const px = W * pct;
  const boost = 1 + energy * (id === "standard" ? 0.38 : 0.22);
  ctx.clearRect(0, 0, W, H);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  const col = (x: number, alpha: number, lit: boolean): string => {
    if (!lit) {
      if (id === "standard") return trackColor ?? `rgba(104,116,134,${alpha})`;
      return trackColor ?? `rgba(120,132,150,${alpha * 0.55})`;
    }
    if (id === "rainbow-particle" && !custom) {
      return `hsla(${Math.round(320 - x * 320)},100%,62%,${alpha})`;
    }
    if (id === "galaxy-particle" && !custom) {
      const stops = ["#F472B6", "#C084FC", "#818CF8", "#38BDF8"];
      const seg = Math.min(2, Math.floor(x * 3));
      return mix(stops[seg], stops[seg + 1], x * 3 - seg, alpha);
    }
    return mix(a, b, x, alpha);
  };
  const glowOn = (lit: boolean, blur: number) => {
    if (lit && !minimal.has(id) && H > 36) {
      ctx.shadowBlur = blur * glow;
      ctx.shadowColor = col(0.35, 0.9, true);
    } else ctx.shadowBlur = 0;
  };
  const waveY = (x: number, freq: number, phase: number, scale: number) =>
    cy + Math.sin(x * freq + phase) * ampAt(x) * (H / 2 - 3) * scale * boost;
  const strokeWave = (lit: boolean, freq: number, phase: number, scale: number,
    width: number, alpha: number, smooth: boolean) => {
    glowOn(lit, 10);
    ctx.strokeStyle = col(0.4, alpha, lit);
    ctx.lineWidth = width;
    ctx.beginPath();
    const steps = Math.max(48, Math.min(220, Math.round(W / 4)));
    for (let i = 0; i <= steps; i++) {
      const x = i / steps;
      const y = waveY(x, freq, phase, scale);
      if (i === 0) ctx.moveTo(x * W, y);
      else if (smooth) {
        const px2 = (i - 1) / steps;
        const py = waveY(px2, freq, phase, scale);
        ctx.quadraticCurveTo(px2 * W, py, ((px2 + x) / 2) * W, (py + y) / 2);
      } else ctx.lineTo(x * W, y);
    }
    ctx.stroke();
    ctx.shadowBlur = 0;
  };
  const dotColumns = (lit: boolean, cols: number, dotR: number, alpha: number, dust: boolean) => {
    glowOn(lit, 7);
    for (let i = 0; i < cols; i++) {
      const x = (i + 0.5) / cols;
      const env = ampAt(x) * boost;
      const rows = Math.max(1, Math.round(env * (H / 2 - 4) / (dotR * 2.35)));
      for (let r = -rows; r <= rows; r++) {
        const tw = 0.72 + 0.28 * Math.sin(t * 2.4 + i * 1.7 + r * 2.3);
        ctx.fillStyle = col(x, alpha * (r === 0 ? 1 : 0.88) * tw, lit);
        ctx.beginPath();
        ctx.arc(x * W, cy + r * dotR * 2.35, dotR * (r === 0 ? 1.25 : 1), 0, Math.PI * 2);
        ctx.fill();
      }
      if (dust && lit) {
        for (let d = 0; d < 3; d++) {
          const rr = rand(i * 17 + d * 131 + seed);
          ctx.fillStyle = col(x, 0.35 + rr * 0.5, true);
          ctx.beginPath();
          ctx.arc(x * W + (rr - 0.5) * 10,
            cy + (rand(i * 29 + d * 57) - 0.5) * H * 0.96, 0.7 + rr * 1.3, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }
    ctx.shadowBlur = 0;
  };
  const bars = (lit: boolean, cols: number, widthFn: (bw: number) => number,
    alpha: number, glass: boolean) => {
    glowOn(lit, glass ? 12 : 6);
    const bw2 = W / cols;
    for (let i = 0; i < cols; i++) {
      const x = (i + 0.5) / cols;
      const env = ampAt(x) * boost;
      const h = Math.max(3, env * (H - 6));
      const w = widthFn(bw2);
      const bx = x * W - w / 2;
      const by = glass ? H - 3 - h : cy - h / 2;
      if (glass && lit) {
        const g = ctx.createLinearGradient(bx, by, bx + w, by);
        stop(g, 0, col(x, 0.35, true));
        stop(g, 0.35, col(x, 0.95, true));
        stop(g, 0.55, "rgba(255,255,255,0.95)");
        stop(g, 1, col(x, 0.55, true));
        ctx.fillStyle = g;
      } else ctx.fillStyle = col(x, alpha, lit);
      ctx.beginPath();
      if (ctx.roundRect) ctx.roundRect(bx, by, w, h, Math.min(w / 2, 5));
      else ctx.rect(bx, by, w, h);
      ctx.fill();
      if (glass && lit) {
        ctx.shadowBlur = 0;
        ctx.fillStyle = "rgba(255,255,255,0.55)";
        ctx.fillRect(bx + w * 0.22, by + 3, Math.max(1, w * 0.18), Math.max(2, h - 7));
        glowOn(lit, 12);
      }
    }
    ctx.shadowBlur = 0;
  };
  const bolt = (lit: boolean, width: number, alpha: number, jitterSeed: number) => {
    const steps = Math.max(36, Math.min(110, Math.round(W / 9)));
    const pts: Array<[number, number]> = [];
    for (let i = 0; i <= steps; i++) {
      const x = i / steps;
      const env = ampAt(x);
      const j = (rand(i * 13 + jitterSeed) - 0.5) * (H * 0.62) * env * boost;
      const wave = Math.sin(x * 22 + t * 1.5) * env * H * 0.16;
      pts.push([x * W, cy + j + wave]);
    }
    glowOn(lit, 13);
    const trace = () => {
      ctx.beginPath();
      pts.forEach((p, i) => i === 0 ? ctx.moveTo(p[0], p[1]) : ctx.lineTo(p[0], p[1]));
    };
    ctx.strokeStyle = col(0.25, alpha * 0.55, lit);
    ctx.lineWidth = width * 2.6;
    trace();
    ctx.stroke();
    ctx.strokeStyle = lit && !lightFallback
      ? "rgba(255,255,255,0.98)" : col(0.3, alpha, lit);
    ctx.lineWidth = width;
    trace();
    ctx.stroke();
    ctx.lineWidth = Math.max(0.7, width * 0.45);
    for (let bi = 2; bi < steps - 2; bi += 2) {
      if (rand(bi * 41 + jitterSeed) < 0.42) continue;
      const bp = pts[bi];
      const dir = rand(bi * 7 + jitterSeed) > 0.5 ? 1 : -1;
      const len = (8 + rand(bi * 19 + jitterSeed) * H * 0.42) * boost;
      ctx.strokeStyle = col(bi / steps, alpha * 0.75, lit);
      ctx.beginPath();
      ctx.moveTo(bp[0], bp[1]);
      let bx = bp[0];
      let by = bp[1];
      for (let s2 = 1; s2 <= 3; s2++) {
        bx += (rand(bi * 23 + s2 * 7 + jitterSeed) - 0.25) * 14;
        by += dir * len / 3;
        ctx.lineTo(bx, by);
      }
      ctx.stroke();
      if (rand(bi * 31 + jitterSeed) > 0.55) {
        ctx.beginPath();
        ctx.moveTo(bx, by);
        ctx.lineTo(bx + (rand(bi * 37) - 0.5) * 18, by + dir * len * 0.35);
        ctx.stroke();
      }
    }
    ctx.shadowBlur = 0;
  };
  const particles = (lit: boolean, count: number, spread: number,
    alpha: number, size: number, drift: boolean) => {
    glowOn(lit, 6);
    for (let i = 0; i < count; i++) {
      const r1 = rand(i * 3.7 + seed * 91);
      const r2 = rand(i * 9.1 + seed * 57);
      const r3 = rand(i * 5.3 + seed * 31);
      const x = r1;
      const env = ampAt(x);
      let y = cy + (r2 - 0.5) * 2 * env * (H / 2 - 3) * spread;
      if (drift) y += Math.sin(t * 1.6 + i) * 2.2;
      const tw = 0.55 + 0.45 * Math.sin(t * 3 + i * 2.1);
      ctx.fillStyle = col(x, alpha * tw * (0.35 + r3 * 0.65), lit);
      ctx.beginPath();
      ctx.arc(x * W, y, 0.6 + r3 * size, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.shadowBlur = 0;
  };
  const pass = (lit: boolean) => {
    if (id === "standard") {
      /* Old Space default: tall rounded waveform bars. Grey ahead of
         the playhead, solid coral behind it. Height follows the real
         analyser beat through boost; without an analyser it is static. */
      bars(lit, Math.round(Math.min(72, Math.max(28, W / 14))),
        (bw2) => Math.max(3, Math.min(8, bw2 * 0.55)), lit ? 1 : 0.82, false);
    } else if (id === "particle-blue") {
      dotColumns(lit, Math.round(Math.min(110, Math.max(44, W / 9))),
        Math.max(1.1, Math.min(2, H / 42)), 0.95, true);
    } else if (id === "lightning") {
      bolt(lit, Math.max(1.4, H / 34), 0.95, Math.floor(t * 11) * 17 + seed * 101);
    } else if (id === "laser") {
      glowOn(lit, 11);
      ctx.strokeStyle = col(0.3, 0.5, lit);
      ctx.lineWidth = 4.5;
      ctx.beginPath();
      const steps = Math.max(70, Math.min(200, Math.round(W / 5)));
      for (let i = 0; i <= steps; i++) {
        const x = i / steps;
        const env = ampAt(x);
        const spike = (i % 2 ? 1 : -1) * Math.pow(rand(i * 3 + seed), 1.6) * env * (H / 2 - 3) * boost;
        const y = cy + spike * (0.35 + 0.65 * Math.abs(Math.sin(x * 40)));
        if (i === 0) ctx.moveTo(x * W, y);
        else ctx.lineTo(x * W, y);
      }
      ctx.stroke();
      ctx.strokeStyle = lit ? "rgba(255,235,235,0.98)" : col(0.3, 0.85, lit);
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.shadowBlur = 0;
      ctx.strokeStyle = col(0.4, lit ? 0.8 : 0.4, lit);
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(0, cy);
      ctx.lineTo(W, cy);
      ctx.stroke();
    } else if (id === "plasma") {
      for (let s = 0; s < 7; s++) {
        strokeWave(lit, 9 + s * 2.2, s * 1.37 + t * 0.7, 0.55 + s * 0.11,
          Math.max(2, H * (0.16 - s * 0.016)), lit ? 0.16 + (s === 3 ? 0.34 : 0) : 0.14, true);
      }
      strokeWave(lit, 11, t * 0.7, 0.82, 1.6, lit ? 0.9 : 0.5, true);
    } else if (id === "neon") {
      strokeWave(lit, 34, t * 2.2, 0.78, Math.max(5, H * 0.11), lit ? 0.32 : 0.5, true);
      strokeWave(lit, 34, t * 2.2, 0.78, Math.max(2.6, H * 0.055), lit ? 0.95 : 0.75, true);
      if (lit) strokeWave(true, 34, t * 2.2, 0.78, 1.4, 0.95, true);
    } else if (id === "particle-green") {
      dotColumns(lit, Math.round(Math.min(120, Math.max(48, W / 8))),
        Math.max(1, Math.min(1.8, H / 46)), 0.95, true);
      if (lit) particles(true, Math.round(W / 7), 1.25, 0.5, 1.1, true);
    } else if (id === "gold-spark") {
      const cols = Math.round(Math.min(130, Math.max(52, W / 7.5)));
      glowOn(lit, 9);
      for (let gi = 0; gi < cols; gi++) {
        const gx = (gi + 0.5) / cols;
        const gh = Math.max(2, ampAt(gx) * boost * (H - 8));
        ctx.fillStyle = col(gx, lit ? 0.9 : 0.45, lit);
        ctx.fillRect(gx * W - 0.8, cy - gh / 2, 1.6, gh);
        for (let gd = 0; gd < 3; gd++) {
          const gr = rand(gi * 13 + gd * 71 + seed);
          ctx.fillStyle = col(gx, lit ? 0.35 + gr * 0.6 : 0.25, lit);
          ctx.beginPath();
          ctx.arc(gx * W + (gr - 0.5) * 8,
            cy + (rand(gi * 17 + gd * 43) - 0.5) * gh * 1.25, 0.6 + gr * 1.4, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.shadowBlur = 0;
      if (lit) {
        ctx.strokeStyle = "rgba(255,240,200,0.95)";
        ctx.lineWidth = 1.1;
        for (let si = 0; si < 16; si++) {
          const sx = rand(si * 47 + seed) * W;
          const sy = cy + (rand(si * 59 + seed) - 0.5) * H * 0.8;
          const sr = 2.5 + rand(si * 67) * 4.5 * (0.7 + 0.3 * Math.sin(t * 4 + si));
          ctx.beginPath();
          ctx.moveTo(sx - sr, sy);
          ctx.lineTo(sx + sr, sy);
          ctx.moveTo(sx, sy - sr);
          ctx.lineTo(sx, sy + sr);
          ctx.stroke();
        }
      }
    } else if (id === "cyan-glass") {
      bars(lit, Math.round(Math.min(64, Math.max(30, W / 15))),
        (bw2) => Math.max(3, bw2 * 0.58), 0.9, true);
    } else if (id === "neon-pink") {
      strokeWave(lit, 46, t * 2.6, 0.85, Math.max(4, H * 0.075), lit ? 0.35 : 0.5, true);
      strokeWave(lit, 46, t * 2.6, 0.85, Math.max(1.8, H * 0.034), lit ? 0.98 : 0.8, true);
      if (lit) strokeWave(true, 46, t * 2.6, 0.85, 1, 0.9, true);
    } else if (id === "white-electric") {
      bars(lit, Math.round(Math.min(72, Math.max(34, W / 13))),
        (bw2) => Math.max(2.5, bw2 * 0.5), lit ? 0.4 : 0.65, false);
      bolt(lit, Math.max(1.2, H / 40), 0.95, Math.floor(t * 9) * 23 + seed * 77);
      glowOn(lit, 10);
      ctx.strokeStyle = lit && !lightFallback
        ? "rgba(255,255,255,0.95)" : col(0.4, lit ? 0.95 : 0.5, lit);
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, cy);
      ctx.lineTo(W, cy);
      ctx.stroke();
      ctx.shadowBlur = 0;
    } else if (id === "rainbow-particle") {
      dotColumns(lit, Math.round(Math.min(120, Math.max(48, W / 8))),
        Math.max(1, Math.min(1.9, H / 44)), 0.95, true);
      if (lit) {
        const g2 = ctx.createLinearGradient(0, 0, W, 0);
        if (custom) {
          stop(g2, 0, mix(a, b, 0, 0.75));
          stop(g2, 1, mix(a, b, 1, 0.75));
        } else {
          for (let hs = 0; hs <= 6; hs++) {
            stop(g2, hs / 6, `hsla(${320 - hs * 53},100%,65%,0.75)`);
          }
        }
        glowOn(true, 12);
        ctx.strokeStyle = g2;
        ctx.lineWidth = Math.max(2, H * 0.045);
        ctx.beginPath();
        ctx.moveTo(0, cy);
        ctx.lineTo(W, cy);
        ctx.stroke();
        ctx.shadowBlur = 0;
      }
    } else if (id === "laser-scan") {
      const cols = Math.round(Math.min(96, Math.max(44, W / 10)));
      glowOn(lit, 8);
      for (let li = 0; li < cols; li++) {
        const lx = (li + 0.5) / cols;
        const lh = Math.max(2, ampAt(lx) * boost * (H - 8));
        ctx.strokeStyle = col(lx, lit ? 0.95 : 0.55, lit);
        ctx.lineWidth = lit ? 1.7 : 2.6;
        ctx.beginPath();
        ctx.moveTo(lx * W, cy - lh / 2);
        ctx.lineTo(lx * W, cy + lh / 2);
        ctx.stroke();
      }
      ctx.strokeStyle = col(0.4, lit ? 0.95 : 0.45, lit);
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(0, cy);
      ctx.lineTo(W, cy);
      ctx.stroke();
      ctx.shadowBlur = 0;
    } else if (id === "fire-ember") {
      const cols = Math.round(Math.min(110, Math.max(46, W / 8.5)));
      glowOn(lit, 11);
      for (let fi = 0; fi < cols; fi++) {
        const fx = (fi + 0.5) / cols;
        const fh = Math.max(2, ampAt(fx) * boost * (H - 6));
        const fg = ctx.createLinearGradient(0, cy - fh / 2, 0, cy + fh / 2);
        if (lit) {
          stop(fg, 0, col(fx, 0.25, true));
          stop(fg, 0.5, "rgba(255,214,120,0.98)");
          stop(fg, 1, col(fx, 0.35, true));
        } else if (trackColor) {
          stop(fg, 0, trackColor);
          stop(fg, 1, trackColor);
        } else {
          stop(fg, 0, "rgba(120,90,80,0.25)");
          stop(fg, 0.5, "rgba(150,110,90,0.45)");
          stop(fg, 1, "rgba(120,90,80,0.25)");
        }
        ctx.fillStyle = fg;
        ctx.fillRect(fx * W - 1, cy - fh / 2, 2, fh);
      }
      ctx.shadowBlur = 0;
      const embers = Math.round(W / (lit ? 6 : 9));
      for (let ei = 0; ei < embers; ei++) {
        const er1 = rand(ei * 3.3 + seed);
        const er2 = rand(ei * 7.9 + seed);
        const rise = lit ? (er2 + t * 0.07 * (0.5 + er1)) % 1 : er2;
        const ex = er1 * W;
        const ey = cy + (0.5 - rise) * H * 0.92 * ampAt(er1);
        ctx.fillStyle = lit ? col(er1, 0.25 + 0.7 * (1 - rise), true) : "rgba(140,120,110,0.35)";
        ctx.beginPath();
        ctx.arc(ex, ey, 0.6 + er1 * 1.5, 0, Math.PI * 2);
        ctx.fill();
      }
      if (lit) {
        glowOn(true, 13);
        ctx.strokeStyle = "rgba(255,226,150,0.95)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(0, cy);
        ctx.lineTo(W, cy);
        ctx.stroke();
        ctx.shadowBlur = 0;
      }
    } else if (id === "ice-crystal") {
      const cols = Math.round(Math.min(58, Math.max(28, W / 16)));
      glowOn(lit, 10);
      const bw2 = W / cols;
      for (let ci = 0; ci < cols; ci++) {
        const cx2 = (ci + 0.5) / cols;
        const ch = Math.max(5, ampAt(cx2) * boost * (H - 4));
        const cw = Math.max(3, bw2 * 0.62);
        const top = cy - ch / 2;
        const bot = cy + ch / 2;
        const tip = Math.min(9, ch * 0.22);
        ctx.fillStyle = col(cx2, lit ? 0.55 : 0.4, lit);
        ctx.beginPath();
        ctx.moveTo(cx2 * W, top);
        ctx.lineTo(cx2 * W - cw / 2, top + tip);
        ctx.lineTo(cx2 * W - cw / 2, bot - tip);
        ctx.lineTo(cx2 * W, bot);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = col(cx2, lit ? 0.92 : 0.55, lit);
        ctx.beginPath();
        ctx.moveTo(cx2 * W, top);
        ctx.lineTo(cx2 * W + cw / 2, top + tip);
        ctx.lineTo(cx2 * W + cw / 2, bot - tip);
        ctx.lineTo(cx2 * W, bot);
        ctx.closePath();
        ctx.fill();
        if (lit) {
          ctx.strokeStyle = "rgba(255,255,255,0.85)";
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(cx2 * W, top + 2);
          ctx.lineTo(cx2 * W, bot - 2);
          ctx.stroke();
        }
      }
      ctx.shadowBlur = 0;
    } else if (id === "galaxy-particle") {
      if (lit) {
        for (let ni = 0; ni < 9; ni++) {
          const nx = (ni + 0.5) / 9 * W;
          const ny = cy + Math.sin(ni * 1.8) * H * 0.14;
          const nr = H * (0.34 + rand(ni * 13 + seed) * 0.3);
          const ng = ctx.createRadialGradient(nx, ny, 0, nx, ny, nr);
          stop(ng, 0, col(ni / 9, 0.34, true));
          stop(ng, 1, col(ni / 9, 0, true));
          ctx.fillStyle = ng;
          ctx.beginPath();
          ctx.arc(nx, ny, nr, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      bars(lit, Math.round(Math.min(56, Math.max(28, W / 17))),
        (bw2) => Math.max(2, bw2 * 0.34), lit ? 0.28 : 0.4, false);
      particles(lit, Math.round(W / (lit ? 2.6 : 4.5)), 1.15, lit ? 0.95 : 0.5, 1.5, true);
      if (lit) {
        ctx.strokeStyle = "rgba(255,255,255,0.95)";
        ctx.lineWidth = 1.1;
        for (let gi = 0; gi < 14; gi++) {
          const gx = rand(gi * 53 + seed) * W;
          const gy = cy + (rand(gi * 61 + seed) - 0.5) * H * 0.85;
          const gr = 2 + rand(gi * 71) * 4 * (0.7 + 0.3 * Math.sin(t * 3.4 + gi * 1.7));
          ctx.beginPath();
          ctx.moveTo(gx - gr, gy);
          ctx.lineTo(gx + gr, gy);
          ctx.moveTo(gx, gy - gr);
          ctx.lineTo(gx, gy + gr);
          ctx.stroke();
        }
      }
    } else if (id === "thin-line") {
      strokeWave(lit, 26, t * 1.4, 0.72, 1.3, lit ? 0.98 : 0.55, true);
      strokeWave(lit, 17, -t * 1.1 + 2, 0.5, 1, lit ? 0.45 : 0.3, true);
    } else if (id === "grey-dots") {
      const cols = Math.round(Math.min(72, Math.max(36, W / 13)));
      for (let di = 0; di < cols; di++) {
        const dx = (di + 0.5) / cols;
        const drows = Math.max(0, Math.round(ampAt(dx) * 4.4));
        for (let dr = -drows; dr <= drows; dr++) {
          const dsz = Math.max(0.8, (2.6 - Math.abs(dr) * 0.42) * (H / 72 + 0.55));
          ctx.fillStyle = col(dx, lit ? 0.95 - Math.abs(dr) * 0.13 : 0.5, lit);
          ctx.beginPath();
          ctx.arc(dx * W, cy + dr * (H / 11), dsz, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    } else if (id === "rounded-bars") {
      bars(lit, Math.round(Math.min(64, Math.max(32, W / 15))),
        (bw2) => Math.max(3, bw2 * 0.52), lit ? 1 : 0.75, false);
    } else if (id === "hairline-ticks") {
      ctx.strokeStyle = col(0.4, lit ? 0.98 : 0.45, lit);
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(0, cy);
      ctx.lineTo(W, cy);
      ctx.stroke();
      const cols = Math.round(Math.min(150, Math.max(60, W / 7)));
      for (let ti = 0; ti < cols; ti++) {
        const tx = (ti + 0.5) / cols;
        if (rand(ti * 3 + seed) < 0.45) continue;
        const th = 2 + Math.pow(ampAt(tx), 2.4) * (H / 2 - 4) * boost;
        ctx.strokeStyle = col(tx, lit ? 0.95 : 0.5, lit);
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.moveTo(tx * W, cy);
        ctx.lineTo(tx * W, cy - th);
        ctx.stroke();
      }
    } else if (id === "mono-particle") {
      particles(lit, Math.round(W / (lit ? 3.4 : 5.5)), 1, lit ? 0.9 : 0.45, 1.25, false);
      strokeWave(lit, 13, t * 0.9, 0.34, 1, lit ? 0.35 : 0.22, true);
    }
  };
  if (H <= 6) {
    /* Short player track: the Space plain 4px bar, played fill clipped
       to the seek position, instead of a squashed waveform. */
    ctx.fillStyle = trackColor ?? "rgba(120,132,150,0.5)";
    ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(0, 0, W, H, H / 2);
    else ctx.rect(0, 0, W, H);
    ctx.fill();
    if (px > 0) {
      const g = ctx.createLinearGradient(0, 0, W, 0);
      stop(g, 0, a);
      stop(g, 1, b);
      ctx.fillStyle = g;
      ctx.beginPath();
      if (ctx.roundRect) ctx.roundRect(0, 0, Math.max(H, px), H, H / 2);
      else ctx.rect(0, 0, Math.max(H, px), H);
      ctx.fill();
    }
    return;
  }
  pass(false);
  if (px > 0.5) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, px, H);
    ctx.clip();
    pass(true);
    ctx.restore();
  }
  if (id === "laser-scan" && px > 1 && px < W - 1) {
    glowOn(true, 12);
    ctx.strokeStyle = col(0.5, 0.95, true);
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(px, 2);
    ctx.lineTo(px, H - 2);
    ctx.stroke();
    ctx.fillStyle = "#05070A";
    ctx.beginPath();
    ctx.arc(px, cy, 4.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = col(0.5, 1, true);
    ctx.lineWidth = 1.8;
    ctx.stroke();
    ctx.shadowBlur = 0;
  } else if ((id === "rainbow-particle" || id === "fire-ember" || id === "ice-crystal" ||
      id === "galaxy-particle" || id === "hairline-ticks") && px > 1) {
    glowOn(true, 12);
    ctx.fillStyle = id === "hairline-ticks" ? col(0.5, 1, true) : "rgba(255,255,255,0.98)";
    ctx.beginPath();
    ctx.arc(Math.min(px, W - 3), cy, id === "hairline-ticks" ? 3 : 3.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;
  }
  ctx.shadowBlur = 0;
  ctx.globalAlpha = 1;
}

const sizeHeights = { sm: 28, md: 56, lg: 96 } as const;

export function AudioTrackBar({
  value, max = 100, variant, styleName, height, size = "md", width, playing = false, draggable = true,
  animated = true, beatAnimated, showLabels = false, disabled = false,
  onClick, onSeek, onChange, onSeekStart, onSeekPreview, onSeekEnd, label, children, attributes, className = "", style, gradient, gradientFrom, gradientTo, ...rest
}: AudioTrackBarProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const visibleRef = useRef(true);
  const [preview, setPreview] = useState<number | null>(null);
  const draggingRef = useRef(false);
  const dragPointerRef = useRef<number | null>(null);
  const previewRef = useRef<number | null>(null);
  const safeMax = Number.isFinite(max) && max > 0 ? max : 100;
  const resolvedHeight = height !== undefined && Number.isFinite(height) && height > 0 ? height : sizeHeights[size] ?? sizeHeights.md;
  const safeValue = Number.isFinite(value) ? value : 0;
  const percent = preview ?? Math.max(0, Math.min(100, safeValue / safeMax * 100));
  const activeStyle = normalizeAudioTrackBarStyle(styleName ?? variant);
  const beatAnimation = beatAnimated ?? animated;
  const propsRef = useRef({ value: percent, height: resolvedHeight, playing, animated: beatAnimation, variant: activeStyle, gradient, gradientFrom, gradientTo, ...rest });
  propsRef.current = { value: percent, height: resolvedHeight, playing, animated: beatAnimation, variant: activeStyle, gradient, gradientFrom, gradientTo, ...rest };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let frame = 0;
    let running = true;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const render = (time: number) => {
      if (!running) return;
      /* Only a live analyser animates. Paused, reduced, or static peaks
         draw one frozen frame at phase 0, so a resize or value change
         never makes the waveform jump phase. */
      const live = propsRef.current.playing && beatAnimation && Boolean(propsRef.current.analyser) && !reduced;
      const canAnimate = live && visibleRef.current
        && document.visibilityState === "visible" && document.hasFocus();
      /* Always paint one frame: gating the draw on focus left a blank
         canvas in an unfocused window. Only the loop is gated, so
         offscreen/hidden/unfocused never spins rAF; the observers and
         listeners below restart it. */
      draw(canvas, propsRef.current, time, canAnimate);
      if (canAnimate) frame = requestAnimationFrame(render);
    };
    const start = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(render); };
    const observer = new IntersectionObserver((entries) => {
      visibleRef.current = entries[0]?.isIntersecting ?? true;
      if (visibleRef.current) start();
    }, { rootMargin: "80px" });
    observer.observe(canvas);
    const resizeObserver = typeof window.ResizeObserver === "undefined"
      ? null : new window.ResizeObserver(() => start());
    resizeObserver?.observe(canvas);
    const wake = () => start();
    // White presets recolor with the surface, so a theme flip redraws.
    const scheme = window.matchMedia("(prefers-color-scheme: dark)");
    scheme.addEventListener?.("change", wake);
    const themeObserver = typeof window.MutationObserver === "undefined"
      ? null
      : new window.MutationObserver(wake);
    themeObserver?.observe(document.documentElement, {
      attributes: true, attributeFilter: ["data-theme"], subtree: true,
    });
    document.addEventListener("visibilitychange", wake);
    window.addEventListener("focus", wake);
    window.addEventListener("resize", wake);
    start();
    return () => {
      running = false; cancelAnimationFrame(frame); observer.disconnect();
      resizeObserver?.disconnect();
      scheme.removeEventListener?.("change", wake);
      themeObserver?.disconnect();
      document.removeEventListener("visibilitychange", wake);
      window.removeEventListener("focus", wake);
      window.removeEventListener("resize", wake);
    };
  }, [percent, resolvedHeight, playing, beatAnimation, activeStyle, gradient, gradientFrom, gradientTo, rest.color, rest.colorA, rest.secondaryColor, rest.colorB, rest.trackColor, rest.background, (rest.peaks ?? rest.levels)?.join(","), rest.glow, rest.analyser, rest.seed, rest.energy]);

  function percentFromClientX(clientX: number, target: HTMLCanvasElement) {
    const rect = target.getBoundingClientRect();
    if (!rect.width) return percent;
    return Math.max(0, Math.min(100, (clientX - rect.left) / rect.width * 100));
  }
  function toValue(nextPercent: number) {
    return nextPercent / 100 * safeMax;
  }
  function commit(nextPercent: number) {
    const next = toValue(nextPercent);
    onSeek?.(next); onChange?.(next);
  }
  function onPointerDown(event: PointerEvent<HTMLCanvasElement>) {
    attributes?.onPointerDown?.(event);
    if (disabled || event.defaultPrevented || draggingRef.current || (event.pointerType === "mouse" && event.button !== 0)) return;
    const next = percentFromClientX(event.clientX, event.currentTarget);
    onSeekStart?.(toValue(percent));
    if (!draggable) { commit(next); onSeekEnd?.(toValue(next)); return; }
    try { event.currentTarget.setPointerCapture(event.pointerId); } catch { /* capture is best effort */ }
    draggingRef.current = true;
    dragPointerRef.current = event.pointerId;
    previewRef.current = next;
    setPreview(next);
    onSeekPreview?.(toValue(next));
  }
  function onPointerMove(event: PointerEvent<HTMLCanvasElement>) {
    attributes?.onPointerMove?.(event);
    if (!draggable || !draggingRef.current || event.pointerId !== dragPointerRef.current) return;
    if (disabled) { cancelDrag(event); return; }
    const next = percentFromClientX(event.clientX, event.currentTarget);
    previewRef.current = next;
    setPreview(next);
    onSeekPreview?.(toValue(next));
  }
  function onPointerUp(event: PointerEvent<HTMLCanvasElement>) {
    attributes?.onPointerUp?.(event);
    if (!draggable || !draggingRef.current || event.pointerId !== dragPointerRef.current) return;
    if (disabled) { cancelDrag(event); return; }
    draggingRef.current = false;
    dragPointerRef.current = null;
    previewRef.current = null;
    const next = percentFromClientX(event.clientX, event.currentTarget);
    commit(next);
    onSeekEnd?.(toValue(next));
    setPreview(null);
  }
  function onPointerCancel(event: PointerEvent<HTMLCanvasElement>) {
    attributes?.onPointerCancel?.(event);
    cancelDrag(event);
  }
  function cancelDrag(event: PointerEvent<HTMLCanvasElement>) {
    if (draggingRef.current && event.pointerId === dragPointerRef.current && previewRef.current !== null) onSeekEnd?.(toValue(previewRef.current));
    if (event.pointerId === dragPointerRef.current) {
      draggingRef.current = false;
      dragPointerRef.current = null;
      previewRef.current = null;
      setPreview(null);
    }
  }
  function onKeyDown(event: KeyboardEvent<HTMLCanvasElement>) {
    attributes?.onKeyDown?.(event);
    if (disabled || event.defaultPrevented) return;
    const step = event.key === "PageUp" || event.key === "PageDown" ? 10 : 2;
    let next: number | null = null;
    if (event.key === "ArrowRight" || event.key === "ArrowUp" || event.key === "PageUp") next = percent + step;
    if (event.key === "ArrowLeft" || event.key === "ArrowDown" || event.key === "PageDown") next = percent - step;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = 100;
    if (next !== null) {
      event.preventDefault();
      const clamped = Math.max(0, Math.min(100, next));
      onSeekStart?.(toValue(percent));
      commit(clamped);
      onSeekEnd?.(toValue(clamped));
    }
  }
  const handleClick = attributes?.onClick || onClick
    ? (event: MouseEvent<HTMLCanvasElement>) => {
        if (disabled) return;
        attributes?.onClick?.(event);
        onClick?.(event);
      }
    : undefined;
  const canvas = (
    <canvas
      ref={canvasRef}
      {...attributes}
      className={`stackdiorama-audio-track block w-full ${disabled || !draggable ? "[touch-action:pan-y]" : "[touch-action:none]"} outline-none stackdiorama-audio-track--${activeStyle} ${disabled ? "stackdiorama-audio-track--disabled cursor-default [opacity:.55]" : preview !== null ? "cursor-grabbing" : draggable ? "cursor-grab" : "cursor-pointer"} ${attributes?.className ?? ""} ${className}`.trim()}
      style={customStyle(
        {
          height: `${resolvedHeight / 16}rem`,
          width:
            typeof width === "number"
              ? Number.isFinite(width) && width > 0 ? `${width / 16}rem` : undefined
              : width,
          ...attributes?.style,
          ...style,
        },
        {
          color: optionalColor(rest.colorA ?? rest.color),
          background: safeBackground(rest.background ?? "transparent"),
          radius:
            typeof rest.radius === "number"
              ? Number.isFinite(rest.radius) && rest.radius >= 0
                ? `${rest.radius / 16}rem` : undefined
              : rest.radius,
        },
        style,
      )}
      role="slider"
      aria-label={label ?? attributes?.["aria-label"] ?? "Audio track"}
      aria-valuemin={0} aria-valuemax={safeMax}
      aria-valuenow={Math.round(percent / 100 * safeMax)}
      aria-disabled={disabled || undefined}
      tabIndex={disabled ? undefined : attributes?.tabIndex ?? 0}
      data-variant={activeStyle}
      data-draggable={draggable || undefined}
      data-disabled={disabled || undefined}
      onClick={handleClick}
      onPointerDown={onPointerDown} onPointerMove={onPointerMove}
      onPointerUp={onPointerUp} onPointerCancel={onPointerCancel} onKeyDown={onKeyDown}
    >{children}</canvas>
  );
  if (!showLabels) return canvas;
  return (
    <div className="stackdiorama-audio-track-wrap">
      {canvas}
      <div className="mt-[0.3125rem] flex items-center justify-between [font-family:var(--stackdiorama-font-mono)] [color:var(--stackdiorama-player-faint)] [font-size:0.71875rem] [font-variant-numeric:tabular-nums]">
        <span>{Math.round(percent)}%</span>
        <span>{Math.round(percent / 100 * safeMax)} / {safeMax}</span>
      </div>
    </div>
  );
}

export default AudioTrackBar;
