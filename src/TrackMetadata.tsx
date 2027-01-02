import type {
  CSSProperties,
  HTMLAttributes,
  KeyboardEvent,
  MouseEvent,
  MouseEventHandler,
  ReactNode,
} from "react";
import { MusicIcon } from "./Icons/MusicIcon";
import { customStyle, optionalColor, safeBackground, safeStyleValue } from "./customize";

export interface TrackMetadataData {
  title?: string;
  artist?: string;
  album?: string;
  /** Duration in seconds, or a preformatted label such as "3:45". */
  duration?: number | string;
  /** Audio format label, for example "FLAC", "MP3 320 kbps" or "WAV". */
  format?: string;
  /** Where the audio comes from, for example "Local file", "Stream" or a URL. */
  audioSource?: string;
  /** Artwork image URL. */
  artwork?: string;
  artworkAlt?: string;
}

export interface TrackMetadataRow {
  label: string;
  value: ReactNode;
}

/**
 * Layout and surface treatment. `card` is the bordered surface card,
 * `compact` tightens artwork, padding and row spacing, `stacked` puts
 * full-width artwork above the metadata, and `plain` drops the surface,
 * border and padding so the block can sit inside another container.
 * An explicit `background`, `gradient` or `style` still applies to `plain`.
 */
export const trackMetadataVariants = ["card", "compact", "stacked", "plain"] as const;
export type TrackMetadataVariant = (typeof trackMetadataVariants)[number];

/** Overall scale: artwork, padding, gap and title size. Default `md`. */
export const trackMetadataSizes = ["sm", "md", "lg"] as const;
export type TrackMetadataSize = (typeof trackMetadataSizes)[number];

export interface TrackMetadataProps {
  /** Track data object; individual fields below override it. */
  track?: TrackMetadataData;
  title?: string;
  artist?: string;
  album?: string;
  duration?: number | string;
  format?: string;
  audioSource?: string;
  artwork?: string;
  artworkAlt?: string;
  /** Extra rows appended after the standard metadata rows. */
  rows?: TrackMetadataRow[];
  showArtwork?: boolean;
  variant?: TrackMetadataVariant;
  size?: TrackMetadataSize;
  /**
   * Placeholder shown when there is no artwork. Defaults to a music icon;
   * pass `null` for an empty placeholder. Ignored when artwork is set.
   */
  icon?: ReactNode;
  /** Corner radius of the artwork. Default 10. */
  artworkRadius?: number | string;
  /**
   * Placeholder shown when there is no metadata to list and no children.
   * Pass `null` to render nothing in that case.
   */
  emptyLabel?: ReactNode;
  /** Click on the whole block. No button role is added; set one through `attributes` if needed. */
  onClick?: MouseEventHandler<HTMLElement>;
  /** Click on the artwork, which then renders as a real button. */
  onArtworkClick?: MouseEventHandler<HTMLElement>;
  /** Click, Enter or Space on a metadata row. Rows then become focusable. */
  onRowClick?: (
    row: TrackMetadataRow,
    index: number,
    event: MouseEvent<HTMLDivElement> | KeyboardEvent<HTMLDivElement>,
  ) => void;
  onMouseEnter?: MouseEventHandler<HTMLElement>;
  onMouseLeave?: MouseEventHandler<HTMLElement>;
  color?: string;
  background?: string;
  gradient?: boolean;
  gradientFrom?: string;
  gradientTo?: string;
  radius?: number | string;
  /** Extra content rendered after the metadata rows. */
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
  /**
   * Custom attributes spread on the root element. An `aria-label`,
   * `data-variant` or `data-size` given here wins over the defaults, and
   * handlers here are used when the matching event prop is not set.
   * Precedence for styling: defaults, then `attributes.style`, then the
   * color/background/gradient/radius props, then `style`.
   */
  attributes?: HTMLAttributes<HTMLElement> & Record<`data-${string}`, string | number | boolean | undefined>;
}

const SIZES: Record<
  TrackMetadataSize,
  { artwork: number; padding: number; gap: number; rowGap: number; titleFontSize: string; iconFontSize: string }
> = {
  sm: {
    artwork: 64, padding: 12, gap: 12, rowGap: 4,
    titleFontSize: "var(--stackdiorama-font-size-md)",
    iconFontSize: "var(--stackdiorama-icon-md)",
  },
  md: {
    artwork: 96, padding: 16, gap: 16, rowGap: 6,
    titleFontSize: "var(--stackdiorama-font-size-lg)",
    iconFontSize: "var(--stackdiorama-icon-lg)",
  },
  lg: {
    artwork: 128, padding: 20, gap: 20, rowGap: 8,
    titleFontSize: "20px",
    iconFontSize: "var(--stackdiorama-icon-lg)",
  },
};

export function formatTrackDuration(duration: number | string): string {
  if (typeof duration === "string") return duration;
  if (!Number.isFinite(duration)) return "0:00";
  const total = Math.max(0, Math.round(duration));
  const hours = Math.floor(total / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const seconds = total % 60;
  const mm = hours > 0 ? String(minutes).padStart(2, "0") : String(minutes);
  const ss = String(seconds).padStart(2, "0");
  return hours > 0 ? `${hours}:${mm}:${ss}` : `${mm}:${ss}`;
}

export function TrackMetadata(props: TrackMetadataProps) {
  const {
    track, rows = [], showArtwork = true, variant = "card", size = "md",
    icon, artworkRadius = 10, emptyLabel = "No track metadata",
    onClick, onArtworkClick, onRowClick,
    onMouseEnter, onMouseLeave, color, background, gradient,
    gradientFrom, gradientTo, radius, children, className = "", style, attributes,
  } = props;
  const data: TrackMetadataData = {
    ...track,
    ...(props.title !== undefined ? { title: props.title } : null),
    ...(props.artist !== undefined ? { artist: props.artist } : null),
    ...(props.album !== undefined ? { album: props.album } : null),
    ...(props.duration !== undefined ? { duration: props.duration } : null),
    ...(props.format !== undefined ? { format: props.format } : null),
    ...(props.audioSource !== undefined ? { audioSource: props.audioSource } : null),
    ...(props.artwork !== undefined ? { artwork: props.artwork } : null),
    ...(props.artworkAlt !== undefined ? { artworkAlt: props.artworkAlt } : null),
  };

  const entries: TrackMetadataRow[] = [
    ...(data.title ? [{ label: "Title", value: data.title }] : []),
    ...(data.artist ? [{ label: "Artist", value: data.artist }] : []),
    ...(data.album ? [{ label: "Album", value: data.album }] : []),
    ...(data.duration !== undefined && String(data.duration).trim() !== ""
      ? [{ label: "Duration", value: formatTrackDuration(data.duration) }]
      : []),
    ...(data.format ? [{ label: "Format", value: data.format }] : []),
    ...(data.audioSource ? [{ label: "Audio source", value: data.audioSource }] : []),
    ...rows,
  ].filter((row) => row.value !== null && row.value !== undefined && row.value !== "");

  const scale = variant === "compact"
    ? { ...SIZES[size], artwork: 56, padding: 10, gap: 10, rowGap: 3 }
    : SIZES[size];
  const plain = variant === "plain";
  const stacked = variant === "stacked";
  const subtitle = [data.artist, data.album].filter(Boolean).join(" - ");
  const artworkAlt = data.artworkAlt ?? (data.title ? `Artwork for ${data.title}` : "Track artwork");
  const rootOnClick = onClick ?? attributes?.onClick;

  const artworkStyle: CSSProperties = stacked
    ? { width: "100%", height: scale.artwork * 1.5, borderRadius: artworkRadius }
    : { width: scale.artwork, height: scale.artwork, borderRadius: artworkRadius };
  const artworkClass =
    "stackdiorama-track-metadata__artwork flex-none object-cover";
  const placeholderClass =
    "stackdiorama-track-metadata__artwork grid [place-items:center] flex-none " +
    "[background:var(--stackdiorama-surface-2,var(--stackdiorama-surface2))] [color:var(--stackdiorama-muted)]";
  const placeholder = icon !== undefined ? icon : <MusicIcon />;

  const artworkNode = !showArtwork ? null : onArtworkClick ? (
    <button
      type="button"
      aria-label={artworkAlt}
      onClick={onArtworkClick}
      className={`${data.artwork ? artworkClass : placeholderClass} cursor-pointer p-0 [border:0] [font:inherit] focus-visible:[outline:2px_solid_var(--stackdiorama-coral)] focus-visible:[outline-offset:2px]`}
      style={{ ...artworkStyle, fontSize: scale.iconFontSize, background: safeBackground(data.artwork ? "transparent" : undefined) }}
    >
      {data.artwork ? (
        <img src={data.artwork} alt="" className="block w-full h-full object-cover [border-radius:inherit]" />
      ) : (
        <span aria-hidden="true" className="grid [place-items:center]">{placeholder}</span>
      )}
    </button>
  ) : data.artwork ? (
    <img src={data.artwork} alt={artworkAlt} className={artworkClass} style={artworkStyle} />
  ) : (
    <span
      aria-hidden="true"
      className={placeholderClass}
      style={{ ...artworkStyle, fontSize: scale.iconFontSize }}
    >
      {placeholder}
    </span>
  );

  return (
    <section
      {...attributes}
      aria-label={attributes?.["aria-label"] ?? (data.title ? `Track metadata for ${data.title}` : "Track metadata")}
      data-variant={attributes?.["data-variant"] ?? variant}
      data-size={attributes?.["data-size"] ?? size}
      onClick={rootOnClick}
      onMouseEnter={onMouseEnter ?? attributes?.onMouseEnter}
      onMouseLeave={onMouseLeave ?? attributes?.onMouseLeave}
      className={[
        "stackdiorama-track-metadata",
        `stackdiorama-track-metadata--${variant}`,
        `stackdiorama-track-metadata--size-${size}`,
        "flex [font-family:var(--stackdiorama-font)] [color:var(--stackdiorama-text)]",
        stacked ? "flex-col" : "",
        rootOnClick ? "cursor-pointer" : "",
        attributes?.className ?? "",
        className,
      ].filter(Boolean).join(" ")}
      style={customStyle(
        {
          background: safeBackground(plain ? "transparent" : "var(--stackdiorama-surface)"),
          color: optionalColor(color),
          border: safeStyleValue(plain ? "none" : "1px solid var(--stackdiorama-border)"),
          borderRadius: radius ?? 14,
          padding: plain ? 0 : scale.padding,
          gap: scale.gap,
          ...attributes?.style,
        },
        { color: optionalColor(color), background: safeBackground(background), gradient, gradientFrom, gradientTo, radius },
        style,
      )}
    >
      {artworkNode}
      <div className="stackdiorama-track-metadata__body min-w-0 flex-1">
        {data.title ? (
          <strong
            className="stackdiorama-track-metadata__title block leading-tight overflow-hidden text-ellipsis whitespace-nowrap"
            style={{ fontSize: scale.titleFontSize }}
          >
            {data.title}
          </strong>
        ) : null}
        {subtitle ? (
          <span className="stackdiorama-track-metadata__subtitle block [color:var(--stackdiorama-muted)] [font-size:var(--stackdiorama-font-size-sm)] [margin-top:2px] overflow-hidden text-ellipsis whitespace-nowrap">
            {subtitle}
          </span>
        ) : null}
        {entries.length > 0 ? (
          <dl
            className="stackdiorama-track-metadata__rows grid m-0 [margin-top:12px]"
            style={{ gap: scale.rowGap }}
          >
            {entries.map((row, index) => (
              <div
                key={`${row.label}-${index}`}
                role={onRowClick ? "button" : undefined}
                tabIndex={onRowClick ? 0 : undefined}
                onClick={onRowClick ? (event) => onRowClick(row, index, event) : undefined}
                onKeyDown={onRowClick ? (event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    onRowClick(row, index, event);
                  }
                } : undefined}
                className={[
                  "stackdiorama-track-metadata__row flex items-baseline justify-between gap-[16px]",
                  onRowClick
                    ? "cursor-pointer focus-visible:[outline:2px_solid_var(--stackdiorama-coral)] focus-visible:[outline-offset:2px]"
                    : "",
                ].filter(Boolean).join(" ")}
              >
                <dt className="stackdiorama-track-metadata__label [font-size:12px] font-semibold uppercase [letter-spacing:.04em] [color:var(--stackdiorama-muted)] flex-none">
                  {row.label}
                </dt>
                <dd className="stackdiorama-track-metadata__value m-0 [font-size:var(--stackdiorama-font-size-sm)] text-right min-w-0 [overflow-wrap:anywhere]">
                  {row.value}
                </dd>
              </div>
            ))}
          </dl>
        ) : children == null && emptyLabel != null ? (
          <p className="stackdiorama-track-metadata__empty m-0 [color:var(--stackdiorama-muted)] [font-size:var(--stackdiorama-font-size-sm)]">
            {emptyLabel}
          </p>
        ) : null}
        {children}
      </div>
    </section>
  );
}

export default TrackMetadata;
