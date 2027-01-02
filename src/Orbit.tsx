import { useEffect, useId, useState } from "react";
import type { CSSProperties, HTMLAttributes, ReactNode } from "react";

import { customStyle, optionalColor, safeBackground, safeGradient, safePaint } from "./customize";

export type OrbitVariant = "ring" | "planet" | "satellite" | "vinyl" | "avatar" | "logo" | "particle" | "equalizer";

export interface OrbitProps {
  variant?: OrbitVariant;
  /** Stage size in pixels. Space tile is 92, configurator default 196. */
  size?: number;
  /** Main rotation duration in seconds. Defaults to the Space duration per variant. */
  speed?: number;
  /** Orbit radius in pixels. Defaults to the Space proportion of `size`. */
  radius?: number;
  /** Satellite count for avatar/particle style orbits. */
  count?: number;
  images?: string[];
  centerImage?: string;
  center?: ReactNode;
  color?: string;
  paused?: boolean;
  pauseOnHover?: boolean;
  /** "respect" (default) rests still under prefers-reduced-motion,
   * "ignore" always animates; true/false force the still state on/off. */
  reducedMotion?: boolean | "respect" | "ignore";
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
  attributes?: HTMLAttributes<HTMLElement> & Record<`data-${string}`, string | number | boolean | undefined>;
  background?: string;
  /** Corner radius of the orbit container. `radius` is the orbit distance. */
  borderRadius?: number | string;
  gradient?: boolean;
  gradientFrom?: string;
  gradientTo?: string;
}

/* Space durations (seconds) and orbit radius as a fraction of the stage. */
const spaceSpec: Record<OrbitVariant, { duration: number; ratio: number }> = {
  ring: { duration: 3.2, ratio: 0.38 },
  planet: { duration: 3.6, ratio: 0.42 },
  satellite: { duration: 5, ratio: 0.38 },
  vinyl: { duration: 7, ratio: 0.44 },
  avatar: { duration: 9, ratio: 42 / 92 },
  logo: { duration: 3.2, ratio: 0.4 },
  particle: { duration: 5, ratio: 43 / 92 },
  equalizer: { duration: 0.9, ratio: 36 / 92 },
};
const satelliteColors = ["var(--stackdiorama-coral)", "var(--stackdiorama-orange)", "var(--stackdiorama-teal)", "var(--stackdiorama-gold)", "var(--stackdiorama-slate)"];

/* Particle rings exactly as the Space tile: angle, dot size at 92px, color. */
const particleRings: { duration: number; reverse?: boolean; radiusRatio: number; dots: [number, number, string][] }[] = [
  { duration: 12, radiusRatio: 1, dots: [[0, 5, "gold"], [70, 4, "orange"], [150, 6, "coral"], [225, 4, "teal"], [300, 5, "orange"]] },
  { duration: 8, reverse: true, radiusRatio: 31 / 43, dots: [[30, 6, "coral"], [130, 4, "gold"], [210, 5, "teal"], [320, 4, "orange"]] },
  { duration: 5, radiusRatio: 19 / 43, dots: [[0, 5, "teal"], [120, 4, "coral"], [240, 5, "gold"]] },
];

export function Orbit({
  variant = "avatar", size = 160, speed, radius, count, images = [], centerImage, center,
  color, paused = false, pauseOnHover = true, reducedMotion = "respect",
  className = "", style, children, attributes, background, borderRadius,
  gradient, gradientFrom, gradientTo,
}: OrbitProps) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const [hovered, setHovered] = useState(false);
  const [systemReduced, setSystemReduced] = useState(false);
  useEffect(() => {
    if (reducedMotion !== "respect") return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setSystemReduced(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, [reducedMotion]);
  const reduced = reducedMotion === true || (reducedMotion === "respect" && systemReduced);
  // Unknown variant strings from plain JS callers fall back instead of crashing.
  const safeVariant: OrbitVariant = Object.prototype.hasOwnProperty.call(spaceSpec, variant) ? variant : "avatar";
  const spec = spaceSpec[safeVariant];
  // SMIL animateMotion ignores CSS animation-play-state, so planet and
  // satellite motion must be withheld while paused, hovered or reduced.
  const motionPaused = paused || reduced || (pauseOnHover && hovered);
  const safeSize = Number.isFinite(size) && size > 0 ? size : 160;
  const duration = speed !== undefined && Number.isFinite(speed) && speed > 0 ? speed : spec.duration;
  const orbitRadius = radius !== undefined && Number.isFinite(radius) && radius >= 0 ? radius : safeSize * spec.ratio;
  const scale = safeSize / 92;
  const accent = color ?? "var(--stackdiorama-coral)";
  const ringStroke = "var(--stackdiorama-border-2)";

  const centerNode = center ?? (centerImage
    ? <img src={centerImage} alt="" className="stackdiorama-orbit__core-img" style={{ width: safeSize * (44 / 92), height: safeSize * (44 / 92), margin: -(safeSize * (22 / 92)) }} />
    : null);

  let stage: ReactNode;
  if (safeVariant === "ring" || safeVariant === "planet" || safeVariant === "satellite" || safeVariant === "vinyl" || safeVariant === "logo") {
    const r = (orbitRadius / safeSize) * 100;
    stage = (
      <svg viewBox="0 0 100 100" aria-hidden="true" className="stackdiorama-orbit__svg">
        {safeVariant === "ring" && (<>
          <circle cx="50" cy="50" r={r} fill="none" stroke={safePaint(ringStroke)} strokeWidth="1.6" />
          <circle cx="50" cy="50" r="13" fill="var(--stackdiorama-surface-2)" stroke={safePaint(ringStroke)} />
          <circle cx="50" cy="50" r="4" fill={safePaint(accent)} />
          <g className="stackdiorama-orbit__rot" style={{ animationDuration: `${duration}s` }}>
            <circle cx="50" cy={50 - r} r="6" fill={safePaint(accent)} />
            <circle cx="50" cy={50 - r} r="6" fill="var(--stackdiorama-orange)" opacity=".35" transform="rotate(-26 50 50)" />
          </g>
        </>)}
        {safeVariant === "planet" && (<>
          <defs>
            <linearGradient id={`stackdiorama-planet-${uid}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#FFC145" /><stop offset=".55" stopColor="#FF8A47" /><stop offset="1" stopColor="#FF5A5F" />
            </linearGradient>
          </defs>
          <ellipse cx="50" cy="50" rx={r} ry={r * (15 / 42)} transform="rotate(-18 50 50)" fill="none" stroke={safePaint(ringStroke)} strokeWidth="1.6" />
          <circle cx="50" cy="50" r="17" fill={safePaint(color ?? `url(#stackdiorama-planet-${uid})`)} />
          <circle cx="44" cy="44" r="4.5" fill="#fff" opacity=".35" />
          <g transform="rotate(-18 50 50)">
            <circle r="5" fill="var(--stackdiorama-teal)">
              {motionPaused ? null : (
                <animateMotion dur={`${duration}s`} repeatCount="indefinite" path={`M${50 - r},50 a${r},${r * (15 / 42)} 0 1,0 ${r * 2},0 a${r},${r * (15 / 42)} 0 1,0 ${-r * 2},0`} />
              )}
            </circle>
          </g>
        </>)}
        {safeVariant === "satellite" && (<>
          <circle cx="50" cy="50" r={r} fill="none" stroke="var(--stackdiorama-faint)" strokeWidth="1.4" strokeDasharray="3 5" opacity=".65" />
          <circle cx="50" cy="50" r="16" fill={safePaint(color ?? "var(--stackdiorama-teal)")} opacity=".9" />
          <path d="M38 44a14 14 0 0 1 10-6M40 58a14 14 0 0 0 12 4" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" opacity=".55" />
          <g>
            {motionPaused ? null : (
              <animateMotion dur={`${duration}s`} repeatCount="indefinite" rotate="auto" path={`M50,${50 - r} a${r},${r} 0 1,1 -0.01,0`} />
            )}
            <rect x="-4" y="-4" width="8" height="8" rx="2" fill="var(--stackdiorama-text)" />
            <rect x="-13" y="-2.6" width="7" height="5.2" rx="1" fill="var(--stackdiorama-orange)" />
            <rect x="6" y="-2.6" width="7" height="5.2" rx="1" fill="var(--stackdiorama-orange)" />
          </g>
        </>)}
        {safeVariant === "vinyl" && (<>
          <circle cx="50" cy="50" r={r} fill="none" stroke="var(--stackdiorama-faint)" strokeWidth="1.4" strokeDasharray="3 5" opacity=".65" />
          <g className="stackdiorama-orbit__rot" style={{ animationDuration: `${duration}s` }}>
            <circle cx="50" cy="50" r="34" fill="#282D35" />
            <circle cx="50" cy="50" r="27" fill="none" stroke="#fff" strokeWidth="1.2" opacity=".18" />
            <circle cx="50" cy="50" r="20" fill="none" stroke="#fff" strokeWidth="1.2" opacity=".14" />
            <circle cx="50" cy="50" r="11" fill={safePaint(accent)} />
            <circle cx="50" cy="50" r="2.6" fill="#fff" />
            <circle cx="50" cy="24" r="2.2" fill="#fff" opacity=".7" />
          </g>
          <g className="stackdiorama-orbit__rot-rev" style={{ animationDuration: `${duration * (4.5 / 7)}s` }}>
            <circle cx="50" cy={50 - r} r="4.5" fill="var(--stackdiorama-gold)" />
          </g>
        </>)}
        {safeVariant === "logo" && (<>
          <circle cx="50" cy="50" r={r} fill="none" stroke={safePaint(ringStroke)} strokeWidth="1.6" />
          <g transform="translate(33 30) scale(0.048)">
            <path fill="#FFC145" d="m711 565-86-49-87 49 36 25-219 126-218-124 33-23-88-50-80 42-2 66 355 200 355-201Z" />
            <path fill="#FF8A47" d="m711 386-89-50-89 51 46 28-226 128-222-127 44-28-88-50-86 48-1 63 78 50 276 154 356-204Z" />
            <path fill="#FF5A5F" d="M360 0 162 110l-1 57 52 29 146-82 207 122-211 123L49 180 0 208l2 60 351 201 358-205v-60Z" />
            <path fill="#FF8A47" d="m214 256 88 52 54-29 54 29 90-51-142-82Z" />
          </g>
          <g className="stackdiorama-orbit__rot" style={{ animationDuration: `${duration}s` }}>
            <circle cx="50" cy={50 - r} r="5" fill={safePaint(accent)} />
            <circle cx="50" cy={50 - r} r="4" fill="var(--stackdiorama-gold)" transform="rotate(120 50 50)" />
            <circle cx="50" cy={50 - r} r="4.5" fill="var(--stackdiorama-teal)" transform="rotate(240 50 50)" />
          </g>
        </>)}
      </svg>
    );
  } else if (safeVariant === "avatar") {
    const total = count !== undefined && Number.isFinite(count) ? Math.min(64, Math.max(0, Math.floor(count) || 0)) : Math.min(64, images.length || 3);
    const sat = safeSize * (24 / 92);
    stage = (<>
      {centerNode ?? <span className="stackdiorama-orbit__core-img" style={{ width: safeSize * (44 / 92), height: safeSize * (44 / 92), margin: -(safeSize * (22 / 92)), background: safeBackground(accent) }} />}
      <div className="stackdiorama-orbit__ava-ring" style={{ width: orbitRadius * 2, height: orbitRadius * 2, margin: -orbitRadius, animationDuration: `${duration}s` }}>
        {Array.from({ length: total }, (_, i) => {
          const src = images.length ? images[i % images.length] : "";
          return (
            <span key={i} className="stackdiorama-orbit__ava" style={{ width: sat, height: sat, margin: -sat / 2, transform: `rotate(${(360 / total) * i}deg) translateY(${-orbitRadius}px)` }}>
              {src
                ? <img src={src} alt="" style={{ animationDuration: `${duration}s`, animationDelay: `${(-duration / total) * i}s` }} />
                : <span className="stackdiorama-orbit__ava-dot" style={{ background: safeBackground(color ?? satelliteColors[i % satelliteColors.length]), animationDuration: `${duration}s`, animationDelay: `${(-duration / total) * i}s` }} />}
            </span>
          );
        })}
      </div>
    </>);
  } else if (safeVariant === "particle") {
    stage = (<>
      {particleRings.map((ring, ri) => (
        <div key={ri} className={`stackdiorama-orbit__p-ring${ring.reverse ? " stackdiorama-orbit__p-ring--rev" : ""}`} style={{ animationDuration: `${duration * (ring.duration / 5)}s` }}>
          {ring.dots.map(([angle, dot, name], di) => (
            <span key={di} className="stackdiorama-orbit__p" style={{
              width: dot * scale, height: dot * scale, margin: -(dot * scale) / 2,
              background: safeBackground(color ?? `var(--stackdiorama-${name})`),
              transform: `rotate(${angle}deg) translateY(${-orbitRadius * ring.radiusRatio}px)`,
            }} />
          ))}
        </div>
      ))}
      {centerNode ?? <span className="stackdiorama-orbit__p" style={{ width: 12 * scale, height: 12 * scale, margin: -6 * scale, background: safeBackground(color ?? "var(--stackdiorama-grad)") }} />}
    </>);
  } else {
    /* equalizer: 16 bars around a circle, staggered pulse */
    stage = (<>
      {Array.from({ length: 16 }, (_, i) => (
        <span key={i} className="stackdiorama-orbit__eq-bar" style={{
          width: 4 * scale, height: 14 * scale, margin: `${-7 * scale}px 0 0 ${-2 * scale}px`,
          transform: `rotate(${i * 22.5}deg) translateY(${-orbitRadius}px)`,
        }}>
          <i style={{ background: safeBackground(color ? safeGradient(`linear-gradient(180deg, var(--stackdiorama-gold), ${color})`) : undefined), animationDuration: `${duration}s`, animationDelay: `${i * 0.07}s` }} />
        </span>
      ))}
      {centerNode ?? (
        <span className="stackdiorama-orbit__eq-core" style={{ width: 34 * scale, height: 34 * scale, margin: -17 * scale, color: optionalColor(accent) }}>
          <svg viewBox="0 0 24 24" width={15 * scale} height={15 * scale} aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor" /></svg>
        </span>
      )}
    </>);
  }

  return (
    <div
      {...attributes}
      className={`stackdiorama-orbit relative inline-block stackdiorama-orbit--${safeVariant} ${attributes?.className ?? ""} ${className}`.trim()}
      style={customStyle(
        { width: safeSize, height: safeSize, color: optionalColor(color), ...attributes?.style, ...style },
        { background: safeBackground(background), radius: borderRadius, gradient, gradientFrom, gradientTo },
        style,
      )}
      onMouseEnter={(event) => { setHovered(true); attributes?.onMouseEnter?.(event); }}
      onMouseLeave={(event) => { setHovered(false); attributes?.onMouseLeave?.(event); }}
      data-pause-on-hover={pauseOnHover || undefined}
      data-paused={paused || undefined}
      data-reduced-motion={reduced || undefined}
      role={attributes?.role ?? "img"}
      aria-label={attributes?.["aria-label"] ?? `${safeVariant} orbit`}
    >
      {stage}
      {safeVariant !== "avatar" && safeVariant !== "particle" && safeVariant !== "equalizer" && centerNode && (
        <div className="stackdiorama-orbit__center absolute inset-[0] grid [place-items:center]">{centerNode}</div>
      )}
      {children}
    </div>
  );
}

export default Orbit;
