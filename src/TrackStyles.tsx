import { useState } from "react";
import type { CSSProperties, HTMLAttributes, MouseEventHandler, ReactNode } from "react";
import { HeartIcon } from "./Icons/HeartIcon";
import { PauseIcon } from "./Icons/PauseIcon";
import { PlayIcon } from "./Icons/PlayIcon";
import type { Track } from "./TrackList";

import { customStyle, optionalColor, safeBackground, safeGradient, safeStyleValue } from "./customize";

export const trackRowStyles = [
  "row", "compact", "card", "detailed", "minimal", "numbered",
  "thunder", "laser", "dot", "cubic", "particle", "waveform",
  "comfortable", "radio-row",
] as const;
/** The twelve row styles from the Space picker, in picker order. */
export const trackStylePickerStyles: TrackRowStyle[] = [
  "thunder", "laser", "dot", "cubic", "particle", "waveform",
  "compact", "comfortable", "card", "minimal", "numbered", "radio-row",
];
export type TrackRowStyle = (typeof trackRowStyles)[number];
export const trackStylesSizes = ["sm", "md", "lg"] as const;
export type TrackStylesSize = (typeof trackStylesSizes)[number];

export interface StyledTrack extends Track {
  album?: string;
  plays?: string;
  explicit?: boolean;
  liked?: boolean;
  disabled?: boolean;
  /** Waveform peaks from 0 to 1 for the viz row styles. */
  peaks?: number[];
  /** Played position from 0 to 100 for this row when active. */
  progress?: number;
}

export interface TrackStylesProps {
  tracks: StyledTrack[];
  /** Row layout. Controlled when set; otherwise the picker (if shown) drives it. */
  variant?: TrackRowStyle;
  defaultVariant?: TrackRowStyle;
  /** Styles offered by the built-in picker. */
  variants?: TrackRowStyle[];
  showStylePicker?: boolean;
  onVariantChange?: (variant: TrackRowStyle) => void;
  activeId?: string;
  playing?: boolean;
  loadingId?: string;
  /** Played position from 0 to 100 on the active row (viz styles). */
  progress?: number;
  selectedId?: string;
  onSelect?: (track: StyledTrack) => void;
  /** Fires with the newly selected track, alongside onSelect. */
  onChange?: (track: StyledTrack) => void;
  onPlay?: (track: StyledTrack) => void;
  onPause?: (track: StyledTrack) => void;
  onLike?: (track: StyledTrack) => void;
  showLike?: boolean;
  size?: TrackStylesSize;
  playIcon?: ReactNode;
  pauseIcon?: ReactNode;
  likeIcon?: ReactNode;
  /** Shown in place of missing artwork (except in the minimal variant). */
  artworkPlaceholder?: ReactNode;
  onClick?: MouseEventHandler<HTMLDivElement>;
  /** Extra per-track actions rendered at the end of each row. */
  renderActions?: (track: StyledTrack) => ReactNode;
  header?: ReactNode;
  emptyLabel?: ReactNode;
  color?: string;
  background?: string;
  radius?: number | string;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
  attributes?: HTMLAttributes<HTMLElement> & Record<`data-${string}`, string | number | boolean | undefined>;
  gradient?: boolean;
  gradientFrom?: string;
  gradientVia?: string;
  gradientTo?: string;
}

const variantLabels: Record<TrackRowStyle, string> = {
  row: "Row", compact: "Compact", card: "Card",
  detailed: "Detailed", minimal: "Minimal", numbered: "Numbered",
  thunder: "Thunder", laser: "Laser", dot: "Dot", cubic: "Cubic",
  particle: "Particle", waveform: "Waveform",
  comfortable: "Comfortable", "radio-row": "Radio Row",
};
const vizStyles: TrackRowStyle[] = ["thunder", "laser", "dot", "cubic", "particle", "waveform"];
function vizHeights(track: StyledTrack, index: number): number[] {
  if (track.peaks && track.peaks.length) {
    return Array.from({ length: 28 }, (_, i) => {
      const peak = track.peaks?.[Math.floor(i / 28 * (track.peaks?.length ?? 1))] ?? 0;
      return Math.max(8, Math.min(100, (Number.isFinite(peak) ? peak : 0) * 100));
    });
  }
  return Array.from({ length: 28 }, (_, i) =>
    Math.round(24 + 58 * Math.abs(Math.sin((index + 3) * 1.7 + i * 0.62))
      * (0.55 + 0.45 * Math.sin(i * 0.21 + index))));
}

export function TrackStyles({
  tracks, variant, defaultVariant = "comfortable",
  variants = trackStylePickerStyles,
  showStylePicker = false, onVariantChange,
  activeId, playing = false, loadingId, progress, selectedId, onSelect, onChange, onPlay, onPause, onLike,
  showLike = false, size = "md", playIcon, pauseIcon, likeIcon, artworkPlaceholder, onClick,
  renderActions, header,
  emptyLabel = "No tracks", color, background, radius = 12,
  className = "", style, children, attributes, gradient, gradientFrom, gradientVia, gradientTo,
}: TrackStylesProps) {
  const [internalVariant, setInternalVariant] = useState<TrackRowStyle>(defaultVariant);
  const [internalSelected, setInternalSelected] = useState<string | undefined>(undefined);
  const [internalLiked, setInternalLiked] = useState<Record<string, boolean>>({});
  const rawVariant = variant ?? internalVariant;
  const currentVariant = variantLabels[rawVariant] ? rawVariant : "row";
  const currentSelected = selectedId ?? internalSelected;

  const pickVariant = (next: TrackRowStyle) => {
    if (variant === undefined) setInternalVariant(next);
    onVariantChange?.(next);
  };
  const select = (track: StyledTrack) => {
    if (track.disabled) return;
    if (selectedId === undefined) setInternalSelected(track.id);
    onSelect?.(track);
    onChange?.(track);
  };

  const accent = color ?? "#FF5A5F";
  const scale = size === "sm" ? 0.8 : size === "lg" ? 1.25 : 1;
  const artRadius = typeof radius === "number" ? Math.min(radius, 10) : radius;
  const rootBackground = gradient
    ? safeGradient(`linear-gradient(135deg, ${gradientFrom ?? "#FF5A5F"}${gradientVia ? `, ${gradientVia}` : ""}, ${gradientTo ?? "#FF8A47"})`)
    : background;
  const isCard = currentVariant === "card";
  const isCompact = currentVariant === "compact" || currentVariant === "minimal";
  const isViz = vizStyles.includes(currentVariant);
  const isDark = currentVariant === "thunder" || currentVariant === "laser";
  const isRadio = currentVariant === "radio-row";
  const artSize = Math.round((isCard ? 64 : currentVariant === "comfortable" ? 60 : isCompact ? 36 : 48) * scale);
  const playSize = Math.round((isCompact ? 32 : 40) * scale);

  return (
    <div {...attributes} onClick={onClick ?? attributes?.onClick}
      className={`[font-family:var(--stackdiorama-font)] [color:var(--stackdiorama-text)] stackdiorama-track-styles stackdiorama-track-styles--${currentVariant} stackdiorama-track-styles--${size} ${attributes?.className ?? ""} ${className}`.trim()}
      style={customStyle({ background: safeBackground(rootBackground), borderRadius: radius, ...attributes?.style }, {}, style)}>
      {header || showStylePicker ? (
        <div className="stackdiorama-track-styles__header"
          style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, flexWrap: "wrap", marginBottom: 12 }}>
          <div>{header}</div>
          {showStylePicker ? (
            <div className="stackdiorama-track-styles__picker" role="group" aria-label="Track row style"
              style={{ display: "inline-flex", gap: 4, flexWrap: "wrap", padding: 4, border: "1px solid var(--stackdiorama-border, #e4e7ec)", borderRadius: 10, background: "var(--stackdiorama-surface, #fff)" }}>
              {variants.map((option) => (
                <button key={option} type="button" aria-pressed={option === currentVariant}
                  className={`stackdiorama-track-styles__picker-option focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:[outline-color:var(--stackdiorama-orange)]${option === currentVariant ? " is-active" : ""}`}
                  onClick={() => pickVariant(option)}
                  style={{
                    border: 0, cursor: "pointer", font: "inherit", fontSize: 13, fontWeight: 600,
                    borderRadius: 7, padding: "4px 12px",
                    background: safeBackground(option === currentVariant ? accent : "transparent"),
                    color: optionalColor(option === currentVariant ? "#fff" : "var(--stackdiorama-muted, #667085)"),
                  }}>
                  {variantLabels[option] ?? option}
                </button>
              ))}
            </div>
          ) : null}
        </div>
      ) : null}

      {tracks.length === 0 ? (
        <p className="stackdiorama-track-styles__empty" style={{ margin: 0, color: "var(--stackdiorama-muted, #667085)" }}>{emptyLabel}</p>
      ) : (
        <div className="list-none [margin:var(--stackdiorama-space-3)_0_0] p-0 grid [gap:var(--stackdiorama-space-2)]" role="listbox" aria-label="Tracks"
          style={{
            display: "grid", gap: isCard ? 12 : isCompact ? 2 : 6,
            gridTemplateColumns: isCard ? "repeat(auto-fill, minmax(min(260px, 100%), 1fr))" : undefined,
          }}>
          {tracks.map((track, index) => {
            const active = track.id === activeId;
            const selected = track.id === currentSelected;
            const loading = track.id === loadingId;
            const isPlaying = active && playing;
            const liked = track.liked ?? internalLiked[track.id] ?? false;
            return (
              <div key={track.id} role="option" aria-selected={selected} aria-disabled={track.disabled || undefined}
                tabIndex={track.disabled ? -1 : 0}
                className={`flex items-center [gap:var(--stackdiorama-space-3)] [padding:var(--stackdiorama-space-3)] [border:1px_solid_var(--stackdiorama-border)] [border-radius:var(--stackdiorama-radius-lg)] [background:var(--stackdiorama-surface)] stackdiorama-track-styles__row stackdiorama-track-styles__row--${currentVariant} focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:[outline-color:var(--stackdiorama-orange)]${active ? " is-active" : ""}${selected ? " is-selected" : ""}${isPlaying ? " is-playing" : ""}`}
                onClick={() => select(track)}
                onDoubleClick={() => { if (!track.disabled) onPlay?.(track); }}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    select(track);
                    return;
                  }
                  if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) return;
                  event.preventDefault();
                  const rows = Array.from(event.currentTarget.parentElement?.children ?? [])
                    .filter((row): row is HTMLElement => row instanceof HTMLElement && row.getAttribute("aria-disabled") !== "true");
                  const at = rows.indexOf(event.currentTarget);
                  const next = event.key === "Home" ? rows[0]
                    : event.key === "End" ? rows[rows.length - 1]
                    : rows[at + (event.key === "ArrowDown" ? 1 : -1)];
                  next?.focus();
                }}
                style={{
                  display: "flex", alignItems: "center", gap: isCompact ? 10 : 12, minWidth: 0,
                  padding: isCard ? Math.round(14 * scale) : isCompact ? `${Math.round(6 * scale)}px ${Math.round(10 * scale)}px` : `${Math.round(10 * scale)}px ${Math.round(12 * scale)}px`,
                  borderRadius: isRadio ? 999 : currentVariant === "cubic" ? 6 : radius,
                  cursor: safeStyleValue(track.disabled ? "not-allowed" : "pointer"),
                  opacity: track.disabled ? 0.5 : 1,
                  border: safeStyleValue(isCard || selected || active || isDark
                    ? `1px solid ${selected || active ? accent : isDark ? "#343a44" : "var(--stackdiorama-border, #e4e7ec)"}` : "1px solid transparent"),
                  background: safeBackground(currentVariant === "thunder"
                    ? "linear-gradient(120deg,#20242c,#2e333d)"
                    : currentVariant === "laser" ? "#101318"
                    : selected || active
                      ? `color-mix(in srgb, ${accent} 9%, var(--stackdiorama-surface, #fff))`
                      : isCard ? "var(--stackdiorama-surface, #fff)" : "transparent"),
                  color: optionalColor(isDark ? "#fff" : "var(--stackdiorama-text, #282D35)"),
                }}>
                {currentVariant === "numbered" ? (
                  <span className="stackdiorama-track-styles__index" aria-hidden="true"
                    style={{ flex: "none", width: 28, textAlign: "right", fontWeight: 700, color: optionalColor(active ? accent : "var(--stackdiorama-muted, #667085)") }}>
                    {isPlaying ? <PauseIcon /> : index + 1}
                  </span>
                ) : null}
                {currentVariant !== "minimal" && track.artwork ? (
                  <img className="stackdiorama-track-styles__art" src={track.artwork} alt="" loading="lazy"
                    style={{ width: artSize, height: artSize, flex: "none", objectFit: "cover", borderRadius: isRadio ? "50%" : artRadius }} />
                ) : currentVariant !== "minimal" && artworkPlaceholder ? (
                  <span className="stackdiorama-track-styles__art-placeholder" aria-hidden="true"
                    style={{ width: artSize, height: artSize, flex: "none", display: "inline-flex", alignItems: "center", justifyContent: "center", overflow: "hidden", borderRadius: artRadius, background: "var(--stackdiorama-surface-2, #f2f4f7)", color: "var(--stackdiorama-muted, #667085)" }}>
                    {artworkPlaceholder}
                  </span>
                ) : null}
                <button type="button" className="stackdiorama-track-styles__play focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:[outline-color:var(--stackdiorama-orange)]" disabled={loading || track.disabled}
                  aria-label={loading ? `Loading ${track.title}` : isPlaying ? `Pause ${track.title}` : `Play ${track.title}`}
                  aria-busy={loading || undefined}
                  onClick={(event) => { event.stopPropagation(); select(track); if (track.id === activeId && playing && onPause) onPause(track); else onPlay?.(track); }}
                  style={{
                    flex: "none", display: "inline-flex", alignItems: "center", justifyContent: "center",
                    width: playSize, height: playSize, borderRadius: "50%",
                    border: 0, cursor: safeStyleValue(loading || track.disabled ? "not-allowed" : "pointer"), font: "inherit",
                    background: safeBackground(active ? accent : `color-mix(in srgb, ${accent} 14%, var(--stackdiorama-surface, #fff))`),
                    color: optionalColor(active ? "#fff" : accent),
                  }}>
                  {loading
                    ? <span className="stackdiorama-spinner w-[16px] h-[16px] [border:2px_solid_currentColor] [border-top-color:transparent] rounded-full [animation:stackdiorama-spin_.7s_linear_infinite]" aria-hidden="true" />
                    : isPlaying ? pauseIcon ?? <PauseIcon /> : playIcon ?? <PlayIcon />}
                </button>
                <div className="flex-1 min-w-[0] grid [gap:var(--stackdiorama-space-1)]" style={{ flex: "1 1 auto", minWidth: 0 }}>
                  <strong className="m-0"
                    style={{ display: "flex", alignItems: "center", gap: 8, fontSize: size === "sm" ? 13 : size === "lg" ? 16 : 14, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", color: optionalColor(active ? accent : undefined) }}>
                    <span style={{ overflow: "hidden", textOverflow: "ellipsis" }}>{track.title}</span>
                    {track.explicit ? (
                      <span aria-label="Explicit" style={{ flex: "none", fontSize: 10, fontWeight: 700, border: "1px solid currentColor", borderRadius: 3, padding: "0 4px" }}>E</span>
                    ) : null}
                    {isPlaying ? (
                      <span className="stackdiorama-track-styles__eq" aria-hidden="true"
                        style={{ flex: "none", display: "inline-flex", alignItems: "flex-end", gap: 2, height: 12 }}>
                        {[5, 11, 7].map((height, bar) => (
                          <span key={bar} style={{ width: 3, height, borderRadius: 2, background: safeBackground(accent) }} />
                        ))}
                      </span>
                    ) : null}
                  </strong>
                  {track.artist && currentVariant !== "minimal" ? (
                    <small className="m-0"
                      style={{ display: "block", color: optionalColor(isDark ? "#a6aebb" : "var(--stackdiorama-muted, #667085)"), overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                      {track.artist}
                      {currentVariant === "detailed" && track.album ? ` - ${track.album}` : ""}
                    </small>
                  ) : null}
                  {isViz ? (() => {
                    const played = active
                      ? Math.max(0, Math.min(100, track.progress ?? progress ?? 0)) : 0;
                    if (currentVariant === "laser") {
                      return (
                        <span aria-hidden="true" className="stackdiorama-track-styles__viz"
                          style={{ display: "flex", alignItems: "center", height: 14, marginTop: 7 }}>
                          <span style={{ flex: 1, height: 2, borderRadius: 99, background: "#2c323c", position: "relative", overflow: "hidden" }}>
                            <i style={{ position: "absolute", inset: "0 auto 0 0", width: `${played}%`, background: safeBackground(accent), borderRadius: 99, boxShadow: safeStyleValue(`0 0 8px ${accent}`) }} />
                          </span>
                        </span>
                      );
                    }
                    const heights = vizHeights(track, index);
                    const dotStyle = currentVariant === "dot" || currentVariant === "particle";
                    return (
                      <span aria-hidden="true" className="stackdiorama-track-styles__viz"
                        style={{ display: "flex", alignItems: dotStyle ? "center" : "flex-end", gap: dotStyle ? 5 : 2,
                          height: currentVariant === "thunder" ? 30 : dotStyle ? 32 : 26, marginTop: 7,
                          justifyContent: dotStyle ? "space-between" : undefined }}>
                        {heights.map((height, bar) => {
                          const done = (bar + 1) / heights.length * 100 <= played;
                          return (
                            <i key={bar} className={done ? "done" : undefined}
                              style={dotStyle
                                ? { flex: "none", width: 6, height: 6, borderRadius: "50%",
                                    transform: `translateY(${(50 - height) * 0.3}px)`,
                                    background: safeBackground(done ? accent : "var(--stackdiorama-faint, #98a0ac)"), opacity: done ? 1 : 0.5 }
                                : { flex: 1, minWidth: 2, height: `${height}%`,
                                    borderRadius: currentVariant === "cubic" ? 0 : 2,
                                    transform: currentVariant === "thunder" ? "skewX(-14deg)" : undefined,
                                    background: safeBackground(currentVariant === "thunder"
                                      ? "linear-gradient(180deg,var(--stackdiorama-gold, #ffc145),var(--stackdiorama-coral, #ff5a5f))"
                                      : done ? accent : "var(--stackdiorama-faint, #98a0ac)"),
                                    opacity: done ? 1 : currentVariant === "thunder" ? 0.32 : 0.5 }} />
                          );
                        })}
                      </span>
                    );
                  })() : null}
                </div>
                {isRadio && active ? (
                  <span className="stackdiorama-track-styles__live"
                    style={{ flex: "none", display: "inline-flex", alignItems: "center", gap: 6, fontSize: 10, fontWeight: 800, letterSpacing: ".07em", color: optionalColor(accent) }}>
                    <span aria-hidden="true" style={{ width: 7, height: 7, borderRadius: "50%", background: safeBackground(accent) }} />
                    {loading ? "LOADING" : "ON AIR"}
                  </span>
                ) : null}
                {currentVariant === "detailed" && track.plays ? (
                  <span className="stackdiorama-track-styles__plays" style={{ flex: "none", color: "var(--stackdiorama-muted, #667085)", fontSize: 13 }}>
                    {track.plays} plays
                  </span>
                ) : null}
                {showLike ? (
                  <button type="button" className="stackdiorama-track-styles__like focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:[outline-color:var(--stackdiorama-orange)]" disabled={track.disabled} aria-pressed={liked}
                    aria-label={liked ? `Unlike ${track.title}` : `Like ${track.title}`}
                    onClick={(event) => {
                      event.stopPropagation();
                      if (track.liked === undefined) setInternalLiked((prev) => ({ ...prev, [track.id]: !liked }));
                      onLike?.(track);
                    }}
                    style={{
                      flex: "none", display: "inline-flex", border: 0, background: "transparent",
                      cursor: safeStyleValue(track.disabled ? "not-allowed" : "pointer"), font: "inherit", padding: 8,
                      color: optionalColor(liked ? accent : "var(--stackdiorama-muted, #667085)"),
                    }}>
                    {likeIcon ?? <HeartIcon />}
                  </button>
                ) : null}
                {track.duration && currentVariant !== "minimal" ? (
                  <span className="stackdiorama-track-styles__duration" style={{ flex: "none", color: "var(--stackdiorama-muted, #667085)", fontSize: 13, fontVariantNumeric: "tabular-nums" }}>
                    {track.duration}
                  </span>
                ) : null}
                {renderActions ? (
                  <span className="stackdiorama-track-styles__actions" style={{ flex: "none", display: "inline-flex", gap: 4 }}
                    onClick={(event) => event.stopPropagation()}>
                    {renderActions(track)}
                  </span>
                ) : null}
              </div>
            );
          })}
        </div>
      )}
      {children}
    </div>
  );
}

export default TrackStyles;
