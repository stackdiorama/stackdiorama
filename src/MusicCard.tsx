import { useRef, useState } from "react";
import type { HTMLAttributes, KeyboardEvent, MouseEvent, ReactNode } from "react";
import { AddToCart } from "./AddToCart";
import { Button } from "./Button";
import { CheckIcon } from "./Icons/CheckIcon";
import { HeartIcon } from "./Icons/HeartIcon";
import { MusicIcon } from "./Icons/MusicIcon";
import { PauseIcon } from "./Icons/PauseIcon";
import { PlayIcon } from "./Icons/PlayIcon";
import { ShareIcon } from "./Icons/ShareIcon";
import { customStyle, optionalColor, safeBackground, safeGradient } from "./customize";
import { safeHref, safeRel } from "./safeHref";

export interface MusicCardTrack {
  id?: string | number;
  title: ReactNode;
  duration?: ReactNode;
}

export type MusicCardVariant = "music" | "artist" | "album" | "song" | "playlist" | "product" | "cart";
export type MusicCardSize = "sm" | "md" | "lg";

// Padding, cover and type scale per size. The "md" values reproduce the
// previous rendering exactly, so the default appearance is unchanged.
const sizeClasses: Record<
  MusicCardSize,
  {
    padding: string;
    song: string;
    cart: string;
    playlistBody: string;
    productBody: string;
    title: string;
    playlistTitle: string;
    cartTitle: string;
    subtitle: string;
    artistCover: string;
    songCover: string;
    cartCover: string;
    actionMargin: string;
    productActionMargin: string;
    metaMargin: string;
  }
> = {
  sm: {
    padding: "p-[0.625rem]",
    song: "gap-[0.625rem] p-[0.625rem]",
    cart: "gap-[0.625rem] px-[0.625rem] py-[0.5rem]",
    playlistBody: "px-[0.875rem] pt-[0.75rem] pb-[0.875rem]",
    productBody: "p-[0.625rem]",
    title: "text-[0.8125rem]",
    playlistTitle: "text-[0.9375rem]",
    cartTitle: "text-[0.8125rem]",
    subtitle: "text-[0.71875rem]",
    artistCover: "w-[5.25rem] h-[5.25rem] text-[1.75rem]",
    songCover: "w-[3.625rem] h-[3.625rem]",
    cartCover: "w-[2.875rem] h-[2.875rem]",
    actionMargin: "mt-[0.5rem]",
    productActionMargin: "mt-[0.5625rem]",
    metaMargin: "mt-[0.625rem]",
  },
  md: {
    padding: "p-[0.875rem]",
    song: "gap-[0.875rem] p-[0.875rem]",
    cart: "gap-[0.8125rem] px-[0.8125rem] py-[0.6875rem]",
    playlistBody: "px-[1.125rem] pt-[1rem] pb-[1.125rem]",
    productBody: "p-[0.875rem]",
    title: "text-[0.9375rem]",
    playlistTitle: "text-[1.0625rem]",
    cartTitle: "text-[0.875rem]",
    subtitle: "text-[0.78125rem]",
    artistCover: "w-[6.5rem] h-[6.5rem] text-[2.125rem]",
    songCover: "w-[4.625rem] h-[4.625rem]",
    cartCover: "w-[3.625rem] h-[3.625rem]",
    actionMargin: "mt-[0.75rem]",
    productActionMargin: "mt-[0.8125rem]",
    metaMargin: "mt-[0.8125rem]",
  },
  lg: {
    padding: "p-[1.125rem]",
    song: "gap-[1.125rem] p-[1.125rem]",
    cart: "gap-[1rem] px-[1rem] py-[0.875rem]",
    playlistBody: "px-[1.375rem] pt-[1.25rem] pb-[1.375rem]",
    productBody: "p-[1.125rem]",
    title: "text-[1.0625rem]",
    playlistTitle: "text-[1.1875rem]",
    cartTitle: "text-[0.9375rem]",
    subtitle: "text-[0.84375rem]",
    artistCover: "w-[7.75rem] h-[7.75rem] text-[2.5rem]",
    songCover: "w-[5.625rem] h-[5.625rem]",
    cartCover: "w-[4.375rem] h-[4.375rem]",
    actionMargin: "mt-[1rem]",
    productActionMargin: "mt-[1.0625rem]",
    metaMargin: "mt-[1rem]",
  },
};

/**
 * Extends the standard article attributes, so event handlers (onClick,
 * onMouseEnter, onFocus, ...), id, role, tabIndex, aria-* and data-* can
 * be passed directly. The `attributes` bag is kept for backwards
 * compatibility; direct props win over it. `title` is the card heading,
 * so a native tooltip title goes through `attributes.title`.
 */
export interface MusicCardProps extends Omit<HTMLAttributes<HTMLElement>, "onPlay" | "onPause"> {
  title: string;
  subtitle?: string;
  artwork?: string;
  badge?: ReactNode;
  action?: ReactNode;
  variant?: MusicCardVariant;
  /** Padding, cover and type scale. Defaults to "md". */
  size?: MusicCardSize;
  artworkIcon?: ReactNode;
  /** Mono duration shown at the end of the action row, Space `.dur`. */
  duration?: string;
  /** Artist variant: teal verified badge on the avatar, Space `.verified`. */
  verified?: boolean;
  /** Artist variant fallback initials inside the round avatar. */
  initials?: string;
  background?: string;
  color?: string;
  radius?: number | string;
  artworkRadius?: number | string;
  /** Extra content rendered after the badge and action. */
  children?: ReactNode;
  /** Custom attributes spread on the root element. */
  attributes?: HTMLAttributes<HTMLElement> & Record<`data-${string}`, string | number | boolean | undefined>;
  gradient?: boolean;
  gradientFrom?: string;
  gradientVia?: string;
  gradientTo?: string;
  /** Blocks the card click and every built-in action. */
  disabled?: boolean;
  /** Safe title link; script-bearing schemes render as plain text. */
  href?: string;
  titleHref?: string;
  titleTarget?: string;
  titleRel?: string;
  artworkAlt?: string;
  verifiedLabel?: string;
  /** Built-in play/pause toggle, rendered when a play handler is set. */
  playing?: boolean;
  defaultPlaying?: boolean;
  onPlay?: (event: MouseEvent<HTMLButtonElement>) => void;
  onPause?: (event: MouseEvent<HTMLButtonElement>) => void;
  onTogglePlay?: (playing: boolean, event: MouseEvent<HTMLButtonElement>) => void;
  playLabel?: string;
  pauseLabel?: string;
  /** Built-in like toggle, rendered when a like handler is set. */
  liked?: boolean;
  defaultLiked?: boolean;
  onLike?: (liked: boolean, event: MouseEvent<HTMLButtonElement>) => void;
  onToggleLike?: (liked: boolean, event: MouseEvent<HTMLButtonElement>) => void;
  likeLabel?: string;
  unlikeLabel?: string;
  /** Built-in follow toggle, rendered when a follow handler is set. */
  following?: boolean;
  defaultFollowing?: boolean;
  onFollow?: (following: boolean, event: MouseEvent<HTMLButtonElement>) => void;
  onToggleFollow?: (following: boolean, event: MouseEvent<HTMLButtonElement>) => void;
  followLabel?: ReactNode;
  followingLabel?: ReactNode;
  onShare?: (event: MouseEvent<HTMLButtonElement>) => void;
  shareLabel?: string;
  /** Product price row; compareAtPrice renders struck through. */
  price?: ReactNode;
  compareAtPrice?: ReactNode;
  /** Built-in add-to-cart with loading state, rendered when set. */
  onAddToCart?: (event: MouseEvent<HTMLButtonElement>) => void | Promise<void>;
  addToCartLabel?: ReactNode;
  soldOut?: boolean;
  soldOutLabel?: ReactNode;
  /** Playlist track preview rows; rows are buttons when onPlayTrack is set. */
  tracks?: MusicCardTrack[];
  onPlayTrack?: (track: MusicCardTrack, index: number, event: MouseEvent<HTMLButtonElement>) => void;
}

/** PlaylistCard always renders the playlist variant, so it takes no variant. */
export type PlaylistCardProps = Omit<MusicCardProps, "variant">;

/**
 * Space `.mcard` family (final radius overrides applied): surface card,
 * 1px line border, 0.8125rem radius, 0.875rem padding, hover lift -0.1875rem with the
 * large shadow. Cover is square at 0.625rem radius; title 0.9375rem and subtitle
 * 0.78125rem muted, both truncated. Artist is centered with a 6.5rem round
 * avatar, song is a flex row with a 4.625rem cover, product is a 4/3 image
 * over a 0.875rem body, cart is a 3.625rem-thumb row, playlist is a 16/8 cover
 * over a 16/18 body. Those are the "md" size values; "sm" and "lg"
 * scale padding, fixed covers and type around them.
 */
export function MusicCard({
  title, subtitle, artwork, badge, action, variant = "music", size = "md", artworkIcon,
  duration, verified, initials,
  background, color, radius, artworkRadius, children, attributes, className = "", style,
  gradient, gradientFrom, gradientVia, gradientTo,
  disabled = false, href, titleHref, titleTarget, titleRel, artworkAlt = "",
  verifiedLabel = "Verified",
  playing, defaultPlaying = false, onPlay, onPause, onTogglePlay,
  playLabel, pauseLabel,
  liked, defaultLiked = false, onLike, onToggleLike, likeLabel, unlikeLabel,
  following, defaultFollowing = false, onFollow, onToggleFollow,
  followLabel = "Follow", followingLabel = "Following",
  onShare, shareLabel,
  price, compareAtPrice, onAddToCart, addToCartLabel = "Add to cart",
  soldOut = false, soldOutLabel = "Sold out",
  tracks, onPlayTrack,
  ...rest
}: MusicCardProps) {
  const [innerPlaying, setInnerPlaying] = useState(defaultPlaying);
  const currentPlaying = playing ?? innerPlaying;
  const [innerLiked, setInnerLiked] = useState(defaultLiked);
  const currentLiked = liked ?? innerLiked;
  const [innerFollowing, setInnerFollowing] = useState(defaultFollowing);
  const currentFollowing = following ?? innerFollowing;
  const likeHandler = onLike ?? onToggleLike;
  const followHandler = onFollow ?? onToggleFollow;
  const hasPlay = Boolean(onPlay || onPause || onTogglePlay);
  const resolvedTitleHref = disabled ? undefined : safeHref(titleHref ?? href);
  const addToCartResult = useRef<void | Promise<void>>(undefined);
  const scale = sizeClasses[size] ?? sizeClasses.md;
  const row = variant === "song" || variant === "cart";
  const flush = variant === "product" || variant === "playlist";
  const clickable = Boolean(rest.onClick || attributes?.onClick) && !disabled;
  const handleClick = rest.onClick || attributes?.onClick
    ? (event: MouseEvent<HTMLElement>) => {
        if (disabled) return;
        // A nested action/link owns its click; the card must not also fire.
        const nested = (event.target as HTMLElement).closest(
          "button, a, input, select, textarea, [role='button']",
        );
        if (nested && nested !== event.currentTarget) return;
        attributes?.onClick?.(event);
        rest.onClick?.(event);
      }
    : undefined;
  const handleKeyDown = clickable || rest.onKeyDown || attributes?.onKeyDown
    ? (event: KeyboardEvent<HTMLElement>) => {
        if (!disabled) {
          attributes?.onKeyDown?.(event);
          rest.onKeyDown?.(event);
        }
        if (clickable && !event.repeat && event.target === event.currentTarget && !event.defaultPrevented && (event.key === "Enter" || event.key === " ")) {
          event.preventDefault();
          event.currentTarget.click();
        }
      }
    : undefined;
  const rootClass = [
    `stackdiorama-music-card stackdiorama-music-card--${variant}`,
    "relative [border:1px_solid_var(--stackdiorama-border)] rounded-[0.8125rem] [background:var(--stackdiorama-surface)] [color:var(--stackdiorama-text)] [font-family:var(--stackdiorama-font)] transition-[transform,box-shadow,border-color] duration-[180ms]",
    "hover:[-translate-y:0.1875rem] hover:[box-shadow:var(--stackdiorama-shadow-lg)] hover:[border-color:var(--stackdiorama-border-2)]",
    row ? "flex items-center" : "block",
    variant === "song" ? scale.song : "",
    variant === "cart" ? `${scale.cart} rounded-[0.75rem] flex-wrap` : "",
    flush ? "p-0 overflow-hidden" : "",
    !row && !flush ? scale.padding : "",
    variant === "artist" ? "text-center" : "",
    clickable ? "cursor-pointer" : "",
    disabled ? "opacity-[.6] cursor-not-allowed" : "",
    attributes?.className ?? "",
    className,
  ].filter(Boolean).join(" ");

  const coverClass = [
    `stackdiorama-music-card__art relative ${variant === "artist" ? "overflow-visible" : "overflow-hidden"} flex-none grid [place-items:center] text-white`,
    variant === "artist"
      ? `${scale.artistCover} rounded-full mx-auto mt-[0.375rem] font-extrabold [background:var(--stackdiorama-coral)]`
      : variant === "song"
        ? `${scale.songCover} rounded-[0.625rem] [background:var(--stackdiorama-coral-strong)]`
        : variant === "cart"
          ? `${scale.cartCover} rounded-[0.5625rem] [background:var(--stackdiorama-coral-strong)]`
          : variant === "product"
            ? "w-full [aspect-ratio:4/3] rounded-none [background:var(--stackdiorama-coral-strong)]"
            : variant === "playlist"
              ? "w-full [aspect-ratio:16/8] rounded-none [background:var(--stackdiorama-coral-strong)]"
              : "w-full [aspect-ratio:1] rounded-[0.625rem] [background:var(--stackdiorama-coral-strong)]",
  ].join(" ");

  const cover = (
    <span className={coverClass} style={{ borderRadius: artworkRadius }} aria-hidden={artwork || verified ? undefined : true}>
      {artwork
        ? <img className="absolute inset-0 w-full h-full object-cover block [border-radius:inherit]" src={artwork} alt={artworkAlt} />
        : initials ?? artworkIcon ?? (
            <span className="font-extrabold text-[1.75rem]" aria-hidden="true">
              {title.trim().split(/\s+/).slice(0, 2).map((word) => word.charAt(0).toUpperCase()).join("") || <MusicIcon />}
            </span>
          )}
      {variant === "artist" && verified ? (
        <span role="img" aria-label={verifiedLabel} className="absolute right-[0.125rem] bottom-[0.25rem] w-[1.625rem] h-[1.625rem] rounded-full [background:var(--stackdiorama-teal)] text-white inline-flex items-center justify-center [border:0.1875rem_solid_var(--stackdiorama-surface)] [&_svg]:w-[0.75rem] [&_svg]:h-[0.75rem]">
          <CheckIcon />
        </span>
      ) : null}
    </span>
  );

  const titleClass = [
    "block font-bold [letter-spacing:-.01em] overflow-hidden text-ellipsis",
    variant === "playlist" ? `${scale.playlistTitle} mb-[0.25rem] whitespace-normal` : `${scale.title} whitespace-nowrap`,
    row || flush ? "" : `${scale.metaMargin} mb-[0.125rem]`,
    variant === "song" ? "mb-[0.1875rem] whitespace-normal" : "",
    variant === "cart" ? scale.cartTitle : "",
    flush && variant === "product" ? "mb-[0.1875rem]" : "",
  ].filter(Boolean).join(" ");
  const subtitleClass = [
    "block [color:var(--stackdiorama-muted)] overflow-hidden text-ellipsis",
    variant === "playlist" ? `${scale.subtitle} whitespace-normal leading-[1.55]` : `${scale.subtitle} whitespace-nowrap`,
    variant === "product" ? "leading-[1.5] whitespace-normal" : "",
  ].filter(Boolean).join(" ");

  const meta = (
    <>
      <strong className={titleClass}>
        {resolvedTitleHref ? (
          <a
            href={resolvedTitleHref}
            target={titleTarget}
            rel={safeRel(titleTarget, titleRel)}
            onClick={(event) => event.stopPropagation()}
            className="[color:inherit] no-underline hover:underline focus-visible:[outline:0.125rem_solid_var(--stackdiorama-teal)] focus-visible:[outline-offset:0.125rem]"
          >
            {title}
          </a>
        ) : title}
      </strong>
      {subtitle ? <small className={subtitleClass}>{subtitle}</small> : null}
      {price !== undefined || compareAtPrice !== undefined ? (
        <span className="flex flex-wrap items-baseline gap-[0.5rem] mt-[0.25rem]">
          {price !== undefined ? <strong className="text-[0.9375rem]">{price}</strong> : null}
          {compareAtPrice !== undefined ? (
            <s className="[color:var(--stackdiorama-muted)] text-[0.8125rem]">{compareAtPrice}</s>
          ) : null}
        </span>
      ) : null}
    </>
  );
  const iconActionClass =
    "inline-grid [place-items:center] w-[2.375rem] h-[2.375rem] rounded-full [&_svg]:w-[1rem] [&_svg]:h-[1rem] [border:1px_solid_var(--stackdiorama-border)] [background:var(--stackdiorama-surface)] cursor-pointer disabled:opacity-[.4] disabled:cursor-not-allowed focus-visible:[outline:0.125rem_solid_var(--stackdiorama-teal)] focus-visible:[outline-offset:0.125rem]";
  // Bare catalog cards show their Space actions with working internal
  // toggles; passing any handler (or an action node, even null)
  // switches to exactly what the consumer supplied.
  const defaultActions =
    action === undefined && !hasPlay && !likeHandler && !followHandler &&
    !onShare && !onAddToCart && !soldOut;
  const showPlay = hasPlay || (defaultActions && ["album", "song", "playlist", "music"].includes(variant));
  const showLike = Boolean(likeHandler) || (defaultActions && ["album", "playlist"].includes(variant));
  const showFollow = Boolean(followHandler) || (defaultActions && variant === "artist");
  const showCart = Boolean(onAddToCart) || (defaultActions && variant === "product");
  const builtInActions = showPlay || showLike || showFollow || onShare || showCart || soldOut ? (
    <>
      {showPlay ? (
        <button
          type="button"
          className="inline-grid [place-items:center] w-[2.375rem] h-[2.375rem] rounded-full [&_svg]:w-[1rem] [&_svg]:h-[1rem] [background:var(--stackdiorama-coral-strong)] text-white [border:1px_solid_transparent] cursor-pointer disabled:opacity-[.4] disabled:cursor-not-allowed focus-visible:[outline:0.125rem_solid_var(--stackdiorama-teal)] focus-visible:[outline-offset:0.125rem]"
          aria-label={currentPlaying ? (pauseLabel ?? `Pause ${title}`) : (playLabel ?? `Play ${title}`)}
          aria-pressed={currentPlaying}
          disabled={disabled}
          onClick={(event) => {
            event.stopPropagation();
            const next = !currentPlaying;
            if (playing === undefined) setInnerPlaying(next);
            if (next) (onPlay ?? onPause)?.(event);
            else (onPause ?? onPlay)?.(event);
            onTogglePlay?.(next, event);
          }}
        >
          {currentPlaying ? <PauseIcon /> : <PlayIcon />}
        </button>
      ) : null}
      {showLike ? (
        <button
          type="button"
          className={`${iconActionClass} ${currentLiked ? "[color:var(--stackdiorama-coral-text)]" : "[color:var(--stackdiorama-text)]"}`}
          aria-label={currentLiked ? (unlikeLabel ?? `Unlike ${title}`) : (likeLabel ?? `Like ${title}`)}
          aria-pressed={currentLiked}
          disabled={disabled}
          onClick={(event) => {
            event.stopPropagation();
            const next = !currentLiked;
            if (liked === undefined) setInnerLiked(next);
            likeHandler?.(next, event);
          }}
        >
          <HeartIcon />
        </button>
      ) : null}
      {showFollow ? (
        <Button
          variant={currentFollowing ? "secondary" : "primary"}
          size="sm"
          aria-pressed={currentFollowing}
          disabled={disabled}
          onClick={(event) => {
            event.stopPropagation();
            const next = !currentFollowing;
            if (following === undefined) setInnerFollowing(next);
            followHandler?.(next, event);
          }}
        >
          {currentFollowing ? followingLabel : followLabel}
        </Button>
      ) : null}
      {onShare ? (
        <button
          type="button"
          className={`${iconActionClass} [color:var(--stackdiorama-text)]`}
          aria-label={shareLabel ?? `Share ${title}`}
          disabled={disabled}
          onClick={(event) => {
            event.stopPropagation();
            onShare(event);
          }}
        >
          <ShareIcon />
        </button>
      ) : null}
      {soldOut ? (
        <Button variant="secondary" size="sm" disabled>
          {soldOutLabel}
        </Button>
      ) : showCart ? (
        <span onClick={(event) => event.stopPropagation()}>
          <AddToCart
            size="sm"
            label={addToCartLabel}
            disabled={disabled}
            onClick={(event) => {
              event.stopPropagation();
              addToCartResult.current = onAddToCart?.(event);
            }}
            onAdd={() => addToCartResult.current}
          />
        </span>
      ) : null}
    </>
  ) : null;
  const resolvedTracks = tracks ?? (variant === "playlist" && children === undefined
    ? [
        { title: "Kawaranai Rizumu", duration: "3:46" },
        { title: "Garasu no Tou", duration: "3:11" },
        { title: "ORU Ningen", duration: "3:48" },
        { title: "Wasurerareta Koe", duration: "3:56" },
        { title: "O-Yurushi Mukae", duration: "3:32" },
      ]
    : undefined);
  const trackPreview = resolvedTracks?.length ? (
    <ol className="grid gap-[0.25rem] m-0 mt-[0.625rem] p-0 list-none">
      {resolvedTracks.map((track, index) => {
        const row = (
          <>
            <span className="[font-family:var(--stackdiorama-font-mono)] text-[0.71875rem] [color:var(--stackdiorama-faint)] w-[1.25rem]">{index + 1}</span>
            <span className="flex-1 min-w-0 overflow-hidden text-ellipsis whitespace-nowrap text-left">{track.title}</span>
            {track.duration ? <span className="[color:var(--stackdiorama-muted)] text-[0.75rem]">{track.duration}</span> : null}
          </>
        );
        return (
          <li key={track.id ?? index}>
            {onPlayTrack ? (
              <button
                type="button"
                className="flex w-full items-center gap-[0.5rem] [padding:0.375rem_0.5rem] rounded-[0.5rem] bg-transparent border-0 [color:var(--stackdiorama-text)] [font:inherit] text-[0.8125rem] cursor-pointer disabled:opacity-[.4] disabled:cursor-not-allowed hover:[background:var(--stackdiorama-bg)] focus-visible:[outline:0.125rem_solid_var(--stackdiorama-teal)] focus-visible:[outline-offset:0.125rem]"
                aria-label={typeof track.title === "string" ? `Play ${track.title}` : `Play track ${index + 1}`}
                disabled={disabled}
                onClick={(event) => {
                  event.stopPropagation();
                  onPlayTrack(track, index, event);
                }}
              >
                {row}
              </button>
            ) : (
              <span className="flex w-full items-center gap-[0.5rem] [padding:0.375rem_0.5rem] text-[0.8125rem]">{row}</span>
            )}
          </li>
        );
      })}
    </ol>
  ) : null;
  const actionRow = badge || action || duration || builtInActions ? (
    <div className={[
      "flex items-center gap-[0.375rem] flex-wrap",
      variant === "product" ? `${scale.productActionMargin} gap-[0.5rem]` : scale.actionMargin,
      variant === "artist" ? "justify-center" : "",
    ].filter(Boolean).join(" ")}>
      {badge}{builtInActions}{action}
      {duration ? <span className="ml-auto [font-family:var(--stackdiorama-font-mono)] text-[0.71875rem] [color:var(--stackdiorama-faint)]">{duration}</span> : null}
    </div>
  ) : null;

  const rootStyle = customStyle(
    { background: safeBackground(background), color: optionalColor(color), borderRadius: radius, ...attributes?.style },
    {
      // A via stop is applied below; the shared helper only knows from/to
      // and would overwrite the three-stop gradient.
      gradient: gradient && gradientVia ? undefined : gradient,
      gradientFrom,
      gradientTo,
      // While the gradient is disabled the explicit background is
      // used as-is, even if it is itself a gradient string.
      background: safeBackground(gradient === false ? background : undefined),
    },
    style,
  );
  if (gradient && gradientVia && style?.background === undefined) {
    rootStyle.background = safeGradient(`linear-gradient(120deg, ${gradientFrom ?? "var(--stackdiorama-coral)"}, ${gradientVia} 55%, ${gradientTo ?? "var(--stackdiorama-gold)"})`);
  }

  return (
    <article
      {...attributes}
      {...rest}
      role={disabled ? attributes?.role : (rest.role ?? attributes?.role ?? (clickable ? "button" : undefined))}
      aria-disabled={disabled || rest["aria-disabled"] || attributes?.["aria-disabled"] || undefined}
      tabIndex={disabled ? undefined : (rest.tabIndex ?? attributes?.tabIndex ?? (clickable ? 0 : undefined))}
      onKeyDown={handleKeyDown}
      onClick={handleClick}
      className={rootClass}
      style={rootStyle}
    >
      {cover}
      {row ? (
        <>
          <div className="stackdiorama-music-card__meta min-w-0 flex-1">{meta}{trackPreview}</div>
          {actionRow}
          {children}
        </>
      ) : flush ? (
        <div className={variant === "playlist" ? scale.playlistBody : scale.productBody}>
          {meta}
          {trackPreview}
          {actionRow}
          {children}
        </div>
      ) : (
        <>
          <div className="stackdiorama-music-card__meta min-w-0">{meta}</div>
          {trackPreview}
          {actionRow}
          {children}
        </>
      )}
    </article>
  );
}
export function ArtistCard(props: MusicCardProps) { return <MusicCard {...props} variant="artist" />; }
export function AlbumCard(props: MusicCardProps) { return <MusicCard {...props} variant="album" />; }
export function SongCard(props: MusicCardProps) { return <MusicCard {...props} variant="song" />; }
export function PlaylistCard(props: PlaylistCardProps) { return <MusicCard {...props} variant="playlist" />; }
export function ProductCard(props: MusicCardProps) { return <MusicCard {...props} variant="product" />; }
export function CartCard(props: MusicCardProps) { return <MusicCard {...props} variant="cart" />; }

export default MusicCard;
