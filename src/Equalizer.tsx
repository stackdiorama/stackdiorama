import { useEffect, useRef } from "react";
import type { CSSProperties, HTMLAttributes, MouseEvent, MouseEventHandler, ReactNode } from "react";
import { customStyle, optionalColor, safeBackground } from "./customize";

export const equalizerVariants = [
  "bars", "mirror", "dots", "wave", "radial",
  "circular", "thunder", "ribbon", "particles",
] as const;
export type EqualizerVariant = (typeof equalizerVariants)[number] | "dot";
export const equalizerModes = ["animated", "stacked"] as const;
export type EqualizerMode = (typeof equalizerModes)[number];

export interface EqualizerProps {
  /** Real Web Audio analyser. When supplied, the canvas follows the actual audio. */
  analyser?: AnalyserNode | null;
  /** Static bar levels from 0 to 1, used when no live analyser frame is available. */
  levels?: number[];
  variant?: EqualizerVariant;
  /** Animated follows a real analyser only. Stacked is a static level display. */
  mode?: EqualizerMode;
  /** Alias for mode: false means stacked, true means animated. */
  animated?: boolean;
  playing?: boolean;
  /** Sensitivity multiplier. Space default: 1.2. */
  sensitivity?: number;
  /** Drawn bar/band count, clamped to 4-160. Defaults to 48, or 36 columns for dots. */
  bars?: number;
  /** Beat energy (0 to 1) at which `onBeat` fires on a rising edge. Default: 0.6. */
  beatThreshold?: number;
  /** Force reduced motion on or off. Defaults to the system preference. */
  reducedMotion?: boolean;
  /** Solid drawing color, and the gradient start when no gradientFrom/colorA is set. */
  color?: string;
  colorA?: string;
  colorB?: string;
  /** Soft neon glow around the drawn shapes. */
  neon?: boolean;
  /** Square size for width and height. Explicit width/height win over it. */
  size?: number | string;
  width?: number | string;
  height?: number | string;
  gap?: number;
  /** Container corner radius (clips the canvas); a number or px string also rounds the bars. */
  radius?: number | string;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
  attributes?: HTMLAttributes<HTMLElement> & Record<`data-${string}`, string | number | boolean | undefined>;
  /** Painted on the container behind the transparent canvas. `style.background` wins. */
  background?: string;
  /** Drawing gradient on (default) or off for a solid color. Does not paint the background. */
  gradient?: boolean;
  gradientFrom?: string;
  gradientTo?: string;
  /** Canvas label. An empty string marks the canvas decorative. */
  ariaLabel?: string;
  onClick?: MouseEventHandler<HTMLDivElement>;
  /** Fired when `playing` turns true after mount. */
  onPlay?: () => void;
  /** Fired when `playing` turns false after mount. */
  onPause?: () => void;
  /** Fired when `playing` changes after mount, with the new value. */
  onChange?: (playing: boolean) => void;
  /** Fired for every drawn frame with the peak level (0 to 1) and a copy of the band levels. */
  onLevel?: (level: number, levels: number[]) => void;
  /** Fired when beat energy crosses `beatThreshold` upward. */
  onBeat?: (beat: number) => void;
  /** Fired once per failure, e.g. an unreadable analyser or a missing 2d context. */
  onError?: (error: unknown) => void;
}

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

export function Equalizer({
  analyser, levels, variant = "bars", mode, animated, playing = true, sensitivity = 1.2,
  bars, beatThreshold = 0.6, reducedMotion,
  color, colorA, colorB, neon = false, size, width, height, gap, radius,
  className = "", style, attributes, children, background, gradient, gradientFrom, gradientTo,
  ariaLabel, onClick, onPlay, onPause, onChange, onLevel, onBeat, onError,
}: EqualizerProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const safeSensitivity = Number.isFinite(sensitivity) ? Math.max(0, sensitivity) : 1.2;
  const safeBeatThreshold = Number.isFinite(beatThreshold)
    ? Math.max(0, Math.min(1, beatThreshold)) : 0.6;
  const resolvedVariant: EqualizerVariant =
    variant === "dot" || (equalizerVariants as readonly string[]).includes(variant) ? variant : "bars";
  const resolvedMode: EqualizerMode =
    mode === "animated" || mode === "stacked" ? mode
      : animated === false ? "stacked" : "animated";
  const stateRef = useRef({
    analyser, levels, variant: resolvedVariant, mode: resolvedMode, playing, sensitivity: safeSensitivity, neon, gap, radius,
    bars, beatThreshold: safeBeatThreshold, reducedMotion, onLevel, onBeat, onError,
  });
  stateRef.current = {
    analyser, levels, variant: resolvedVariant, mode: resolvedMode, playing, sensitivity: safeSensitivity, neon, gap, radius,
    bars, beatThreshold: safeBeatThreshold, reducedMotion, onLevel, onBeat, onError,
  };
  const resumeRef = useRef<(() => void) | null>(null);
  const from = gradientFrom ?? colorA ?? color ?? "var(--stackdiorama-coral, #FF5A5F)";
  const to = gradientTo ?? colorB ?? "var(--stackdiorama-gold, #FFC145)";
  const solid = gradient === false;
  const colorsRef = useRef({ from, to, solid });
  colorsRef.current = { from, to, solid };

  /* Redraw a static frame when a drawing prop changes while paused,
     reduced or idle. While animating this is a no-op: the frame loop
     already reads the refs. The snapshot guard stops an onLevel handler
     that stores levels in state from redrawing (and refiring) forever. */
  const drawnRef = useRef<unknown[] | null>(null);
  useEffect(() => {
    const snapshot: unknown[] = [
      analyser, resolvedVariant, resolvedMode, playing, safeSensitivity, bars, safeBeatThreshold,
      reducedMotion, neon, gap, radius, from, to, solid, width, height, size,
      ...(levels ?? []),
    ];
    const prev = drawnRef.current;
    drawnRef.current = snapshot;
    if (!prev) return;
    const changed = prev.length !== snapshot.length
      || snapshot.some((value, i) => !Object.is(value, prev[i]));
    if (changed) resumeRef.current?.();
  });

  const prevPlayingRef = useRef(playing);
  useEffect(() => {
    if (prevPlayingRef.current === playing) return;
    prevPlayingRef.current = playing;
    if (playing) onPlay?.();
    else onPause?.();
    onChange?.(playing);
  }, [playing, onPlay, onPause, onChange]);

  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    if (!root || !canvas) return;
    let raf = 0;
    let animating = false;
    /* Unknown until IntersectionObserver first reports; assuming visible
       draws (and fires onLevel) once for offscreen equalizers. */
    let visible = typeof IntersectionObserver === "undefined";
    let focused = typeof document.hasFocus === "function" ? document.hasFocus() : true;
    let bassAvg = 0;
    let beat = 0;
    let particleElapsed = 0;
    let particleStamp: number | null = null;
    let prevBeat = 0;
    const errorReported = { analyser: false, context: false, callback: false, color: false };
    let lastVals: number[] | null = null;
    let lastAnalyser: AnalyserNode | null = null;
    let freqBuf: Uint8Array<ArrayBuffer> | null = null;
    let timeBuf: Uint8Array<ArrayBuffer> | null = null;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    let mediaReduced = media.matches;
    const isReduced = () => stateRef.current.reducedMotion ?? mediaReduced;
    const reportError = (error: unknown, kind: keyof typeof errorReported) => {
      if (errorReported[kind]) return;
      errorReported[kind] = true;
      try {
        stateRef.current.onError?.(error);
      } catch {
        /* A throwing onError must not stop rendering. */
      }
    };

    /* Canvas cannot paint CSS variables, so token colors (including the
       defaults above) resolve against the root element at draw time;
       that keeps dark and custom themes exact. */
    const resolveColor = (value: string) => {
      const match = /^var\(\s*(--[\w-]+)\s*(?:,([\s\S]*))?\)$/.exec(value.trim());
      if (!match) return value;
      const resolved = getComputedStyle(root).getPropertyValue(match[1]).trim();
      return resolved || (match[2]?.trim() ?? value);
    };
    const colorAt = (t: number) => {
      const { from: rawFrom, to: rawTo, solid: isSolid } = colorsRef.current;
      const a = resolveColor(rawFrom);
      const b = resolveColor(rawTo);
      if (isSolid) return a;
      const A = hexRgb(a);
      const B = hexRgb(b);
      if (!A || !B) return a;
      const x = Math.max(0, Math.min(1, t));
      return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * x)).join(",")})`;
    };
    const gradientFill = (ctx: CanvasRenderingContext2D, w: number) => {
      const { from: rawFrom, to: rawTo, solid: isSolid } = colorsRef.current;
      const a = resolveColor(rawFrom);
      const b = resolveColor(rawTo);
      if (isSolid) return a;
      try {
        const g = ctx.createLinearGradient(0, 0, w, 0);
        g.addColorStop(0, a);
        g.addColorStop(1, b);
        errorReported.color = false;
        return g;
      } catch (error) {
        /* Canvas rejects CSS variables and invalid colors; fall back to
           the solid start color instead of killing the frame loop. */
        reportError(error, "color");
        return a;
      }
    };
    const sample = (n: number): { vals: number[]; beat: number } => {
      const s = stateRef.current;
      const node = s.analyser;
      if (node !== lastAnalyser) {
        /* A new track/analyser must not freeze or beat from the old one. */
        lastAnalyser = node ?? null;
        lastVals = null;
        bassAvg = 0;
        beat = 0;
        prevBeat = 0;
      }
      /* Paused with a live analyser: freeze the last real frame instead
         of collapsing to idle bars or jumping to static levels. */
      if (s.mode === "animated" && node && !s.playing && lastVals && lastVals.length === n) {
        return { vals: lastVals.slice(), beat: 0 };
      }
      if (s.mode === "animated" && node && s.playing && node.context.state === "running") {
        try {
          if (!freqBuf || freqBuf.length !== node.frequencyBinCount) {
            freqBuf = new Uint8Array(node.frequencyBinCount);
          }
          if (!timeBuf || timeBuf.length !== node.fftSize) {
            timeBuf = new Uint8Array(node.fftSize);
          }
          const freq = freqBuf;
          const time = timeBuf;
          node.getByteFrequencyData(freq);
          node.getByteTimeDomainData(time);
          const sampleRate = node.context.sampleRate;
          const binHz = sampleRate / node.fftSize;
          const bands = new Array<number>(64);
          for (let i = 0; i < 64; i++) {
            const f0 = 30 * Math.pow(16000 / 30, i / 64);
            const f1 = 30 * Math.pow(16000 / 30, (i + 1) / 64);
            const b0 = Math.max(1, Math.floor(f0 / binHz));
            const b1 = Math.min(freq.length - 1, Math.max(b0, Math.ceil(f1 / binHz)));
            let sum = 0;
            for (let b = b0; b <= b1; b++) sum += freq[b];
            bands[i] = sum / (b1 - b0 + 1) / 255;
          }
          const bb0 = Math.max(1, Math.floor(30 / binHz));
          const bb1 = Math.min(freq.length - 1, Math.ceil(160 / binHz));
          let bsum = 0;
          for (let i = bb0; i <= bb1; i++) bsum += freq[i];
          const bass = bsum / (bb1 - bb0 + 1) / 255;
          let sq = 0;
          for (let i = 0; i < time.length; i++) {
            const d = (time[i] - 128) / 128;
            sq += d * d;
          }
          const rms = Math.sqrt(sq / time.length);
          const onset = bass - bassAvg;
          bassAvg += (bass - bassAvg) * 0.06;
          const hit = Math.max(0, Math.min(1, onset * 3.2 + rms * 0.55));
          beat = Math.max(hit, beat * 0.86);
          const vals = Array.from({ length: n }, (_, i) => {
            const pos = i / Math.max(1, n - 1) * 63;
            const lo = Math.floor(pos);
            const hi = Math.min(63, lo + 1);
            const t = pos - lo;
            const v = bands[lo] * (1 - t) + bands[hi] * t;
            return Math.min(1, Math.pow(v, 0.82) * s.sensitivity);
          });
          errorReported.analyser = false;
          lastVals = vals.slice();
          return { vals, beat: Math.min(1, beat * s.sensitivity) };
        } catch (error) {
          /* Unreadable analyser (closed context, detached node): report
             once and fall through to the static levels or idle frame. */
          reportError(error, "analyser");
        }
      }
      if (s.levels && s.levels.length) {
        const clean = s.levels.map((v) => Number.isFinite(v) ? Math.max(0, Math.min(1, v)) : 0);
        const vals = Array.from({ length: n }, (_, i) => {
          const pos = i / Math.max(1, n - 1) * (clean.length - 1);
          const lo = Math.floor(pos);
          const hi = Math.min(clean.length - 1, lo + 1);
          const t = pos - lo;
          const v = clean[lo] * (1 - t) + clean[hi] * t;
          /* Stacked shows the supplied levels exactly. */
          return s.mode === "stacked" ? v
            : Math.max(0, Math.min(1, v * (s.playing ? s.sensitivity : 1)));
        });
        /* Static levels are not a beat: onBeat follows a live analyser only. */
        return { vals, beat: 0 };
      }
      if (!s.playing) {
        return { vals: Array.from({ length: n }, () => 0.045), beat: 0 };
      }
      /* Animated means real beat only: without an analyser it stays idle.
         Stacked uses supplied levels above and never invents motion. */
      return { vals: Array.from({ length: n }, () => 0.045), beat: 0 };
    };

    const draw = () => {
      const s = stateRef.current;
      const box = canvas.getBoundingClientRect();
      const W = box.width;
      const H = box.height;
      if (W < 10 || H < 10) return;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const bw = Math.round(W * dpr);
      const bh = Math.round(H * dpr);
      if (canvas.width !== bw || canvas.height !== bh) {
        canvas.width = bw;
        canvas.height = bh;
      }
      const ctx = canvas.getContext("2d");
      if (ctx) errorReported.context = false;
      if (!ctx) {
        reportError(new Error("Equalizer: 2d canvas context is unavailable"), "context");
        return;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      const styleName = s.variant === "dot" ? "dots" : s.variant;
      const wanted = s.bars ?? (styleName === "dots" ? 36 : 48);
      const n = Number.isFinite(wanted) ? Math.max(4, Math.min(160, Math.round(wanted)))
        : styleName === "dots" ? 36 : 48;
      const { vals, beat: beatEnergy } = sample(n);
      if ((s.onLevel || s.onBeat) && visible && !document.hidden) {
        try {
          s.onLevel?.(vals.length ? Math.max(...vals) : 0, vals.slice());
          /* Beat is real audio only: stacked levels and animated
             without an analyser never fire a fake beat. */
          if (s.mode === "animated" && s.analyser
            && beatEnergy >= s.beatThreshold && prevBeat < s.beatThreshold) {
            s.onBeat?.(beatEnergy);
          }
          errorReported.callback = false;
        } catch (error) {
          reportError(error, "callback");
        }
      }
      prevBeat = beatEnergy;
      const g = gradientFill(ctx, W);
      ctx.fillStyle = g;
      ctx.strokeStyle = g;
      if (s.neon) {
        ctx.shadowBlur = 14;
        ctx.shadowColor = resolveColor(colorsRef.current.from);
      }
      const cx = W / 2;
      const cy = H / 2;
      const barGap = s.gap !== undefined && Number.isFinite(s.gap) ? Math.max(0, s.gap) : 5;
      const rootFont = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
      const parsedRadius = typeof s.radius === "number" ? s.radius
        : typeof s.radius === "string"
          ? parseFloat(s.radius) * (/rem|em$/.test(s.radius.trim()) ? rootFont : 1)
          : NaN;
      const barRadius = Number.isFinite(parsedRadius) ? Math.max(0, parsedRadius) : 3;
      if (styleName === "bars" || styleName === "mirror") {
        const bw2 = W / n;
        const gap2 = Math.min(barGap, bw2 * 0.9);
        vals.forEach((v, i) => {
          const hh = Math.max(5, v * Math.max(0, H - 26));
          ctx.fillStyle = colorAt(i / (n - 1));
          ctx.beginPath();
          const x = i * bw2 + gap2 / 2;
          const w = Math.max(2, bw2 - gap2);
          const y = styleName === "bars" ? H - hh : cy - hh / 2;
          if (ctx.roundRect) ctx.roundRect(x, y, w, hh, Math.min(barRadius, w / 2, hh / 2));
          else ctx.rect(x, y, w, hh);
          ctx.fill();
        });
        if (styleName === "mirror") {
          ctx.shadowBlur = 0;
          ctx.globalAlpha = 0.35;
          ctx.fillStyle = colorAt(0.5);
          ctx.fillRect(0, cy - 0.75, W, 1.5);
          ctx.globalAlpha = 1;
        }
      } else if (styleName === "dots") {
        const cols = n;
        const rows = 12;
        const cw = W / cols;
        const ch = H / rows;
        vals.forEach((v, i) => {
          const lit = Math.round(v * rows);
          for (let r = 0; r < rows; r++) {
            ctx.globalAlpha = r < lit ? 1 : 0.13;
            ctx.fillStyle = colorAt(i / (cols - 1));
            ctx.beginPath();
            ctx.arc(i * cw + cw / 2, H - (r * ch + ch / 2), Math.min(cw, ch) * 0.3, 0, Math.PI * 2);
            ctx.fill();
          }
        });
        ctx.globalAlpha = 1;
      } else if (styleName === "wave" || styleName === "ribbon") {
        const pts = vals.map((v, i) => [i / (n - 1) * W,
          cy - (v - 0.3) * H * 0.82] as const);
        if (styleName === "wave") {
          ctx.lineWidth = 4.5;
          ctx.lineJoin = "round";
          ctx.lineCap = "round";
          ctx.strokeStyle = g;
          ctx.beginPath();
          pts.forEach((p, i) => i === 0 ? ctx.moveTo(p[0], p[1]) : ctx.lineTo(p[0], p[1]));
          ctx.stroke();
          ctx.shadowBlur = 0;
          ctx.globalAlpha = 0.22;
          ctx.fillStyle = g;
          ctx.lineTo(W, H);
          ctx.lineTo(0, H);
          ctx.closePath();
          ctx.fill();
          ctx.globalAlpha = 1;
        } else {
          ctx.beginPath();
          pts.forEach((p, i) => {
            const y = cy - (0.06 + vals[i] * 0.42) * H / 2;
            if (i === 0) ctx.moveTo(p[0], y);
            else {
              const px = pts[i - 1][0];
              const py = cy - (0.06 + vals[i - 1] * 0.42) * H / 2;
              ctx.quadraticCurveTo(px, py, (px + p[0]) / 2, (py + y) / 2);
            }
          });
          for (let i = n - 1; i >= 0; i--) {
            const y2 = cy + (0.06 + vals[i] * 0.42) * H / 2;
            if (i === n - 1) ctx.lineTo(pts[i][0], y2);
            else {
              const px2 = pts[i + 1][0];
              const py2 = cy + (0.06 + vals[i + 1] * 0.42) * H / 2;
              ctx.quadraticCurveTo(px2, py2, (px2 + pts[i][0]) / 2, (py2 + y2) / 2);
            }
          }
          ctx.closePath();
          ctx.fillStyle = g;
          ctx.fill();
          ctx.shadowBlur = 0;
          ctx.globalAlpha = 0.5;
          ctx.strokeStyle = colorAt(0.5);
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(0, cy);
          ctx.lineTo(W, cy);
          ctx.stroke();
          ctx.globalAlpha = 1;
        }
      } else if (styleName === "thunder") {
        ctx.lineWidth = 4;
        ctx.lineJoin = "round";
        ctx.lineCap = "round";
        ctx.strokeStyle = g;
        ctx.beginPath();
        vals.forEach((v, i) => {
          const x = i / (n - 1) * W;
          const jag = (i % 2 ? 1 : -1) * (4 + beatEnergy * 16) * v;
          const y = cy - (v - 0.32) * H * 0.8 + jag;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        });
        ctx.stroke();
        const bs = 0.75 + beatEnergy * 0.85;
        ctx.fillStyle = colorAt(0.85);
        ctx.beginPath();
        ctx.moveTo(cx + 9 * bs, cy - 34 * bs);
        ctx.lineTo(cx - 15 * bs, cy + 5 * bs);
        ctx.lineTo(cx - 2 * bs, cy + 5 * bs);
        ctx.lineTo(cx - 8 * bs, cy + 34 * bs);
        ctx.lineTo(cx + 16 * bs, cy - 7 * bs);
        ctx.lineTo(cx + 2 * bs, cy - 7 * bs);
        ctx.closePath();
        ctx.fill();
      } else if (styleName === "particles") {
        const now = performance.now() / 1000;
        /* Rotation advances only while the real beat plays; a paused or
           stacked redraw keeps the frozen phase instead of jumping. */
        const spinning = !isReduced() && s.mode === "animated" && Boolean(s.analyser) && s.playing;
        if (isReduced() || s.mode === "stacked") {
          particleElapsed = 0;
          particleStamp = null;
        } else if (spinning) {
          if (particleStamp === null) particleStamp = now;
        } else if (particleStamp !== null) {
          particleElapsed += now - particleStamp;
          particleStamp = null;
        }
        const phase = particleElapsed + (particleStamp === null ? 0 : now - particleStamp);
        const R = Math.max(0, Math.min(W, H) / 2 - 14);
        for (let pi = 0; pi < 110; pi++) {
          const seed = Math.sin(pi * 127.1) * 43758.5453;
          const frac = seed - Math.floor(seed);
          const band = vals[pi % n];
          const ang = frac * Math.PI * 2 + phase * (0.05 + frac * 0.12);
          const rad = R * (0.24 + frac * 0.5) + band * R * 0.3 + beatEnergy * 10 * frac;
          ctx.globalAlpha = 0.18 + band * 0.82;
          ctx.fillStyle = colorAt(frac);
          ctx.beginPath();
          ctx.arc(cx + Math.cos(ang) * rad, cy + Math.sin(ang) * rad,
            1.4 + band * 4.2 + beatEnergy * 1.6 * frac, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
        ctx.beginPath();
        ctx.arc(cx, cy, 10 + beatEnergy * 16, 0, Math.PI * 2);
        ctx.fillStyle = colorAt(0.15);
        ctx.fill();
      } else if (styleName === "radial" || styleName === "circular") {
        const R = Math.max(0, Math.min(W, H) / 2 - 12);
        const inner = styleName === "radial" ? R * 0.42 : R * 0.52;
        vals.forEach((v, i) => {
          const a = i / n * Math.PI * 2 - Math.PI / 2;
          const len = inner + Math.max(4, v * (R - inner));
          ctx.strokeStyle = colorAt(i / (n - 1));
          ctx.lineWidth = styleName === "radial" ? 5 : Math.max(4, (2 * Math.PI * inner / n) * 0.55);
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(cx + Math.cos(a) * inner, cy + Math.sin(a) * inner);
          ctx.lineTo(cx + Math.cos(a) * len, cy + Math.sin(a) * len);
          ctx.stroke();
        });
        ctx.shadowBlur = 0;
        ctx.beginPath();
        ctx.arc(cx, cy, inner * 0.58 + beatEnergy * inner * 0.14, 0, Math.PI * 2);
        ctx.fillStyle = s.playing ? colorAt(0.1) : "#454C58";
        ctx.fill();
        if (styleName === "circular") {
          ctx.globalAlpha = 0.3;
          ctx.strokeStyle = colorAt(0.5);
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.arc(cx, cy, inner - 7, 0, Math.PI * 2);
          ctx.stroke();
          ctx.globalAlpha = 1;
        }
      }
      ctx.shadowBlur = 0;
      ctx.globalAlpha = 1;
    };

    /* Pause fully offscreen, in a hidden tab or in an unfocused window:
       no polling timer, the observers and listeners below resume it. */
    const canRun = () => visible && focused && !document.hidden;
    const shouldAnimate = () =>
      canRun() &&
      stateRef.current.playing &&
      stateRef.current.mode === "animated" &&
      Boolean(stateRef.current.analyser) &&
      !isReduced();
    const stop = () => {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
      animating = false;
    };
    const tick = () => {
      raf = 0;
      if (!shouldAnimate()) {
        animating = false;
        return;
      }
      draw();
      raf = requestAnimationFrame(tick);
    };
    const resume = () => {
      if (shouldAnimate()) {
        if (!animating) {
          animating = true;
          draw();
          raf = requestAnimationFrame(tick);
        }
      } else {
        stop();
        /* One static frame so a visible-but-unfocused equalizer is never
           blank; offscreen it stays untouched (no draw, no onLevel). */
        if (visible) draw();
      }
    };
    resumeRef.current = resume;
    const onVisibility = () => resume();
    const onFocus = () => { focused = true; resume(); };
    const onBlur = () => { focused = false; stop(); };
    const onMedia = (event: MediaQueryListEvent) => { mediaReduced = event.matches; resume(); };
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("focus", onFocus);
    window.addEventListener("blur", onBlur);
    if (typeof media.addEventListener === "function") media.addEventListener("change", onMedia);
    const observer = typeof IntersectionObserver !== "undefined"
      ? new IntersectionObserver((entries) => {
          visible = entries[0]?.isIntersecting ?? true;
          resume();
        })
      : null;
    observer?.observe(root);
    const resize = typeof ResizeObserver !== "undefined"
      ? new ResizeObserver(() => { if (!animating && visible && !document.hidden) draw(); })
      : null;
    resize?.observe(canvas);
    resume();
    return () => {
      stop();
      resumeRef.current = null;
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("focus", onFocus);
      window.removeEventListener("blur", onBlur);
      if (typeof media.removeEventListener === "function") media.removeEventListener("change", onMedia);
      observer?.disconnect();
      resize?.disconnect();
    };
    /* Runs once: every prop is read through refs, so inline levels or
       callback identities never restart the loop or reset beat state. */
  }, []);

  const {
    className: attrClassName, style: attrStyle, onClick: attrOnClick,
    "aria-label": attrAriaLabel, ...restAttributes
  } = attributes ?? {};
  const label = ariaLabel ?? attrAriaLabel ?? "Audio equalizer visualisation";
  const handleClick = (event: MouseEvent<HTMLDivElement>) => {
    attrOnClick?.(event);
    onClick?.(event);
  };
  const remSize = (value: number | string | undefined) =>
    typeof value === "number"
      ? (Number.isFinite(value) && value >= 0 ? `${value / 16}rem` : undefined)
      : value;
  const sizeValue = remSize(size);
  const widthValue = remSize(width);
  const heightValue = remSize(height);
  const radiusValue = remSize(radius);

  return (
    <div
      ref={rootRef}
      {...restAttributes}
      onClick={onClick || attrOnClick ? handleClick : undefined}
      className={`stackdiorama-equalizer stackdiorama-equalizer--${resolvedVariant} stackdiorama-equalizer--${resolvedMode} relative block w-full bg-transparent shadow-none outline-none ${playing ? "is-playing" : ""} ${attrClassName ?? ""} ${className}`.trim()}
      style={customStyle(
        {
          color: optionalColor(from),
          width: widthValue ?? sizeValue,
          /* Root height matches the canvas so overlay children never
             shift surrounding layout; a percentage size only sets width. */
          height: heightValue ?? (typeof size === "string" && size.trim().endsWith("%")
            ? "clamp(14.375rem, 36vw, 18.75rem)" : sizeValue ?? "clamp(14.375rem, 36vw, 18.75rem)"),
          overflow: radiusValue !== undefined ? "hidden" : undefined,
          outline: "none",
          ...attrStyle,
          ...style,
        },
        { background: safeBackground(background), radius: radiusValue },
        style,
      )}
    >
      <canvas
        ref={canvasRef}
        role={label ? "img" : undefined}
        aria-label={label || undefined}
        aria-hidden={label ? undefined : true}
        className="block w-full bg-transparent shadow-none outline-none"
        style={{
          height: "100%",
          background: "transparent",
          outline: "none",
          border: "none",
        }}
      />
      {children ? (
        <div className="stackdiorama-equalizer__overlay"
          style={{ position: "absolute", inset: 0 }}>{children}</div>
      ) : null}
    </div>
  );
}

export default Equalizer;
