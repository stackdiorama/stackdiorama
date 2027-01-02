import { safeColor, optionalColor, safeBackground, safeGradient } from "./customize";
import { useEffect, useRef } from "react";
import type { CSSProperties, HTMLAttributes, MouseEvent, ReactNode } from "react";
import { PauseIcon } from "./Icons/PauseIcon";
import { PlayIcon } from "./Icons/PlayIcon";

export interface Track {
  id: string;
  title: string;
  artist?: string;
  album?: string;
  genre?: string;
  format?: string;
  bitrate?: string | number;
  duration?: string;
  artwork?: string;
  /** Disabled tracks cannot be played, paused, or selected. */
  disabled?: boolean;
}

/**
 * Row layout: "default" is the Space row, "compact" shrinks the row,
 * artwork, and play button, "card" puts every row on a bordered surface,
 * and "plain" drops the hover background for divided lists.
 */
export const trackListStyleVariants = ["compact", "card"] as const;
export const trackListVariants = [
  "default", ...trackListStyleVariants, "plain",
] as const;
export type TrackListVariant = (typeof trackListVariants)[number];

/** Row scale; "sm" matches the compact variant metrics, "lg" enlarges them. */
export const trackListSizes = ["sm", "md", "lg"] as const;
export type TrackListSize = (typeof trackListSizes)[number];

type TrackAttributes = HTMLAttributes<HTMLElement> &
  Record<`data-${string}`, string | number | boolean | undefined>;

/** Shared customization accepted by both TrackList and TrackRow. */
interface TrackCustomizableProps {
  /** Accent color: active/hovered play button and active row marker. */
  color?: string;
  /** Row text color, for dark or gradient row backgrounds. */
  textColor?: string;
  /** Row background, used while the gradient is disabled. */
  background?: string;
  /** Enables the row background gradient instead of `background`. */
  gradient?: boolean;
  gradientFrom?: string;
  gradientVia?: string;
  gradientTo?: string;
  /** Row corner radius; overrides the variant radius. */
  radius?: number | string;
  variant?: TrackListVariant;
  /** Row scale; wins over the compact variant metrics when set. */
  size?: TrackListSize;
  /** Disables every row (list) or this row; track.disabled also applies. */
  disabled?: boolean;
  /** Fires on root clicks (play button included), alongside attributes.onClick. */
  onClick?: (event: MouseEvent<HTMLElement>) => void;
  /** Custom play/pause button content; playIcon/pauseIcon win per state. */
  icon?: ReactNode;
  playIcon?: ReactNode;
  pauseIcon?: ReactNode;
  /** Artwork tile content when a track has no artwork; null reserves the tile. */
  artworkPlaceholder?: ReactNode;
  className?: string;
  /** Explicit style wins over color/background/gradient/radius. */
  style?: CSSProperties;
  /** Extra content rendered after the rows (list) or duration (row). */
  children?: ReactNode;
  /** Custom attributes spread on the root element. */
  attributes?: TrackAttributes;
}

export interface TrackRowProps extends TrackCustomizableProps {
  track: Track;
  active?: boolean;
  playing?: boolean;
  loading?: boolean;
  onPlay?: (track: Track) => void;
  onPause?: (track: Track) => void;
  onSelect?: (track: Track) => void;
  /** Fires when a row that is not active is activated. */
  onTrackChange?: (track: Track, previous?: Track) => void;
  /** Buffering (`loading`) state changes; not fired for the initial state. */
  onBuffering?: (buffering: boolean, track: Track) => void;
  /** Alias for onBuffering; both fire, as on Player and AudioBar. */
  onBuffer?: (buffering: boolean, track: Track) => void;
}

export interface TrackListProps extends TrackCustomizableProps {
  tracks: Track[];
  activeId?: string;
  playing?: boolean;
  loadingId?: string;
  onPlay?: (track: Track) => void;
  onPause?: (track: Track) => void;
  onSelect?: (track: Track) => void;
  /** Fires when a track other than `activeId` is activated. */
  onTrackChange?: (track: Track, previous?: Track) => void;
  /** Buffering (`loadingId`) state changes per track; not fired initially. */
  onBuffering?: (buffering: boolean, track: Track) => void;
  /** Alias for onBuffering; both fire, as on Player and AudioBar. */
  onBuffer?: (buffering: boolean, track: Track) => void;
}

function rowBackground(props: Pick<TrackRowProps, "background" | "gradient" | "gradientFrom" | "gradientVia" | "gradientTo">) {
  return props.gradient
    ? safeGradient(`linear-gradient(120deg, ${safeColor(props.gradientFrom, "#FF5A5F")}, ${safeColor(props.gradientVia, "#FF8A47")} 55%, ${safeColor(props.gradientTo, "#FFC145")})`)
    : props.background;
}

/**
 * Space `.ts-row` / `.mp3-row`: 64px row, 10px radius, transparent border,
 * surface-2 hover, coral-tinted active row, 44px artwork, and a 38px round
 * play button that is surface/bordered idle and coral when active or hovered.
 * The row click is a mouse convenience; the play button is the keyboard
 * control, so the row itself stays out of the tab order.
 */
export function TrackRow({
  track, active, playing, loading, onPlay, onPause, onSelect, onTrackChange,
  onBuffering, onBuffer,
  icon, playIcon, pauseIcon, artworkPlaceholder,
  color, textColor, background, radius, variant = "default", size, disabled,
  onClick, className = "", style, children, attributes,
  gradient, gradientFrom, gradientVia, gradientTo,
}: TrackRowProps) {
  const accent = color ?? "var(--stackdiorama-coral-strong, #C22E35)";
  const interactive = Boolean(onPlay || onPause || onSelect || onTrackChange);
  const isDisabled = Boolean(disabled || track.disabled);
  const scale = size ?? (variant === "compact" ? "sm" : "md");
  const buffering = Boolean(loading);
  const previousBuffering = useRef({ buffering, trackId: track.id });
  useEffect(() => {
    const previous = previousBuffering.current;
    if (previous.buffering === buffering && previous.trackId === track.id) return;
    previousBuffering.current = { buffering, trackId: track.id };
    // A loadingId switch reports the new track buffering; the row that
    // stopped loading reports false through its own effect.
    onBuffering?.(buffering, track);
    onBuffer?.(buffering, track);
  }, [buffering, track, onBuffering, onBuffer]);
  function activate() {
    if (loading || isDisabled) return;
    onSelect?.(track);
    if (!active) onTrackChange?.(track);
    // The active playing row is a pause control: never re-fire onPlay
    // just because the caller omitted onPause.
    if (active && playing) onPause?.(track);
    else onPlay?.(track);
  }
  function handleRowClick(event: MouseEvent<HTMLElement>) {
    attributes?.onClick?.(event);
    onClick?.(event);
    // Interactive children (a menu or download button in `children`) own
    // their click; it must not also play or pause the row. The play
    // button stops propagation, so it never reaches this handler.
    const target = event.target as HTMLElement | undefined;
    if (target?.closest?.("button, a, input, select, textarea, [role='button'], [role='link']")) return;
    if (interactive && !event.defaultPrevented) activate();
  }
  // An explicit backgroundColor/backgroundImage in attributes.style or style
  // wins over the gradient shorthand, which would otherwise paint over it.
  const explicitStyle = { ...attributes?.style, ...style };
  const computedBackground =
    gradient &&
    explicitStyle.background === undefined &&
    (explicitStyle.backgroundColor !== undefined ||
      explicitStyle.backgroundImage !== undefined)
      ? undefined
      : rowBackground({ background: safeBackground(background), gradient, gradientFrom, gradientVia, gradientTo });
  const bitrate = track.bitrate !== undefined && track.bitrate !== ""
    ? `${track.bitrate} kbps`
    : "";
  return (
    <div
      {...attributes}
      aria-current={active ? true : attributes?.["aria-current"]}
      aria-disabled={isDisabled ? true : attributes?.["aria-disabled"]}
      className={[
        `stackdiorama-track stackdiorama-track--${variant} stackdiorama-track--size-${scale} flex items-center w-full text-left [border:1px_solid_transparent] [color:var(--stackdiorama-text)] [font-family:var(--stackdiorama-font)] transition-[background,border-color] duration-150`,
        scale === "sm"
          ? "gap-[10px] min-h-[48px] px-[10px] py-[6px] rounded-[8px]"
          : scale === "lg"
            ? "gap-[14px] min-h-[76px] px-[14px] py-[12px] rounded-[12px]"
            : "gap-[12px] min-h-[64px] px-[12px] py-[10px] rounded-[10px]",
        variant === "card" && !active
          ? "[background:var(--stackdiorama-surface)] [border-color:var(--stackdiorama-border-2)]"
          : "",
        active
          ? "is-active stackdiorama-track--active [background:#FFF4F4] [border-color:#FFD7D8] dark:[background:#33222A] dark:[border-color:#4A2E35]"
          : variant === "plain" || isDisabled
            ? ""
            : "hover:[background:var(--stackdiorama-surface-2)]",
        interactive && !loading && !isDisabled ? "cursor-pointer" : "",
        loading && !isDisabled ? "cursor-wait" : "",
        isDisabled ? "is-disabled stackdiorama-track--disabled opacity-60 cursor-not-allowed" : "",
        attributes?.className ?? "",
        className,
      ].filter(Boolean).join(" ")}
      style={{
        background: safeBackground(computedBackground),
        borderRadius: radius,
        color: optionalColor(textColor),
        borderColor: optionalColor(active && color ? accent : undefined),
        ["--stackdiorama-track-accent" as string]: safeBackground(accent),
        ["--stackdiorama-track-muted" as string]: safeBackground(textColor
          ? `color-mix(in srgb, ${textColor} 75%, transparent)`
          : undefined),
        ...attributes?.style,
        ...style,
      }}
      onClick={interactive || onClick || attributes?.onClick ? handleRowClick : undefined}
    >
      <button
        type="button"
        className={[
          "stackdiorama-track__play inline-flex items-center justify-center p-0 rounded-full cursor-pointer flex-none shrink-0 [aspect-ratio:1] transition-[background,border-color,color] duration-150",
          scale === "sm"
            ? "w-[32px] h-[32px] min-w-[32px] min-h-[32px]"
            : scale === "lg"
              ? "w-[44px] h-[44px] min-w-[44px] min-h-[44px]"
              : "w-[38px] h-[38px] min-w-[38px] min-h-[38px]",
          "[border:1px_solid_var(--stackdiorama-border-2)] [background:var(--stackdiorama-surface)] [color:var(--stackdiorama-text)]",
          !isDisabled && !loading
            ? "hover:[background:var(--stackdiorama-track-accent)] hover:[border-color:var(--stackdiorama-track-accent)] hover:text-white"
            : "",
          active ? "[background:var(--stackdiorama-track-accent)] [border-color:var(--stackdiorama-track-accent)] text-white" : "",
          loading ? "cursor-wait opacity-80" : "",
          isDisabled ? "cursor-not-allowed" : "",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:[outline-color:var(--stackdiorama-orange)]",
        ].filter(Boolean).join(" ")}
        disabled={loading || isDisabled}
        aria-label={loading ? `Loading ${track.title}` : active && playing ? `Pause ${track.title}` : `Play ${track.title}`}
        aria-busy={loading || undefined}
        onClick={(event) => {
          event.stopPropagation();
          // Root handlers still observe the click, exactly once, and may
          // preventDefault to stop activation, as on a row click.
          attributes?.onClick?.(event);
          onClick?.(event);
          if (!event.defaultPrevented) activate();
        }}
      >
        {loading
          ? <span className="stackdiorama-spinner w-[17px] h-[17px] [border:2px_solid_currentColor] [border-top-color:transparent] rounded-full [animation:stackdiorama-spin_.7s_linear_infinite]" aria-hidden="true" />
          : active && playing ? pauseIcon ?? icon ?? <PauseIcon /> : playIcon ?? icon ?? <PlayIcon />}
      </button>
      {track.artwork
        ? <img className={`stackdiorama-track__artwork ${scale === "sm" ? "w-[36px] h-[36px] min-w-[36px] rounded-[7px]" : scale === "lg" ? "w-[52px] h-[52px] min-w-[52px] rounded-[10px]" : "w-[44px] h-[44px] min-w-[44px] rounded-[9px]"} object-cover flex-none`} src={track.artwork} alt="" loading="lazy" />
        : artworkPlaceholder !== undefined
          ? <span aria-hidden="true" className={`stackdiorama-track__artwork-placeholder grid [place-items:center] flex-none [background:var(--stackdiorama-surface-2)] [color:var(--stackdiorama-track-muted,var(--stackdiorama-muted))] ${scale === "sm" ? "w-[36px] h-[36px] min-w-[36px] rounded-[7px]" : scale === "lg" ? "w-[52px] h-[52px] min-w-[52px] rounded-[10px]" : "w-[44px] h-[44px] min-w-[44px] rounded-[9px]"}`}>{artworkPlaceholder}</span>
          : null}
      <div className="stackdiorama-track__meta grid min-w-0 flex-1">
        <strong className={`${scale === "lg" ? "text-[15px]" : "text-[14px]"} font-bold leading-[1.3] overflow-hidden text-ellipsis whitespace-nowrap`}>{track.title}</strong>
        {track.artist || track.album
          ? <small className="text-[12px] [color:var(--stackdiorama-track-muted,var(--stackdiorama-muted))] overflow-hidden text-ellipsis whitespace-nowrap">{[track.artist, track.album].filter(Boolean).join(" \u00b7 ")}</small>
          : null}
      </div>
      {track.genre
        ? <span className="hidden md:block flex-none text-[12.5px] font-semibold [color:var(--stackdiorama-track-muted,var(--stackdiorama-muted))]">{track.genre}</span>
        : null}
      {track.format || bitrate
        ? <span className="hidden md:block flex-none text-[11.5px] [font-family:var(--stackdiorama-font-mono)] [color:var(--stackdiorama-track-muted,var(--stackdiorama-muted))]">{[track.format, bitrate].filter(Boolean).join(" ")}</span>
        : null}
      {track.duration
        ? <span className="ml-auto flex-none text-[11.5px] [font-family:var(--stackdiorama-font-mono)] [color:var(--stackdiorama-track-muted,var(--stackdiorama-muted))]">{track.duration}</span>
        : null}
      {children}
    </div>
  );
}

/**
 * Customization props (color, textColor, background, gradient, radius,
 * variant, size, disabled, icon, artworkPlaceholder) apply to every row;
 * className, style, attributes, onClick, and children apply to the list
 * container itself.
 */
export function TrackList({
  tracks, activeId, playing = false, loadingId, onPlay, onPause, onSelect, onTrackChange,
  onBuffering, onBuffer,
  icon, playIcon, pauseIcon, artworkPlaceholder,
  color, textColor, background, radius, variant = "default", size, disabled,
  onClick, className = "", style, children, attributes,
  gradient, gradientFrom, gradientVia, gradientTo,
}: TrackListProps) {
  const previous = tracks.find((track) => track.id === activeId);
  const scale = size ?? (variant === "compact" ? "sm" : "md");
  return (
    <div
      {...attributes}
      aria-disabled={disabled ? true : attributes?.["aria-disabled"]}
      className={[
        `stackdiorama-track-list stackdiorama-track-list--${variant} stackdiorama-track-list--size-${scale} grid [font-family:var(--stackdiorama-font)]`,
        variant === "card" ? "gap-[8px]" : "gap-[2px]",
        attributes?.className ?? "",
        className,
      ].filter(Boolean).join(" ")}
      style={{ ...attributes?.style, ...style }}
      onClick={onClick || attributes?.onClick
        ? (event) => { attributes?.onClick?.(event); onClick?.(event); }
        : undefined}
    >
      {tracks.map((track) => (
        <TrackRow
          key={track.id}
          track={track}
          active={track.id === activeId}
          playing={playing}
          loading={track.id === loadingId}
          onPlay={onPlay}
          onPause={onPause}
          onSelect={onSelect}
          onTrackChange={onTrackChange ? (next) => onTrackChange(next, previous) : undefined}
          onBuffering={onBuffering}
          onBuffer={onBuffer}
          icon={icon}
          playIcon={playIcon}
          pauseIcon={pauseIcon}
          artworkPlaceholder={artworkPlaceholder}
          color={color}
          textColor={textColor}
          background={background}
          radius={radius}
          variant={variant}
          size={size}
          disabled={disabled}
          gradient={gradient}
          gradientFrom={gradientFrom}
          gradientVia={gradientVia}
          gradientTo={gradientTo}
        />
      ))}
      {children}
    </div>
  );
}

export default TrackList;
