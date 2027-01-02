import type { CSSProperties } from "react";

/**
 * Shared customization props accepted by every Stackdiorama component.
 * `gradient` enables or disables the background gradient; `gradientFrom`
 * and `gradientTo` set its colors and default to the stackdiorama coral
 * and orange tokens. `background` is used while the gradient is disabled.
 * An explicit `style` prop always wins.
 */
export interface CustomizableProps {
  color?: string;
  background?: string;
  gradient?: boolean;
  gradientFrom?: string;
  gradientTo?: string;
  radius?: number | string;
}

export function remRadius(radius: number | string | undefined): string | undefined {
  if (typeof radius === "number") {
    return Number.isFinite(radius) ? `${radius / 16}rem` : undefined;
  }
  return radius;
}

const UNSAFE_CSS = /url\s*\(|image-set\s*\(|cross-fade\s*\(|element\s*\(|paint\s*\(|expression\s*\(|javascript\s*:|@import|[;{}<>\\]/i;

function balanced(value: string): boolean {
  let depth = 0;
  let quote = "";
  for (const ch of value) {
    if (quote) {
      if (ch === quote) quote = "";
    } else if (ch === '"' || ch === "'") {
      quote = ch;
    } else if (ch === "(") {
      depth += 1;
    } else if (ch === ")") {
      depth -= 1;
      if (depth < 0) return false;
    }
  }
  return depth === 0 && !quote;
}

/**
 * Returns the value when it reads as a plain color or a gradient, else
 * undefined. A `background` prop is a color surface, not an image slot,
 * so fetched layers (url(), image-set(), ...) never pass; artwork goes
 * through src or an explicit style instead. Components must run every
 * color/background prop through this (or safeGradient/optionalColor)
 * before painting it, including inner elements customStyle never sees.
 */
export function safeBackground(value: unknown): string | undefined {
  if (typeof value !== "string") return undefined;
  const background = value.trim();
  // Data URI images and fragment references fetch nothing, so internal
  // chevrons layered over a gradient stay; every other url() is out.
  const withoutLocalUrls = background.replace(
    /url\(\s*["']?(?:data:image\/|#)[^)]*\)/gi,
    "",
  );
  if (!background || UNSAFE_CSS.test(withoutLocalUrls) || !balanced(background)) {
    return undefined;
  }
  if (
    /^(repeating-)?(linear|radial|conic)-gradient\(/i.test(background) ||
    /^url\(\s*["']?(?:data:image\/|#)/i.test(background)
  ) {
    return background;
  }
  const color = safeColor(background, "");
  return color || undefined;
}

function splitLayers(value: string): string[] {
  const layers: string[] = [];
  let depth = 0;
  let quote = "";
  let start = 0;
  for (let i = 0; i < value.length; i += 1) {
    const ch = value[i];
    if (quote) {
      if (ch === quote) quote = "";
    } else if (ch === '"' || ch === "'") {
      quote = ch;
    } else if (ch === "(") {
      depth += 1;
    } else if (ch === ")") {
      depth -= 1;
    } else if (ch === "," && depth === 0) {
      layers.push(value.slice(start, i).trim());
      start = i + 1;
    }
  }
  layers.push(value.slice(start).trim());
  return layers.filter(Boolean);
}

/**
 * Components paint their own gradient into the existing style before
 * customStyle runs, so a hostile color prop can already have closed
 * the gradient and added a url() layer the browser would fetch. Drop
 * fetched layers that ride along with a gradient (data URI chevrons
 * and fragment references stay), and drop invalid leftovers.
 */
function sanitizePainted(value: unknown, fallback?: string): string | undefined {
  if (typeof value !== "string") return undefined;
  if (!/gradient\(/i.test(value)) return value;
  const layers = splitLayers(value);
  const kept: string[] = [];
  for (const layer of layers) {
    if (/expression\s*\(|javascript\s*:|image-set\s*\(|cross-fade\s*\(/i.test(layer)) {
      break;
    }
    if (/url\s*\(/i.test(layer)) {
      if (!/url\(\s*["']?(data:image\/|#)/i.test(layer)) break;
    } else if (!balanced(layer)) {
      break;
    } else if (/gradient\(/i.test(layer)) {
      // A gradient closed early by a hostile color has one stop left.
      const inner = layer.slice(layer.indexOf("(") + 1, layer.lastIndexOf(")"));
      const parts = splitLayers(inner);
      const directed = /^(-?[\d.]+(deg|grad|rad|turn)|to\b|circle\b|ellipse\b|closest-|farthest-|at\b)/i.test(parts[0] ?? "");
      if (parts.length < (directed ? 3 : 2)) break;
    }
    kept.push(layer);
  }
  return kept.length ? kept.join(", ") : fallback;
}

function isGradient(value: unknown): boolean {
  return typeof value === "string" && value.includes("linear-gradient");
}

const COLOR_FUNCTIONS = new Set([
  "calc",
  "color",
  "color-mix",
  "hsl",
  "hsla",
  "hwb",
  "lab",
  "lch",
  "light-dark",
  "oklab",
  "oklch",
  "rgb",
  "rgba",
  "var",
]);

/**
 * Returns the value when it reads as one gradient color stop, else the
 * fallback. Gradient colors are interpolated into a background shorthand,
 * so a value that closes the gradient early or adds a top-level layer
 * could paint an arbitrary url() over the component. Only color syntax
 * passes: hex, named colors, an optional stop position, and the color
 * functions above with balanced parentheses.
 */
export function safeColor(value: string | undefined, fallback: string): string {
  const color = value?.trim();
  if (!color || !/^[a-zA-Z0-9#%.,()+\-/*_\s]+$/.test(color)) return fallback;
  let depth = 0;
  for (let index = 0; index < color.length; index += 1) {
    const char = color[index];
    if (char === "(") {
      const name = /([a-zA-Z-]+)$/.exec(color.slice(0, index))?.[1]?.toLowerCase();
      if (!name || !COLOR_FUNCTIONS.has(name)) return fallback;
      depth += 1;
    } else if (char === ")") {
      depth -= 1;
      if (depth < 0) return fallback;
    } else if (char === "," && depth === 0) {
      return fallback;
    }
  }
  return depth === 0 ? color : fallback;
}

/** safeColor for style slots that may simply be left unset. */
export function optionalColor(value: unknown): string | undefined {
  if (typeof value !== "string") return undefined;
  return safeColor(value, "") || undefined;
}

/**
 * Validates a gradient a component already painted from color props.
 * A hostile stop can close the gradient early and append a fetched
 * url() layer; those layers are dropped (see sanitizePainted) and a
 * gradient left with no valid layer falls back to the coral token.
 * Legit gradients, including layered ones, pass through unchanged.
 */
export function safeGradient(value: string): string {
  return (
    sanitizePainted(value, "var(--stackdiorama-coral, #ff5a5f)") ??
    "var(--stackdiorama-coral, #ff5a5f)"
  );
}

/**
 * Validates a compound style value a color prop was interpolated into
 * (border, outline, boxShadow, filter, ...). In server-rendered style
 * attributes a semicolon in the value would start a new declaration,
 * so separators and fetched layers never pass; lengths, keywords,
 * var()/calc()/color functions and fragment references stay.
 */
export function safeStyleValue(value: unknown): string | undefined {
  if (typeof value !== "string") return undefined;
  const text = value.trim();
  if (!text || !balanced(text)) return undefined;
  if (/[;{}<>\\]/.test(text)) return undefined;
  if (/expression\s*\(|javascript\s*:|@import|image-set\s*\(|cross-fade\s*\(|element\s*\(|paint\s*\(/i.test(text)) {
    return undefined;
  }
  if (/url\s*\(/i.test(text) && !/^url\(\s*["']?#[A-Za-z0-9_-]+["']?\s*\)$/i.test(text)) {
    return undefined;
  }
  return text;
}

/** SVG paint value: a safe color or a same-document fragment reference. */
export function safePaint(value: unknown): string | undefined {
  if (typeof value === "string" && /^url\(#[A-Za-z0-9_-]+\)$/.test(value.trim())) {
    return value.trim();
  }
  return optionalColor(value);
}

export function customStyle(
  existing: CSSProperties | undefined,
  props: CustomizableProps,
  style?: CSSProperties,
): CSSProperties {
  const next: CSSProperties = { ...existing };
  if (typeof next.background === "string") {
    next.background = sanitizePainted(next.background, "var(--stackdiorama-coral, #ff5a5f)");
  }
  if (typeof next.backgroundImage === "string") {
    next.backgroundImage = sanitizePainted(next.backgroundImage);
  }
  if (typeof next.color === "string" && UNSAFE_CSS.test(next.color)) {
    delete next.color;
  }
  if (typeof next.border === "string" && UNSAFE_CSS.test(next.border)) {
    delete next.border;
  }
  for (const key of ["backgroundColor", "borderColor", "outlineColor"] as const) {
    if (typeof next[key] === "string" && UNSAFE_CSS.test(next[key])) {
      delete next[key];
    }
  }
  if (props.color !== undefined) {
    const color = safeColor(props.color, "");
    if (color) next.color = color;
  }
  if (props.gradient) {
    next.background =
      `linear-gradient(135deg, ${safeColor(props.gradientFrom, "var(--stackdiorama-coral, #ff5a5f)")}, ` +
      `${safeColor(props.gradientTo, "var(--stackdiorama-orange, #ff8a47)")})`;
  } else if (
    props.gradient === false &&
    !props.background &&
    (isGradient(next.background) || isGradient(next.backgroundImage))
  ) {
    // Disabling a gradient the component painted itself falls back to the
    // solid token, unless a background color already sits under it.
    if (next.backgroundColor === undefined) {
      next.background = "var(--stackdiorama-coral, #ff5a5f)";
    } else {
      delete next.background;
    }
  } else if (props.background !== undefined) {
    const background = safeBackground(props.background);
    if (background !== undefined) next.background = background;
  }
  if (
    (props.background !== undefined || props.gradient !== undefined) &&
    isGradient(next.backgroundImage)
  ) {
    // A gradient in backgroundImage would paint over the background chosen
    // above, or survive gradient={false}.
    delete next.backgroundImage;
  }
  // A numeric radius is a user prop and stays px (React renders the
  // number as px); internal defaults are authored in rem directly.
  if (props.radius !== undefined) next.borderRadius = props.radius;
  const explicit = Object.fromEntries(
    Object.entries(style ?? {}).filter(([, value]) => value !== undefined),
  ) as CSSProperties;
  const merged: CSSProperties = { ...next, ...explicit };
  if (
    props.gradient &&
    explicit.background === undefined &&
    (explicit.backgroundColor !== undefined ||
      explicit.backgroundImage !== undefined)
  ) {
    // The gradient shorthand would cover the explicit longhand.
    delete merged.background;
  }
  return merged;
}
