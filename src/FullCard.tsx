import { useRef, useState } from "react";
import type {
  CSSProperties,
  FocusEvent,
  HTMLAttributes,
  KeyboardEvent,
  MouseEvent,
  PointerEvent,
  ReactNode,
  UIEvent,
} from "react";
import { AddToCart } from "./AddToCart";
import { AlbumCard, PlaylistCard, ProductCard } from "./MusicCard";
import { customStyle, optionalColor, safeBackground } from "./customize";
import { safeHref, safeRel } from "./safeHref";
import { Button } from "./Button";
import { CheckIcon } from "./Icons/CheckIcon";
import { HeartIcon } from "./Icons/HeartIcon";
import { MinusIcon } from "./Icons/MinusIcon";
import { MusicIcon } from "./Icons/MusicIcon";
import { PauseIcon } from "./Icons/PauseIcon";
import { PlayIcon } from "./Icons/PlayIcon";
import { PlusIcon } from "./Icons/PlusIcon";
import { ShareIcon } from "./Icons/ShareIcon";
import { ShoppingBagIcon } from "./Icons/ShoppingBagIcon";
import { TrashIcon } from "./Icons/TrashIcon";

type RootAttributes = HTMLAttributes<HTMLElement> &
  Record<`data-${string}`, string | number | boolean | undefined>;

/** Card surface treatment, matching the Card component variants. */
export type LayoutCardVariant = "outlined" | "filled" | "flat";
export type LayoutCardSize = "sm" | "md" | "lg";
export type LayoutHeadingLevel = 2 | 3 | 4;

/** Click handler for a whole card; keyboard activation passes the key event. */
export type LayoutCardClickHandler = (
  event: MouseEvent<HTMLElement> | KeyboardEvent<HTMLElement>,
) => void;

export interface LayoutCardAction {
  label: ReactNode;
  href?: string;
  target?: string;
  rel?: string;
  onClick?: (event: MouseEvent<HTMLElement>) => void;
  disabled?: boolean;
  ariaLabel?: string;
  icon?: ReactNode;
  className?: string;
  style?: CSSProperties;
}

export interface LayoutCardStat {
  id?: string | number;
  label: ReactNode;
  value: ReactNode;
  className?: string;
  style?: CSSProperties;
}

export interface CartSummaryRow {
  id?: string | number;
  label: ReactNode;
  value: ReactNode;
  className?: string;
  style?: CSSProperties;
}

/**
 * Customization shared by every component in this file. `color`,
 * `background`, `gradient` with `gradientFrom`/`gradientTo`, and `radius`
 * restyle the root; an explicit `style` always wins. `attributes` spreads
 * custom attributes (including data-* and event handlers) on the root.
 */
interface BaseCardProps {
  attributes?: RootAttributes;
  className?: string;
  style?: CSSProperties;
  color?: string;
  background?: string;
  gradient?: boolean;
  gradientFrom?: string;
  gradientTo?: string;
  radius?: number | string;
  variant?: LayoutCardVariant;
  size?: LayoutCardSize;
  /** Body padding for FullCard/ArtistPageCard, root padding otherwise. */
  padding?: number | string;
  disabled?: boolean;
}

const cardClass =
  "stackdiorama-layout-card grid overflow-hidden [border:1px_solid_var(--stackdiorama-border)] rounded-[16px] [background:var(--stackdiorama-surface)] [color:var(--stackdiorama-text)] [font-family:var(--stackdiorama-font)]";
const placeholderClass =
  "grid [place-items:center] w-full h-full [background:var(--stackdiorama-slate)] text-white";

const variantClasses: Record<LayoutCardVariant, string> = {
  outlined: "",
  filled:
    "[background:color-mix(in_srgb,var(--stackdiorama-coral)_8%,var(--stackdiorama-surface))] [border-color:transparent]",
  flat: "[border-color:transparent] [box-shadow:none]",
};

function placeholderInitials(value: ReactNode): ReactNode {
  if (typeof value !== "string") return <MusicIcon />;
  const initials = value.trim().split(/\s+/).slice(0, 2)
    .map((word) => word.charAt(0).toUpperCase()).join("");
  return initials ? (
    <span className="font-extrabold tracking-wide">{initials}</span>
  ) : <MusicIcon />;
}

function rootStyle(props: BaseCardProps, rootPadding = false): CSSProperties {
  const { attributes, style, color, background, gradient, gradientFrom, gradientTo, radius, padding } =
    props;
  return customStyle(
    { ...(rootPadding ? { padding } : {}), ...attributes?.style },
    { background: safeBackground(background), color: optionalColor(color), gradient, gradientFrom, gradientTo, radius },
    style,
  );
}

function rootClassName(
  name: string,
  props: BaseCardProps,
  extra = "",
): string {
  return [
    name,
    cardClass,
    variantClasses[props.variant ?? "outlined"],
    props.disabled ? "[opacity:.6] cursor-not-allowed" : "",
    extra,
    props.className ?? "",
    props.attributes?.className ?? "",
  ]
    .filter(Boolean)
    .join(" ");
}

/**
 * Root click/keyboard wiring that merges with `attributes` instead of
 * overriding it, and ignores key presses bubbling from nested controls.
 */
function rootHandlers(props: BaseCardProps, onClick?: LayoutCardClickHandler) {
  const { attributes, disabled } = props;
  const clickable = Boolean(onClick || attributes?.onClick) && !disabled;
  return {
    onClick: clickable
      ? (event: MouseEvent<HTMLElement>) => {
          // A nested button/link/field owns its click; the card must
          // not also fire (same contract as MusicCard).
          const nested = (event.target as HTMLElement).closest(
            "button, a, input, select, textarea, [role='button']",
          );
          if (nested && nested !== event.currentTarget) return;
          attributes?.onClick?.(event);
          onClick?.(event);
        }
      : undefined,
    role: disabled ? attributes?.role : (attributes?.role ?? (clickable ? "button" : undefined)),
    tabIndex: disabled ? undefined : (attributes?.tabIndex ?? (clickable ? 0 : undefined)),
    "aria-disabled": disabled || undefined,
    onKeyDown:
      clickable || attributes?.onKeyDown
        ? (event: KeyboardEvent<HTMLElement>) => {
            if (!disabled) attributes?.onKeyDown?.(event);
            if (
              clickable &&
              !event.repeat &&
              event.target === event.currentTarget &&
              !event.defaultPrevented &&
              (event.key === "Enter" || event.key === " ")
            ) {
              event.preventDefault();
              if (onClick) onClick(event);
              else event.currentTarget.click();
            }
          }
        : undefined,
  };
}

function CardAction({
  action,
  primary = false,
  disabled = false,
}: {
  action: LayoutCardAction;
  primary?: boolean;
  disabled?: boolean;
}) {
  const actionDisabled = disabled || action.disabled;
  const href = actionDisabled ? undefined : safeHref(action.href);
  if (href) {
    return (
      <a
        href={href}
        target={action.target}
        rel={safeRel(action.target, action.rel)}
        onClick={(event) => {
          event.stopPropagation();
          action.onClick?.(event);
        }}
        aria-label={action.ariaLabel}
        style={action.style}
        className={`inline-flex items-center justify-center gap-[0.5rem] min-h-[40px] [padding:0.5rem_1rem] [border:1px_solid_transparent] [border-radius:var(--stackdiorama-radius)] font-semibold no-underline cursor-pointer focus-visible:[outline:2px_solid_var(--stackdiorama-teal)] focus-visible:[outline-offset:2px] ${
          primary
            ? "[background:var(--stackdiorama-coral-strong)] text-white"
            : "[background:var(--stackdiorama-surface)] [border-color:var(--stackdiorama-border)] [color:var(--stackdiorama-text)]"
        } ${action.className ?? ""}`.trim()}
      >
        {action.icon}
        {action.label}
      </a>
    );
  }
  return (
    <Button
      variant={primary ? "primary" : "secondary"}
      onClick={(event) => {
        event.stopPropagation();
        action.onClick?.(event);
      }}
      disabled={actionDisabled || (Boolean(action.href) && !action.onClick)}
      aria-label={action.ariaLabel}
      icon={action.icon}
      className={action.className}
      style={action.style}
    >
      {action.label}
    </Button>
  );
}

function CardActions({
  actions,
  primaryAction,
  secondaryAction,
  leading,
  disabled = false,
}: {
  actions?: ReactNode;
  primaryAction?: LayoutCardAction;
  secondaryAction?: LayoutCardAction;
  leading?: ReactNode;
  disabled?: boolean;
}) {
  if (!actions && !primaryAction && !secondaryAction && !leading) return null;
  return (
    <div className="flex flex-wrap items-center gap-[0.625rem]">
      {leading}
      {actions ?? (
        <>
          {primaryAction ? <CardAction action={primaryAction} primary disabled={disabled} /> : null}
          {secondaryAction ? <CardAction action={secondaryAction} disabled={disabled} /> : null}
        </>
      )}
    </div>
  );
}

function IconAction({
  label,
  pressed,
  active = false,
  disabled,
  onClick,
  children,
}: {
  label: string;
  pressed?: boolean;
  active?: boolean;
  disabled?: boolean;
  onClick: (event: MouseEvent<HTMLButtonElement>) => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      aria-pressed={pressed}
      disabled={disabled}
      onClick={(event) => {
        event.stopPropagation();
        onClick(event);
      }}
      className={`inline-grid [place-items:center] w-[40px] h-[40px] rounded-full [&_svg]:w-[18px] [&_svg]:h-[18px] [border:1px_solid_var(--stackdiorama-border)] [background:var(--stackdiorama-surface)] cursor-pointer disabled:opacity-[.4] disabled:cursor-not-allowed focus-visible:[outline:2px_solid_var(--stackdiorama-teal)] focus-visible:[outline-offset:2px] ${
        active ? "[color:var(--stackdiorama-coral-text)]" : "[color:var(--stackdiorama-text)]"
      }`}
    >
      {children}
    </button>
  );
}

function StatList({ stats }: { stats?: LayoutCardStat[] }) {
  if (!stats?.length) return null;
  return (
    <dl className="flex flex-wrap gap-x-[1.5rem] gap-y-[0.625rem] m-0">
      {stats.map((stat, index) => (
        <div key={stat.id ?? index} className={`grid gap-[0.125rem] ${stat.className ?? ""}`.trim()} style={stat.style}>
          <dd className="m-0 text-[18px] font-[800] leading-none">{stat.value}</dd>
          <dt className="text-[11px] [color:var(--stackdiorama-muted)] [text-transform:uppercase] [letter-spacing:.06em]">
            {stat.label}
          </dt>
        </div>
      ))}
    </dl>
  );
}

function Heading({
  level,
  className,
  href: hrefProp,
  target,
  rel,
  disabled = false,
  children,
}: {
  level: LayoutHeadingLevel;
  className: string;
  href?: string;
  target?: string;
  rel?: string;
  disabled?: boolean;
  children: ReactNode;
}) {
  const href = disabled ? undefined : safeHref(hrefProp);
  const content = href ? (
    <a
      href={href}
      target={target}
      rel={safeRel(target, rel)}
      onClick={(event) => event.stopPropagation()}
      className="[color:inherit] no-underline hover:underline focus-visible:[outline:2px_solid_var(--stackdiorama-teal)] focus-visible:[outline-offset:2px]"
    >
      {children}
    </a>
  ) : (
    children
  );
  if (level === 2) return <h2 className={className}>{content}</h2>;
  if (level === 4) return <h4 className={className}>{content}</h4>;
  return <h3 className={className}>{content}</h3>;
}

export interface FullCardProps extends BaseCardProps {
  /** Custom cover node; replaces the image and placeholder. */
  cover?: ReactNode;
  coverSrc?: string;
  /** Space/docs alias for `coverSrc` (coverSrc wins when both are set). */
  artwork?: string;
  coverAlt?: string;
  coverPlaceholder?: ReactNode;
  coverClassName?: string;
  badge?: ReactNode;
  eyebrow?: ReactNode;
  title: ReactNode;
  titleHref?: string;
  titleTarget?: string;
  titleRel?: string;
  headingLevel?: LayoutHeadingLevel;
  subtitle?: ReactNode;
  description?: ReactNode;
  meta?: ReactNode;
  primaryAction?: LayoutCardAction;
  secondaryAction?: LayoutCardAction;
  actions?: ReactNode;
  footer?: ReactNode;
  onClick?: LayoutCardClickHandler;
  /** Renders a play/pause button when onPlay or onPause is set. */
  playing?: boolean;
  onPlay?: (event: MouseEvent<HTMLButtonElement>) => void;
  onPause?: (event: MouseEvent<HTMLButtonElement>) => void;
  playLabel?: string;
  pauseLabel?: string;
  liked?: boolean;
  defaultLiked?: boolean;
  onLike?: (liked: boolean, event: MouseEvent<HTMLButtonElement>) => void;
  likeLabel?: string;
  unlikeLabel?: string;
  onShare?: (event: MouseEvent<HTMLButtonElement>) => void;
  shareLabel?: string;
  children?: ReactNode;
}

const fullSizeClasses: Record<LayoutCardSize, { cover: string; body: string; title: string }> = {
  sm: { cover: "aspect-[16/9]", body: "p-[1rem]", title: "text-[20px]" },
  md: { cover: "aspect-[21/9] max-[720px]:aspect-[16/10]", body: "p-[1.375rem]", title: "text-[24px]" },
  lg: { cover: "aspect-[21/8] max-[720px]:aspect-[16/10]", body: "p-[1.75rem]", title: "text-[30px]" },
};

/** Wide-cover card for a featured playlist or event. */
export function FullCard(props: FullCardProps) {
  const {
    cover,
    coverSrc: coverSrcProp,
    artwork,
    coverAlt = "",
    coverPlaceholder,
    coverClassName = "",
    badge,
    eyebrow,
    title,
    titleHref,
    titleTarget,
    titleRel,
    headingLevel = 3,
    subtitle,
    description,
    meta,
    primaryAction,
    secondaryAction,
    actions,
    footer,
    onClick,
    playing,
    onPlay,
    onPause,
    playLabel = "Play",
    pauseLabel = "Pause",
    liked,
    defaultLiked = false,
    onLike,
    likeLabel = "Like",
    unlikeLabel = "Unlike",
    onShare,
    shareLabel = "Share",
    children,
    attributes,
    size = "md",
    padding,
    disabled,
  } = props;
  const [innerLiked, setInnerLiked] = useState(defaultLiked);
  const currentLiked = liked ?? innerLiked;
  const [innerPlaying, setInnerPlaying] = useState(false);
  const currentPlaying = playing ?? innerPlaying;
  const showDefaultActions =
    actions === undefined && !primaryAction && !secondaryAction &&
    !onPlay && !onPause && !onLike && !onShare;
  const sizes = fullSizeClasses[size];
  const coverSrc = coverSrcProp ?? artwork;

  const leading =
    onPlay || onPause || onLike || onShare || showDefaultActions ? (
      <>
        {onPlay || onPause || showDefaultActions ? (
          <IconAction
            label={currentPlaying ? pauseLabel : playLabel}
            pressed={currentPlaying}
            active={currentPlaying}
            disabled={disabled}
            onClick={(event) => {
              if (playing === undefined) setInnerPlaying(!currentPlaying);
              if (currentPlaying) (onPause ?? onPlay)?.(event);
              else (onPlay ?? onPause)?.(event);
            }}
          >
            {currentPlaying ? <PauseIcon /> : <PlayIcon />}
          </IconAction>
        ) : null}
        {onLike || showDefaultActions ? (
          <IconAction
            label={currentLiked ? unlikeLabel : likeLabel}
            pressed={currentLiked}
            active={currentLiked}
            disabled={disabled}
            onClick={(event) => {
              const next = !currentLiked;
              if (liked === undefined) setInnerLiked(next);
              onLike?.(next, event);
            }}
          >
            <HeartIcon />
          </IconAction>
        ) : null}
        {onShare || showDefaultActions ? (
          <IconAction
            label={shareLabel}
            disabled={disabled}
            onClick={(event) => {
              if (onShare) onShare(event);
              else if (typeof navigator !== "undefined" && navigator.clipboard) {
                void navigator.clipboard.writeText(window.location.href).catch(() => undefined);
              }
            }}
          >
            <ShareIcon />
          </IconAction>
        ) : null}
      </>
    ) : undefined;

  return (
    <article
      {...attributes}
      {...rootHandlers(props, onClick)}
      className={rootClassName(
        "stackdiorama-full-card",
        props,
        onClick && !disabled ? "cursor-pointer" : "",
      )}
      style={rootStyle(props)}
    >
      <div className={`relative ${sizes.cover} ${coverClassName}`.trim()}>
        {cover ??
          (coverSrc ? (
            <img src={coverSrc} alt={coverAlt} className="block w-full h-full object-cover" />
          ) : (
            <span className={`${placeholderClass} text-[40px]`} aria-hidden="true">
              {coverPlaceholder ?? placeholderInitials(title)}
            </span>
          ))}
        {badge ? (
          <span className="absolute top-[14px] left-[14px] inline-flex items-center [padding:0.3125rem_0.6875rem] rounded-full [background:var(--stackdiorama-slate)] text-white text-[12px] font-[800] [text-transform:uppercase] [letter-spacing:.06em]">
            {badge}
          </span>
        ) : null}
      </div>
      <div
        className={`grid gap-[0.625rem] ${sizes.body} justify-items-start`}
        style={padding !== undefined ? { padding } : undefined}
      >
        {eyebrow ? (
          <p className="m-0 [color:var(--stackdiorama-coral-text)] [font-weight:800] [text-transform:uppercase] [letter-spacing:.08em] text-[12px]">
            {eyebrow}
          </p>
        ) : null}
        <Heading
          level={headingLevel}
          href={titleHref}
          target={titleTarget}
          rel={titleRel}
          disabled={disabled}
          className={`m-0 ${sizes.title} leading-[1.2] font-[800]`}
        >
          {title}
        </Heading>
        {subtitle ? (
          <p className="m-0 [color:var(--stackdiorama-muted)] text-[15px] font-semibold">{subtitle}</p>
        ) : null}
        {description ? (
          <p className="m-0 [color:var(--stackdiorama-muted)] leading-[1.55]">{description}</p>
        ) : null}
        {meta ? <p className="m-0 [color:var(--stackdiorama-muted)] text-[14px]">{meta}</p> : null}
        <CardActions
          actions={actions}
          primaryAction={primaryAction}
          secondaryAction={secondaryAction}
          leading={leading}
          disabled={disabled}
        />
        {children}
        {footer}
      </div>
    </article>
  );
}

export interface ArtistPageCardProps extends BaseCardProps {
  /** Custom banner node; replaces the image and placeholder. */
  banner?: ReactNode;
  bannerSrc?: string;
  bannerAlt?: string;
  bannerPlaceholder?: ReactNode;
  bannerClassName?: string;
  /** Custom avatar node; replaces the image and placeholder. */
  avatar?: ReactNode;
  avatarSrc?: string;
  avatarAlt?: string;
  avatarPlaceholder?: ReactNode;
  avatarClassName?: string;
  /** Artist name; `title` is accepted as an alias. */
  name?: ReactNode;
  title?: ReactNode;
  nameHref?: string;
  nameTarget?: string;
  nameRel?: string;
  headingLevel?: LayoutHeadingLevel;
  handle?: ReactNode;
  /** Alias for `handle`. */
  subtitle?: ReactNode;
  description?: ReactNode;
  /** Alias for `description`. */
  bio?: ReactNode;
  meta?: ReactNode;
  verified?: boolean;
  verifiedLabel?: string;
  stats?: LayoutCardStat[];
  primaryAction?: LayoutCardAction;
  secondaryAction?: LayoutCardAction;
  actions?: ReactNode;
  footer?: ReactNode;
  onClick?: LayoutCardClickHandler;
  /** Renders a follow button when onFollow is set. */
  following?: boolean;
  defaultFollowing?: boolean;
  onFollow?: (following: boolean, event: MouseEvent<HTMLButtonElement>) => void;
  /** Space alias of onFollow. */
  onToggleFollow?: (following: boolean, event: MouseEvent<HTMLButtonElement>) => void;
  followLabel?: ReactNode;
  followingLabel?: ReactNode;
  playing?: boolean;
  defaultPlaying?: boolean;
  onPlay?: (event: MouseEvent<HTMLButtonElement>) => void;
  onPause?: (event: MouseEvent<HTMLButtonElement>) => void;
  playLabel?: string;
  pauseLabel?: string;
  onShare?: (event: MouseEvent<HTMLButtonElement>) => void;
  shareLabel?: string;
  children?: ReactNode;
}

const artistSizeClasses: Record<
  LayoutCardSize,
  { banner: string; avatar: string; overlap: string; name: string; body: string }
> = {
  sm: {
    banner: "h-[96px]",
    avatar: "w-[64px] h-[64px] text-[24px]",
    overlap: "[margin-top:-1.75rem]",
    name: "text-[19px]",
    body: "p-[1rem]",
  },
  md: {
    banner: "h-[128px]",
    avatar: "w-[80px] h-[80px] text-[30px]",
    overlap: "[margin-top:-2.25rem]",
    name: "text-[22px]",
    body: "p-[1.25rem]",
  },
  lg: {
    banner: "h-[160px]",
    avatar: "w-[96px] h-[96px] text-[36px]",
    overlap: "[margin-top:-2.75rem]",
    name: "text-[26px]",
    body: "p-[1.5rem]",
  },
};

export function ArtistPageCard(props: ArtistPageCardProps) {
  const {
    banner,
    bannerSrc,
    bannerAlt = "",
    bannerPlaceholder,
    bannerClassName = "",
    avatar,
    avatarSrc,
    avatarAlt = "",
    avatarPlaceholder,
    avatarClassName = "",
    name,
    title,
    nameHref,
    nameTarget,
    nameRel,
    headingLevel = 3,
    handle,
    subtitle,
    description,
    bio,
    meta,
    verified = false,
    verifiedLabel = "Verified artist",
    stats,
    primaryAction,
    secondaryAction,
    actions,
    footer,
    onClick,
    following,
    defaultFollowing = false,
    onFollow,
    onToggleFollow,
    followLabel = "Follow",
    followingLabel = "Following",
    playing,
    defaultPlaying = false,
    onPlay,
    onPause,
    playLabel = "Play",
    pauseLabel = "Pause",
    onShare,
    shareLabel = "Share",
    children,
    attributes,
    size = "md",
    padding,
    disabled,
  } = props;
  const [innerFollowing, setInnerFollowing] = useState(defaultFollowing);
  const currentFollowing = following ?? innerFollowing;
  const followHandler = onFollow ?? onToggleFollow;
  const [innerPlaying, setInnerPlaying] = useState(defaultPlaying);
  const currentPlaying = playing ?? innerPlaying;
  const sizes = artistSizeClasses[size];
  const bareArtist = name === undefined && title === undefined;
  const displayName = name ?? title ?? "ORU";
  const displayHandle = handle ?? subtitle ?? (bareArtist ? "Japanese Pop Rock - Mada Ikiteiru" : undefined);
  const displayDescription = description ?? bio ?? (bareArtist ? "Japanese pop rock for daily life. The album Mada Ikiteiru is out now - five tracks, streaming in OGG with full thumbnails." : undefined);

  const showDefaultActions =
    actions === undefined && !primaryAction && !secondaryAction &&
    !followHandler && !onPlay && !onPause && !onShare;
  const leading =
    followHandler || onPlay || onPause || onShare || showDefaultActions ? (
      <>
        {followHandler || showDefaultActions ? (
          <Button
            variant={currentFollowing ? "secondary" : "primary"}
            disabled={disabled}
            aria-pressed={currentFollowing}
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
        {onPlay || onPause || showDefaultActions ? (
          <IconAction
            label={currentPlaying ? pauseLabel : playLabel}
            pressed={currentPlaying}
            active={currentPlaying}
            disabled={disabled}
            onClick={(event) => {
              const next = !currentPlaying;
              if (playing === undefined) setInnerPlaying(next);
              if (next) (onPlay ?? onPause)?.(event);
              else (onPause ?? onPlay)?.(event);
            }}
          >
            {currentPlaying ? <PauseIcon /> : <PlayIcon />}
          </IconAction>
        ) : null}
        {onShare || showDefaultActions ? (
          <IconAction
            label={shareLabel}
            disabled={disabled}
            onClick={(event) => {
              if (onShare) onShare(event);
              else if (typeof navigator !== "undefined" && navigator.clipboard) {
                void navigator.clipboard.writeText(window.location.href).catch(() => undefined);
              }
            }}
          >
            <ShareIcon />
          </IconAction>
        ) : null}
      </>
    ) : undefined;

  return (
    <article
      {...attributes}
      {...rootHandlers(props, onClick)}
      className={rootClassName(
        "stackdiorama-artist-page-card",
        props,
        onClick && !disabled ? "cursor-pointer" : "",
      )}
      style={rootStyle(props)}
    >
      <div className={`${sizes.banner} ${bannerClassName}`.trim()}>
        {banner ??
          (bannerSrc ? (
            <img src={bannerSrc} alt={bannerAlt} className="block w-full h-full object-cover" />
          ) : (
            <span className={`${placeholderClass} text-[40px]`} aria-hidden="true">
              {bannerPlaceholder ?? placeholderInitials(displayName)}
            </span>
          ))}
      </div>
      <div
        className={`grid gap-[0.75rem] ${sizes.body} pt-0 justify-items-start`}
        style={padding !== undefined ? { padding, paddingTop: 0 } : undefined}
      >
        <div className={`flex flex-wrap items-end gap-[0.875rem] ${sizes.overlap}`}>
          {avatar ??
            (avatarSrc ? (
              <img
                src={avatarSrc}
                alt={avatarAlt}
                className={`${sizes.avatar} rounded-full object-cover [border:4px_solid_var(--stackdiorama-surface)] ${avatarClassName}`.trim()}
              />
            ) : (
              <span
                className={`grid [place-items:center] ${sizes.avatar} rounded-full [background:var(--stackdiorama-teal)] text-white [border:4px_solid_var(--stackdiorama-surface)] ${avatarClassName}`.trim()}
                aria-hidden="true"
              >
                {avatarPlaceholder ?? placeholderInitials(displayName)}
              </span>
            ))}
          <div
              className="grid gap-[0.125rem] min-w-0 pb-[0.125rem]"
              style={{ paddingTop: size === "sm" ? "1.75rem" : size === "lg" ? "2.75rem" : "2.25rem" }}
            >
            {displayName !== undefined ? (
              <Heading
                level={headingLevel}
                href={nameHref}
                target={nameTarget}
                rel={nameRel}
                disabled={disabled}
                className={`m-0 ${sizes.name} leading-[1.2] font-[800] flex items-center gap-[0.4375rem]`}
              >
                {displayName}
                {verified || bareArtist ? (
                  <span
                    className="inline-grid [place-items:center] w-[20px] h-[20px] rounded-full [background:var(--stackdiorama-teal)] text-white text-[12px]"
                    role="img"
                    aria-label={verifiedLabel}
                  >
                    <CheckIcon />
                  </span>
                ) : null}
              </Heading>
            ) : null}
            {displayHandle ? (
              <p className="m-0 [color:var(--stackdiorama-muted)] text-[14px]">{displayHandle}</p>
            ) : null}
          </div>
        </div>
        {displayDescription ? (
          <p className="m-0 [color:var(--stackdiorama-muted)] leading-[1.55]">{displayDescription}</p>
        ) : null}
        {meta ? <p className="m-0 [color:var(--stackdiorama-muted)] text-[14px]">{meta}</p> : null}
        <StatList stats={stats ?? (bareArtist ? [
          { label: "Followers", value: "48.2K" },
          { label: "Plays / month", value: "269K" },
          { label: "Tracks", value: "27" },
        ] : undefined)} />
        <CardActions
          actions={actions}
          primaryAction={primaryAction}
          secondaryAction={secondaryAction}
          leading={leading}
          disabled={disabled}
        />
        {children}
        {footer}
      </div>
    </article>
  );
}

export interface CartProductCardProps extends BaseCardProps {
  /** Custom artwork node; replaces the image and placeholder. */
  artwork?: ReactNode;
  artworkSrc?: string;
  artworkAlt?: string;
  artworkPlaceholder?: ReactNode;
  artworkClassName?: string;
  badge?: ReactNode;
  title: ReactNode;
  titleHref?: string;
  titleTarget?: string;
  titleRel?: string;
  headingLevel?: LayoutHeadingLevel;
  /** Variant details such as size, format, or color. */
  subtitle?: ReactNode;
  description?: ReactNode;
  meta?: ReactNode;
  price?: ReactNode;
  /** Controlled quantity. Leave unset for uncontrolled quantity. */
  quantity?: number;
  defaultQuantity?: number;
  minQuantity?: number;
  maxQuantity?: number;
  showQuantity?: boolean;
  quantityLabel?: string;
  decreaseQuantityLabel?: string;
  increaseQuantityLabel?: string;
  onQuantityChange?: (quantity: number) => void;
  /** Space alias of onQuantityChange. */
  onQtyChange?: (quantity: number) => void;
  onRemove?: (event: MouseEvent<HTMLButtonElement>) => void;
  /** Space alias of onRemove; also enables the swipe-left delete reveal. */
  onDelete?: (event: MouseEvent<HTMLButtonElement>) => void;
  /** Icon for the swipe-revealed delete action. */
  deleteIcon?: ReactNode;
  deleteLabel?: string;
  removeLabel?: string;
  onAddToCart?: (event: MouseEvent<HTMLButtonElement>) => void | Promise<void>;
  addToCartLabel?: ReactNode;
  onClick?: LayoutCardClickHandler;
  /** Order summary rows shown under the item, for example subtotal and shipping. */
  summary?: CartSummaryRow[];
  total?: ReactNode;
  totalLabel?: ReactNode;
  checkoutAction?: LayoutCardAction;
  /** Convenience checkout button, used when checkoutAction is unset. */
  onCheckout?: (event: MouseEvent<HTMLElement>) => void;
  checkoutLabel?: ReactNode;
  actions?: ReactNode;
  footer?: ReactNode;
  children?: ReactNode;
}

const cartSizeClasses: Record<
  LayoutCardSize,
  { root: string; thumb: string; thumbSmall: string; title: string }
> = {
  sm: { root: "p-[0.875rem]", thumb: "64px", thumbSmall: "52px", title: "text-[15px]" },
  md: { root: "p-[1.125rem]", thumb: "84px", thumbSmall: "64px", title: "text-[17px]" },
  lg: { root: "p-[1.375rem]", thumb: "104px", thumbSmall: "76px", title: "text-[19px]" },
};

export function CartProductCard(props: CartProductCardProps) {
  const {
    artwork,
    artworkSrc,
    artworkAlt = "",
    artworkPlaceholder,
    artworkClassName = "",
    badge,
    title,
    titleHref,
    titleTarget,
    titleRel,
    headingLevel = 3,
    subtitle,
    description,
    meta,
    price,
    quantity,
    defaultQuantity = 1,
    minQuantity = 1,
    maxQuantity = 99,
    showQuantity = true,
    quantityLabel = "Quantity",
    decreaseQuantityLabel = "Decrease quantity",
    increaseQuantityLabel = "Increase quantity",
    onQuantityChange,
    onQtyChange,
    onRemove,
    onDelete,
    deleteIcon,
    deleteLabel,
    removeLabel = "Remove item",
    onAddToCart,
    addToCartLabel = "Add to cart",
    onClick,
    summary,
    total,
    totalLabel = "Total",
    checkoutAction,
    onCheckout,
    checkoutLabel = "Checkout",
    actions,
    footer,
    children,
    attributes,
    size = "md",
    disabled,
  } = props;
  const [innerQuantity, setInnerQuantity] = useState(defaultQuantity);
  const safeMin = Number.isFinite(minQuantity) ? Math.max(0, Math.floor(minQuantity)) : 1;
  const safeMax = Number.isFinite(maxQuantity)
    ? Math.max(safeMin, Math.floor(maxQuantity))
    : Math.max(safeMin, 99);
  const clampQuantity = (value: number) =>
    Number.isFinite(value)
      ? Math.min(safeMax, Math.max(safeMin, Math.round(value)))
      : safeMin;
  const currentQuantity = clampQuantity(quantity ?? innerQuantity);
  const setQuantity = (next: number) => {
    const clamped = clampQuantity(next);
    if (clamped === currentQuantity) return;
    if (quantity === undefined) setInnerQuantity(clamped);
    onQuantityChange?.(clamped);
    onQtyChange?.(clamped);
  };
  const [removed, setRemoved] = useState(false);
  const removeHandler = onRemove ?? onDelete ?? ((event: MouseEvent<HTMLButtonElement>) => {
    void event;
    setRemoved(true);
  });
  const resolvedDeleteLabel = deleteLabel ?? removeLabel;
  const addToCartResult = useRef<void | Promise<void>>(undefined);
  // Swipe-left delete reveal (Space cart rows): drag follows the
  // pointer, flick or pass half to open, tap an open row or swipe
  // right to close. Vertical scroll still wins.
  const REVEAL = 88;
  const [swipeOpen, setSwipeOpen] = useState(false);
  const [swipeX, setSwipeX] = useState<number | null>(null);
  const swipeRef = useRef<{
    id: number; startX: number; startY: number; base: number; tx: number;
    locked: boolean; moved: boolean; lastX: number; lastT: number; vel: number;
  } | null>(null);
  const suppressClickUntil = useRef(0);
  const swipePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (!removeHandler || disabled || event.button !== 0) return;
    swipeRef.current = {
      id: event.pointerId, startX: event.clientX, startY: event.clientY,
      base: swipeOpen ? -REVEAL : 0, tx: swipeOpen ? -REVEAL : 0,
      locked: false, moved: false, lastX: event.clientX,
      lastT: performance.now(), vel: 0,
    };
  };
  const swipePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const drag = swipeRef.current;
    if (!drag || event.pointerId !== drag.id) return;
    const dx = event.clientX - drag.startX;
    const dy = event.clientY - drag.startY;
    if (!drag.locked) {
      if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
      if (Math.abs(dy) > Math.abs(dx)) { swipeRef.current = null; return; }
      drag.locked = true;
      try { event.currentTarget.setPointerCapture(event.pointerId); } catch { /* pointer already ended */ }
    }
    const now = performance.now();
    if (now > drag.lastT) drag.vel = (event.clientX - drag.lastX) / (now - drag.lastT);
    drag.lastX = event.clientX;
    drag.lastT = now;
    drag.tx = Math.max(-REVEAL, Math.min(0, drag.base + dx));
    if (Math.abs(dx) > 8) drag.moved = true;
    setSwipeX(drag.tx);
  };
  const swipePointerEnd = (event: PointerEvent<HTMLDivElement>) => {
    const drag = swipeRef.current;
    if (!drag || event.pointerId !== drag.id) return;
    swipeRef.current = null;
    if (!drag.locked) return;
    let open = drag.tx < -REVEAL / 2 || drag.vel < -0.45;
    if (drag.vel > 0.45) open = false;
    setSwipeOpen(open);
    setSwipeX(null);
    if (drag.moved) suppressClickUntil.current = Date.now() + 350;
  };
  const sizes = cartSizeClasses[size];
  const stepClass =
    "inline-grid [place-items:center] w-[34px] h-[34px] rounded-full [border:1px_solid_var(--stackdiorama-border)] [background:var(--stackdiorama-surface)] [color:var(--stackdiorama-text)] cursor-pointer disabled:opacity-[.4] disabled:cursor-not-allowed focus-visible:[outline:2px_solid_var(--stackdiorama-teal)] focus-visible:[outline-offset:2px]";
  const resolvedCheckoutAction =
    checkoutAction ??
    (onCheckout
      ? { label: checkoutLabel, onClick: onCheckout, disabled }
      : summary?.length || total !== undefined
        ? { label: checkoutLabel, href: "#checkout", disabled }
        : undefined);
  const hasSummary = Boolean(
    summary?.length || total !== undefined || resolvedCheckoutAction || actions || onAddToCart,
  );
  const showControls = showQuantity || removeHandler;

  if (removed) {
    return (
      <article
        {...attributes}
        className={rootClassName("stackdiorama-cart-product-card", props, `${sizes.root} gap-[0.75rem]`)}
        style={rootStyle(props, true)}
      >
        <p className="m-0 [color:var(--stackdiorama-muted)]">{title} removed from cart.</p>
        <div>
          <Button variant="secondary" onClick={() => { setRemoved(false); setSwipeOpen(false); }}>
            Undo
          </Button>
        </div>
      </article>
    );
  }

  return (
    <article
      {...attributes}
      {...rootHandlers(props, onClick)}
      className={rootClassName(
        "stackdiorama-cart-product-card",
        props,
        `${sizes.root} gap-[1rem] ${onClick && !disabled ? "cursor-pointer" : ""}`,
      )}
      style={rootStyle(props, true)}
    >
      <div
        className="stackdiorama-cart-product-card__swipe relative overflow-hidden rounded-[12px]"
        data-swipe-open={swipeOpen || undefined}
      >
        {removeHandler ? (
          <button
            type="button"
            className="absolute top-0 right-0 bottom-0 w-[88px] grid [place-items:center] content-center gap-[0.25rem] border-0 [background:var(--stackdiorama-coral-strong)] text-white font-semibold cursor-pointer disabled:opacity-[.4] disabled:cursor-not-allowed focus-visible:[outline:2px_solid_var(--stackdiorama-teal)] focus-visible:[outline-offset:-2px]"
            aria-label={resolvedDeleteLabel}
            disabled={disabled}
            onFocus={() => setSwipeOpen(true)}
            onBlur={(event) => {
              if (!event.currentTarget.parentElement?.contains(event.relatedTarget as Node)) {
                setSwipeOpen(false);
              }
            }}
            onClick={(event) => {
              event.stopPropagation();
              removeHandler(event);
            }}
          >
            {deleteIcon ?? <TrashIcon aria-hidden="true" />}
            <span>{resolvedDeleteLabel}</span>
          </button>
        ) : null}
        <div
          className="stackdiorama-cart-product-card__row relative grid [grid-template-columns:var(--stackdiorama-cart-thumb)_1fr_auto] gap-[1rem] items-center max-[560px]:[grid-template-columns:var(--stackdiorama-cart-thumb-small)_1fr] [background:var(--stackdiorama-surface)] [touch-action:pan-y] select-none"
          style={
            {
              "--stackdiorama-cart-thumb": sizes.thumb,
              "--stackdiorama-cart-thumb-small": sizes.thumbSmall,
              transform: `translateX(${swipeX ?? (swipeOpen ? -REVEAL : 0)}px)`,
              transition: swipeX === null ? "transform .26s cubic-bezier(.25,1,.3,1)" : "none",
            } as CSSProperties
          }
          onPointerDown={swipePointerDown}
          onPointerMove={swipePointerMove}
          onPointerUp={swipePointerEnd}
          onPointerCancel={swipePointerEnd}
          onClickCapture={(event) => {
            if (Date.now() < suppressClickUntil.current) {
              event.preventDefault();
              event.stopPropagation();
              return;
            }
            if (swipeOpen && !(event.target as HTMLElement).closest("button, a, input, select, textarea")) {
              setSwipeOpen(false);
              event.preventDefault();
              event.stopPropagation();
            }
          }}
        >
        <div className={`relative aspect-square overflow-hidden rounded-[12px] ${artworkClassName}`.trim()}>
          {artwork ??
            (artworkSrc ? (
              <img src={artworkSrc} alt={artworkAlt} className="block w-full h-full object-cover" />
            ) : (
              <span className={`${placeholderClass} text-[28px]`} aria-hidden="true">
                {artworkPlaceholder ?? <ShoppingBagIcon />}
              </span>
            ))}
          {badge ? (
            <span className="absolute top-[6px] left-[6px] inline-flex items-center [padding:0.1875rem_0.5rem] rounded-full [background:var(--stackdiorama-slate)] text-white text-[11px] font-[800] [text-transform:uppercase] [letter-spacing:.06em]">
              {badge}
            </span>
          ) : null}
        </div>
        <div className="grid gap-[0.25rem] min-w-0 justify-items-start">
          <Heading
            level={headingLevel}
            href={titleHref}
            target={titleTarget}
            rel={titleRel}
            disabled={disabled}
            className={`m-0 ${sizes.title} leading-[1.3] font-[750]`}
          >
            {title}
          </Heading>
          {subtitle ? (
            <p className="m-0 [color:var(--stackdiorama-muted)] text-[14px]">{subtitle}</p>
          ) : null}
          {description ? (
            <p className="m-0 [color:var(--stackdiorama-muted)] text-[14px] leading-[1.5]">{description}</p>
          ) : null}
          {meta ? <p className="m-0 [color:var(--stackdiorama-muted)] text-[13px]">{meta}</p> : null}
          {showControls ? (
            <div
              className="flex flex-wrap items-center gap-[0.625rem] [margin-top:0.375rem]"
              role="group"
              aria-label={quantityLabel}
            >
              {showQuantity ? (
                <>
                  <button
                    type="button"
                    className={stepClass}
                    onClick={(event) => {
                      event.stopPropagation();
                      setQuantity(currentQuantity - 1);
                    }}
                    disabled={disabled || currentQuantity <= safeMin}
                    aria-label={decreaseQuantityLabel}
                  >
                    <MinusIcon />
                  </button>
                  <span className="min-w-[28px] text-center font-[750]" aria-live="polite">
                    {currentQuantity}
                  </span>
                  <button
                    type="button"
                    className={stepClass}
                    onClick={(event) => {
                      event.stopPropagation();
                      setQuantity(currentQuantity + 1);
                    }}
                    disabled={disabled || currentQuantity >= safeMax}
                    aria-label={increaseQuantityLabel}
                  >
                    <PlusIcon />
                  </button>
                </>
              ) : null}
              {removeHandler ? (
                <button
                  type="button"
                  className="inline-flex items-center gap-[0.375rem] [padding:0.375rem_0.5rem] bg-transparent border-0 [color:var(--stackdiorama-coral-text)] font-semibold cursor-pointer disabled:opacity-[.4] disabled:cursor-not-allowed focus-visible:[outline:2px_solid_var(--stackdiorama-teal)] focus-visible:[outline-offset:2px]"
                  onClick={(event) => {
                    event.stopPropagation();
                    removeHandler(event);
                  }}
                  disabled={disabled}
                  aria-label={removeLabel}
                >
                  <TrashIcon aria-hidden="true" />
                  {removeLabel}
                </button>
              ) : null}
            </div>
          ) : null}
        </div>
        {price !== undefined ? (
          <strong className="text-[17px] whitespace-nowrap max-[560px]:[grid-column:2]">{price}</strong>
        ) : null}
        </div>
      </div>
      {hasSummary ? (
        <div className="grid gap-[0.5625rem] [border-top:1px_solid_var(--stackdiorama-border)] [padding-top:0.875rem]">
          {summary?.map((row, index) => (
            <div
              key={row.id ?? index}
              className={`flex items-center justify-between gap-[1rem] text-[14px] ${row.className ?? ""}`.trim()}
              style={row.style}
            >
              <span className="[color:var(--stackdiorama-muted)]">{row.label}</span>
              <span className="font-semibold">{row.value}</span>
            </div>
          ))}
          {total !== undefined ? (
            <div className="flex items-center justify-between gap-[1rem] text-[16px] font-[800]">
              <span>{totalLabel}</span>
              <span>{total}</span>
            </div>
          ) : null}
          {actions ??
            (resolvedCheckoutAction || onAddToCart ? (
              <div className="flex flex-wrap gap-[0.625rem] [margin-top:0.25rem]">
                {onAddToCart ? (
                  <span onClick={(event) => event.stopPropagation()}>
                    <AddToCart
                      variant="secondary"
                      label={addToCartLabel}
                      disabled={disabled}
                      onClick={(event) => {
                        event.stopPropagation();
                        addToCartResult.current = onAddToCart(event);
                      }}
                      onAdd={() => addToCartResult.current}
                    />
                  </span>
                ) : null}
                {resolvedCheckoutAction ? (
                  <CardAction action={resolvedCheckoutAction} primary disabled={disabled} />
                ) : null}
              </div>
            ) : null)}
        </div>
      ) : null}
      {children}
      {footer}
    </article>
  );
}

export interface ArtistLandingLayoutProps extends Omit<BaseCardProps, "variant"> {
  /** "boxed" wraps the layout in a bordered surface; default is plain. */
  variant?: "default" | "boxed" | LayoutCardVariant;
  nav?: ReactNode;
  /** Page heading rendered above the hero when set. */
  title?: ReactNode;
  subtitle?: ReactNode;
  meta?: ReactNode;
  titleLevel?: 1 | 2;
  hero?: ReactNode;
  featuredRelease?: ReactNode;
  featuredReleaseTitle?: ReactNode;
  playlist?: ReactNode;
  playlistTitle?: ReactNode;
  store?: ReactNode;
  storeTitle?: ReactNode;
  footer?: ReactNode;
  onClick?: LayoutCardClickHandler;
  onDoubleClick?: (event: MouseEvent<HTMLElement>) => void;
  onMouseEnter?: (event: MouseEvent<HTMLElement>) => void;
  onMouseLeave?: (event: MouseEvent<HTMLElement>) => void;
  onFocus?: (event: FocusEvent<HTMLElement>) => void;
  onBlur?: (event: FocusEvent<HTMLElement>) => void;
  /** Runs after any `attributes.onKeyDown` and Enter/Space click activation. */
  onKeyDown?: (event: KeyboardEvent<HTMLElement>) => void;
  onScroll?: (event: UIEvent<HTMLElement>) => void;
  /** Extra sections rendered after the store slot. */
  children?: ReactNode;
}

const layoutSizeClasses: Record<
  LayoutCardSize,
  { gap: string; sectionTitle: string; boxedPadding: string }
> = {
  sm: { gap: "gap-[1.25rem]", sectionTitle: "text-[19px]", boxedPadding: "p-[1rem]" },
  md: { gap: "gap-[1.75rem]", sectionTitle: "text-[22px]", boxedPadding: "p-[1.5rem]" },
  lg: { gap: "gap-[2.25rem]", sectionTitle: "text-[26px]", boxedPadding: "p-[2rem]" },
};

function LandingSection({
  title,
  titleClassName,
  children,
}: {
  title?: ReactNode;
  titleClassName: string;
  children?: ReactNode;
}) {
  if (!children) return null;
  return (
    <section className="grid gap-[0.875rem] min-w-0">
      {title ? <h2 className={`m-0 ${titleClassName} leading-[1.25] font-[800]`}>{title}</h2> : null}
      {children}
    </section>
  );
}

/**
 * Artist landing page shell. Compose it from slots: nav, hero,
 * featured release, playlist, and store, plus any extra sections
 * passed as children.
 */
export function ArtistLandingLayout(props: ArtistLandingLayoutProps) {
  const {
    variant = "default",
    nav,
    title,
    subtitle,
    meta,
    titleLevel = 1,
    hero,
    featuredRelease,
    featuredReleaseTitle,
    playlist,
    playlistTitle,
    store,
    storeTitle,
    footer,
    onClick,
    onDoubleClick,
    onMouseEnter,
    onMouseLeave,
    onFocus,
    onBlur,
    onKeyDown,
    onScroll,
    children,
    attributes,
    className = "",
    style,
    background,
    gradient,
    radius,
    size = "md",
    disabled,
  } = props;
  const sizes = layoutSizeClasses[size];
  const bareLayout =
    nav === undefined && hero === undefined && featuredRelease === undefined &&
    playlist === undefined && store === undefined && children === undefined &&
    title === undefined;
  const [landingFollowing, setLandingFollowing] = useState(false);
  const [landingPlaying, setLandingPlaying] = useState(false);
  const boxed = variant !== "default";
  const cardVariant: LayoutCardVariant =
    variant === "filled" || variant === "flat" ? variant : "outlined";
  const baseProps: BaseCardProps = { ...props, variant: cardVariant };
  const handlers = rootHandlers(baseProps, onClick);
  const resolvedStyle = rootStyle(baseProps, true);
  // Gradient off must not leave the shared coral fallback on this shell:
  // fall back to the boxed surface, or transparent for the plain layout.
  // An explicit `background` or `style.background` still wins.
  const attributeBackground = attributes?.style?.background;
  if (
    gradient === false &&
    background === undefined &&
    style?.background === undefined &&
    typeof attributeBackground === "string" &&
    attributeBackground.includes("linear-gradient")
  ) {
    resolvedStyle.background = safeBackground(boxed
      ? "var(--stackdiorama-surface)"
      : "transparent");
  }

  return (
    <div
      {...attributes}
      {...handlers}
      onDoubleClick={(event) => {
        attributes?.onDoubleClick?.(event);
        onDoubleClick?.(event);
      }}
      onMouseEnter={(event) => {
        attributes?.onMouseEnter?.(event);
        onMouseEnter?.(event);
      }}
      onMouseLeave={(event) => {
        attributes?.onMouseLeave?.(event);
        onMouseLeave?.(event);
      }}
      onFocus={(event) => {
        attributes?.onFocus?.(event);
        onFocus?.(event);
      }}
      onBlur={(event) => {
        attributes?.onBlur?.(event);
        onBlur?.(event);
      }}
      onKeyDown={(event) => {
        handlers.onKeyDown?.(event);
        onKeyDown?.(event);
      }}
      onScroll={(event) => {
        attributes?.onScroll?.(event);
        onScroll?.(event);
      }}
      className={[
        `stackdiorama-artist-landing-layout stackdiorama-artist-landing-layout--${variant} stackdiorama-artist-landing-layout--${size} grid w-full [color:var(--stackdiorama-text)] [font-family:var(--stackdiorama-font)]`,
        sizes.gap,
        boxed
          ? `[border:1px_solid_var(--stackdiorama-border)] rounded-[16px] [background:var(--stackdiorama-surface)] ${sizes.boxedPadding} overflow-hidden ${variantClasses[cardVariant]}`
          : radius !== undefined
            ? "overflow-hidden"
            : "",
        disabled ? "[opacity:.6] cursor-not-allowed" : "",
        onClick && !disabled ? "cursor-pointer" : "",
        className,
        attributes?.className ?? "",
      ]
        .filter(Boolean)
        .join(" ")}
      style={resolvedStyle}
    >
      {nav !== undefined ? (
        nav ? <header className="min-w-0">{nav}</header> : null
      ) : bareLayout ? (
        <header className="flex flex-wrap items-center gap-[0.75rem] min-w-0">
          <strong className="text-[1.125rem]">ORU</strong>
          {[
            { label: "Home", href: "#home", active: true },
            { label: "Music", href: "#music", active: false },
            { label: "Store", href: "#store", active: false },
            { label: "Events", href: "#events", active: false },
          ].map((link) => (
            <a
              key={link.href}
              href={link.href}
              aria-current={link.active ? "page" : undefined}
              className={`[padding:0.4375rem_0.75rem] rounded-[0.625rem] no-underline font-semibold focus-visible:[outline:2px_solid_var(--stackdiorama-teal)] focus-visible:[outline-offset:2px] ${link.active ? "[background:var(--stackdiorama-coral-strong)] text-white" : "[color:var(--stackdiorama-text)] hover:[background:var(--stackdiorama-bg)]"}`}
            >
              {link.label}
            </a>
          ))}
          <span className="flex-1" />
          <Button
            variant={landingFollowing ? "secondary" : "primary"}
            size="sm"
            aria-pressed={landingFollowing}
            onClick={(event) => { event.stopPropagation(); setLandingFollowing(!landingFollowing); }}
          >
            {landingFollowing ? "Following" : "Follow"}
          </Button>
          <Button
            variant="primary"
            size="sm"
            icon={landingPlaying ? <PauseIcon /> : <PlayIcon />}
            aria-pressed={landingPlaying}
            onClick={(event) => { event.stopPropagation(); setLandingPlaying(!landingPlaying); }}
          >
            {landingPlaying ? "Pause" : "Listen"}
          </Button>
        </header>
      ) : null}
      <main className={`grid ${sizes.gap} min-w-0`}>
        {title || subtitle || meta ? (
          <div className="grid gap-[0.375rem] justify-items-start">
            {title ? (
              titleLevel === 2 ? (
                <h2 className="m-0 text-[30px] leading-[1.15] font-[800]">{title}</h2>
              ) : (
                <h1 className="m-0 text-[34px] leading-[1.15] font-[800]">{title}</h1>
              )
            ) : null}
            {subtitle ? (
              <p className="m-0 [color:var(--stackdiorama-muted)] text-[16px]">{subtitle}</p>
            ) : null}
            {meta ? <p className="m-0 [color:var(--stackdiorama-muted)] text-[14px]">{meta}</p> : null}
          </div>
        ) : null}
        {hero !== undefined ? hero : bareLayout ? (
          <section className="grid gap-[0.75rem] [padding:2rem] max-[720px]:[padding:1.375rem] rounded-[16px] [background:var(--stackdiorama-slate)] text-white">
            <span className="w-fit [padding:0.3125rem_0.6875rem] rounded-full [background:var(--stackdiorama-gold)] [color:var(--stackdiorama-slate)] text-[12px] font-[800] [text-transform:uppercase] [letter-spacing:.06em]">
              New album - Mada Ikiteiru
            </span>
            <h2 className="m-0 text-[34px] max-[720px]:text-[27px] leading-[1.12] font-[800]">
              Still alive, still playing.
            </h2>
            <p className="m-0 leading-[1.55] opacity-[.85] max-w-[560px]">
              Five tracks of Japanese pop rock about daily life - stream the album,
              grab the vinyl, and follow the band.
            </p>
            <div className="flex flex-wrap gap-[0.625rem]">
              <Button
                variant="primary"
                size="lg"
                icon={landingPlaying ? <PauseIcon /> : <PlayIcon />}
                aria-pressed={landingPlaying}
                onClick={(event) => { event.stopPropagation(); setLandingPlaying(!landingPlaying); }}
              >
                {landingPlaying ? "Pause the album" : "Play the album"}
              </Button>
              <a
                href="#store"
                className="inline-flex items-center justify-center min-h-[44px] [padding:0.625rem_1.125rem] rounded-[var(--stackdiorama-radius)] [border:1px_solid_rgba(255,255,255,.5)] text-white font-semibold no-underline focus-visible:[outline:2px_solid_var(--stackdiorama-teal)] focus-visible:[outline-offset:2px]"
              >
                Visit store
              </a>
            </div>
          </section>
        ) : null}
        <LandingSection title={featuredReleaseTitle ?? (bareLayout ? "Featured release" : undefined)} titleClassName={sizes.sectionTitle}>
          {featuredRelease !== undefined ? featuredRelease : bareLayout ? (
            <div className="max-w-[26rem]"><AlbumCard title="Mada Ikiteiru" subtitle="ORU - Album - 2026" duration="18 min" /></div>
          ) : undefined}
        </LandingSection>
        <LandingSection title={playlistTitle ?? (bareLayout ? "Playlist" : undefined)} titleClassName={sizes.sectionTitle}>
          {playlist !== undefined ? playlist : bareLayout ? (
            <div className="max-w-[26rem]">
              <PlaylistCard
                title="Mada Ikiteiru - Full Album"
                subtitle="ORU - Japanese Pop Rock - 18 min"
                duration="OGG Opus"
              />
            </div>
          ) : undefined}
        </LandingSection>
        <LandingSection title={storeTitle ?? (bareLayout ? "Store" : undefined)} titleClassName={sizes.sectionTitle}>
          {store !== undefined ? store : bareLayout ? (
            <div className="grid grid-cols-1 min-[720px]:grid-cols-3 gap-[1rem] min-w-0">
              <ProductCard title="Mada Ikiteiru vinyl" subtitle="12 inch LP" price="Rp349K" />
              <ProductCard title="ORU tour tee" subtitle="Black - S/M/L/XL" price="Rp249K" compareAtPrice="Rp299K" />
              <ProductCard title="Mada Ikiteiru poster" subtitle="A2 matte print" price="Rp99K" />
            </div>
          ) : undefined}
        </LandingSection>
        {children}
      </main>
      {footer ? <footer className="min-w-0">{footer}</footer> : null}
    </div>
  );
}

export default FullCard;
