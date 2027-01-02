import { useEffect, useRef, useState } from "react";
import type {
  CSSProperties,
  HTMLAttributes,
  MouseEvent as ReactMouseEvent,
  ReactNode,
} from "react";
import { customStyle, optionalColor, safeBackground, safeGradient } from "./customize";
import { safeHref, safeRel } from "./safeHref";
import { Button } from "./Button";
import { CheckIcon } from "./Icons/CheckIcon";
import { HeadphonesIcon } from "./Icons/HeadphonesIcon";
import { HeartIcon } from "./Icons/HeartIcon";
import { ShareIcon } from "./Icons/ShareIcon";
import { MusicIcon } from "./Icons/MusicIcon";
import { NextIcon } from "./Icons/NextIcon";
import { PauseIcon } from "./Icons/PauseIcon";
import { PlayIcon } from "./Icons/PlayIcon";
import { PreviousIcon } from "./Icons/PreviousIcon";
import { RadioIcon } from "./Icons/RadioIcon";

type RootAttributes = HTMLAttributes<HTMLElement> &
  Record<`data-${string}`, string | number | boolean | undefined>;

export interface HeroAction {
  label: ReactNode;
  href?: string;
  onClick?: (event: ReactMouseEvent<HTMLElement>) => void;
  /** Disabled actions fire neither `onClick` nor `onAction`. */
  disabled?: boolean;
  /** Link target for `href` actions; `_blank` defaults `rel` to a safe value. */
  target?: string;
  rel?: string;
  ariaLabel?: string;
}

export type HeroSize = "sm" | "md" | "lg";

/**
 * Customization props shared by every hero variant in this file.
 * `gradient` turns the background gradient on or off; while it is off,
 * `background` is used. An explicit `style` prop always wins over
 * `color`, `background`, `radius`, and `attributes.style`.
 * `image` is a custom node; `imageSrc`/`imageAlt` render an image in
 * the same slot (banner, artwork, media panel, or canvas replacement).
 * `subtitle` is an alias for the secondary line (`description`, or the
 * artist line on HeroAlbum). `onClick` fires for clicks anywhere on
 * the root, in addition to `attributes.onClick`. `onAction` fires for
 * every built-in action (primary/secondary/play/listen), in addition
 * to that action's own `onClick`.
 */
export interface HeroBaseProps {
  subtitle?: ReactNode;
  image?: ReactNode;
  imageSrc?: string;
  imageAlt?: string;
  size?: HeroSize;
  onClick?: (event: ReactMouseEvent<HTMLElement>) => void;
  onAction?: (action?: HeroAction) => void;
  children?: ReactNode;
  /** Custom attributes spread on the root element, including data-*. */
  attributes?: RootAttributes;
  className?: string;
  style?: CSSProperties;
  color?: string;
  background?: string;
  gradient?: boolean;
  gradientFrom?: string;
  gradientVia?: string;
  gradientTo?: string;
  gradientAngle?: number;
  radius?: number | string;
}

export interface HeroStat {
  label: ReactNode;
  value: ReactNode;
}

export interface HeroTrack {
  title: ReactNode;
  duration?: ReactNode;
}

const sectionClass =
  "stackdiorama-hero-variant grid gap-[1.5rem] overflow-hidden [border:1px_solid_var(--stackdiorama-border)] rounded-[18px] [background:var(--stackdiorama-surface)] [color:var(--stackdiorama-text)] [font-family:var(--stackdiorama-font)]";
const eyebrowClass =
  "[color:var(--stackdiorama-coral-text)] [font-weight:800] [text-transform:uppercase] [letter-spacing:.08em] text-[12px] m-0";
function titleClassFor(size: HeroSize): string {
  const textSize =
    size === "sm"
      ? "text-[26px] max-[720px]:text-[22px]"
      : size === "lg"
        ? "text-[42px] max-[720px]:text-[30px]"
        : "text-[34px] max-[720px]:text-[27px]";
  return `m-0 ${textSize} leading-[1.12] font-[800]`;
}

function paddingClassFor(size: HeroSize, medium: string): string {
  if (size === "sm") return "p-[1.25rem] max-[720px]:p-[1.125rem]";
  if (size === "lg") return "p-[2.75rem] max-[720px]:p-[1.625rem]";
  return medium;
}

function rootClickHandler(
  attributes: RootAttributes | undefined,
  onClick: HeroBaseProps["onClick"],
): HeroBaseProps["onClick"] {
  if (!attributes?.onClick) return onClick;
  if (!onClick) return attributes.onClick;
  return (event) => {
    attributes.onClick?.(event);
    onClick(event);
  };
}
const descriptionClass = "m-0 [color:var(--stackdiorama-muted)] leading-[1.55]";
const actionsClass = "flex flex-wrap items-center gap-[0.625rem]";
const artworkPlaceholderClass =
  "grid [place-items:center] w-full h-full [background:var(--stackdiorama-slate)] text-white text-[44px]";

function rootStyle(
  background: string | undefined,
  color: string | undefined,
  radius: number | string | undefined,
  gradient: boolean | undefined,
  gradientFrom: string | undefined,
  gradientVia: string | undefined,
  gradientTo: string | undefined,
  gradientAngle: number | undefined,
  attributes: RootAttributes | undefined,
  style: CSSProperties | undefined,
): CSSProperties {
  const base: CSSProperties = { ...attributes?.style };
  // gradient={false} strips gradients from attributes.style and from a
  // gradient string passed through `background`.
  const solidBackground =
    gradient === false &&
    typeof background === "string" &&
    background.includes("linear-gradient")
      ? undefined
      : background;
  if (gradient === false && solidBackground === undefined) {
    if (
      typeof base.background === "string" &&
      base.background.includes("linear-gradient")
    ) {
      delete base.background;
    }
    if (
      typeof base.backgroundImage === "string" &&
      base.backgroundImage.includes("linear-gradient")
    ) {
      delete base.backgroundImage;
    }
  }
  const resolved = customStyle(
    base,
    { color: optionalColor(color), background: safeBackground(solidBackground), gradient, gradientFrom, gradientTo, radius },
    style,
  );
  if (
    gradient &&
    (gradientVia !== undefined || gradientAngle !== undefined) &&
    style?.background === undefined &&
    style?.backgroundColor === undefined &&
    style?.backgroundImage === undefined
  ) {
    const angle =
      gradientAngle !== undefined && Number.isFinite(gradientAngle)
        ? gradientAngle
        : 135;
    resolved.background =
      safeGradient(`linear-gradient(${angle}deg, ` +
      `${gradientFrom ?? "var(--stackdiorama-coral, #ff5a5f)"}` +
      `${gradientVia ? `, ${gradientVia} 55%` : ""}, ` +
      `${gradientTo ?? "var(--stackdiorama-orange, #ff8a47)"})`);
  }
  return resolved;
}

function ActionButton({
  action,
  primary = false,
  onAction,
}: {
  action: HeroAction;
  primary?: boolean;
  onAction?: HeroBaseProps["onAction"];
}) {
  const handleClick = (event: ReactMouseEvent<HTMLElement>) => {
    event.stopPropagation();
    if (action.disabled) {
      event.preventDefault();
      return;
    }
    action.onClick?.(event);
    onAction?.(action);
  };
  const href = action.disabled ? undefined : safeHref(action.href);
  if (href) {
    return (
      <a
        href={href}
        target={action.target}
        rel={safeRel(action.target, action.rel)}
        aria-label={action.ariaLabel}
        aria-disabled={action.disabled || undefined}
        tabIndex={action.disabled ? -1 : undefined}
        onClick={handleClick}
        className={`inline-flex items-center justify-center gap-[0.5rem] min-h-[44px] [padding:0.625rem_1.125rem] [border:1px_solid_transparent] [border-radius:var(--stackdiorama-radius)] font-semibold no-underline cursor-pointer focus-visible:[outline:2px_solid_var(--stackdiorama-teal)] focus-visible:[outline-offset:2px] ${
          primary
            ? "[background:var(--stackdiorama-coral-strong)] text-white"
            : "[background:var(--stackdiorama-surface)] [border-color:var(--stackdiorama-border)] [color:var(--stackdiorama-text)]"
        } ${action.disabled ? "opacity-[.55] cursor-not-allowed pointer-events-none" : ""}`}
      >
        {action.label}
      </a>
    );
  }
  return (
    <Button
      variant={primary ? "primary" : "secondary"}
      size="lg"
      disabled={action.disabled || (Boolean(action.href) && !action.onClick && !onAction)}
      aria-label={action.ariaLabel}
      onClick={handleClick}
    >
      {action.label}
    </Button>
  );
}

function ActionRow({
  actions,
  primaryAction,
  secondaryAction,
  centered = false,
  onAction,
}: {
  actions?: ReactNode;
  primaryAction?: HeroAction;
  secondaryAction?: HeroAction;
  centered?: boolean;
  onAction?: HeroBaseProps["onAction"];
}) {
  if (!actions && !primaryAction && !secondaryAction) return null;
  return (
    <div
      className={`${actionsClass} ${centered ? "justify-center" : ""}`}
      onClick={(event) => event.stopPropagation()}
    >
      {actions ?? (
        <>
          {primaryAction ? <ActionButton action={primaryAction} primary onAction={onAction} /> : null}
          {secondaryAction ? <ActionButton action={secondaryAction} onAction={onAction} /> : null}
        </>
      )}
    </div>
  );
}

function IconAction({
  label,
  pressed,
  active = false,
  onClick,
  children,
}: {
  label: string;
  pressed?: boolean;
  active?: boolean;
  onClick: (event: ReactMouseEvent<HTMLButtonElement>) => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      aria-pressed={pressed}
      onClick={(event) => {
        event.stopPropagation();
        onClick(event);
      }}
      className={`inline-grid [place-items:center] w-[44px] h-[44px] rounded-full [&_svg]:w-[20px] [&_svg]:h-[20px] [border:1px_solid_var(--stackdiorama-border)] [background:var(--stackdiorama-surface)] cursor-pointer focus-visible:[outline:2px_solid_var(--stackdiorama-teal)] focus-visible:[outline-offset:2px] ${
        active ? "[color:var(--stackdiorama-coral-text)]" : "[color:var(--stackdiorama-text)]"
      }`}
    >
      {children}
    </button>
  );
}

function StatList({ stats }: { stats?: HeroStat[] }) {
  if (!stats?.length) return null;
  return (
    <dl className="flex flex-wrap gap-x-[1.75rem] gap-y-[0.75rem] m-0">
      {stats.map((stat, index) => (
        <div key={index} className="grid gap-[0.125rem]">
          <dd className="m-0 text-[20px] font-[800] leading-none">{stat.value}</dd>
          <dt className="text-[12px] [color:var(--stackdiorama-muted)] [text-transform:uppercase] [letter-spacing:.06em]">
            {stat.label}
          </dt>
        </div>
      ))}
    </dl>
  );
}

export interface HeroCanvasLogoProps extends HeroBaseProps {
  eyebrow?: ReactNode;
  title?: ReactNode;
  description?: ReactNode;
  primaryAction?: HeroAction;
  secondaryAction?: HeroAction;
  actions?: ReactNode;
  /** "split" (default) puts the canvas beside the copy; "stacked" below it, left aligned; "centered" below it, centered. */
  variant?: "split" | "stacked" | "centered";
  /** Accessible name for the animated brandmark canvas. */
  canvasLabel?: string;
  canvasWidth?: number;
  canvasHeight?: number;
  /** Layer colors for the canvas brandmark, gold then orange then coral. */
  canvasColors?: string[];
  /** Color of the zero line the stack builds from. Defaults to gold. */
  canvasDotColor?: string;
  canvasClassName?: string;
  canvasStyle?: CSSProperties;
  /** Set to false to render one static frame instead of animating. */
  animated?: boolean;
  /** Space alias: primary action used when primaryAction is unset. */
  onStart?: (event: ReactMouseEvent<HTMLElement>) => void;
  startLabel?: ReactNode;
  /** Space alias: secondary action used when secondaryAction is unset. */
  onListen?: (event: ReactMouseEvent<HTMLElement>) => void;
  listenLabel?: ReactNode;
}

/**
 * Hero with the animated Stackdio brandmark drawn on a transparent
 * canvas. Animation pauses while offscreen, while the window is
 * unfocused or hidden, and renders one static frame when the user
 * prefers reduced motion.
 */
export function HeroCanvasLogo({
  eyebrow = "The tech stack for indie artists",
  title = "Your releases, your radio, your own stack.",
  description = "Distribution, live radio, and transparent royalties on one platform. Upload today, be heard everywhere next week.",
  subtitle,
  primaryAction,
  secondaryAction,
  actions,
  variant = "split",
  size = "md",
  image,
  imageSrc,
  imageAlt = "",
  canvasLabel = "Stackdio brandmark",
  canvasWidth = 560,
  canvasHeight = 620,
  canvasColors,
  canvasDotColor,
  canvasClassName = "",
  canvasStyle,
  animated = true,
  onStart,
  startLabel = "Start releasing",
  onListen,
  listenLabel = "Listen to radio",
  onClick,
  onAction,
  children,
  attributes,
  className = "",
  style,
  color,
  background,
  gradient,
  gradientFrom,
  gradientVia,
  gradientTo,
  gradientAngle,
  radius,
}: HeroCanvasLogoProps) {
  const hasImage = image !== undefined || imageSrc !== undefined;
  const safeCanvasWidth =
    Number.isFinite(canvasWidth) && canvasWidth > 0 ? canvasWidth : 560;
  const safeCanvasHeight =
    Number.isFinite(canvasHeight) && canvasHeight > 0 ? canvasHeight : 620;
  const canvasColorsKey =
    canvasColors?.filter((entry) => entry.trim().length > 0).join("|") ?? "";
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;

    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = safeCanvasWidth * ratio;
    canvas.height = safeCanvasHeight * ratio;
    context.setTransform(ratio, 0, 0, ratio, 0, 0);

    const layerColors = canvasColorsKey ? canvasColorsKey.split("|") : [];
    const layers = [
      {
        color: optionalColor(layerColors[0] ?? "#FFC145") ?? "#FFC145",
        from: 0.08,
        to: 0.4,
        paths: [
          "m711 565-86-49-87 49 36 25-219 126-218-124 33-23-88-50-80 42-2 66 355 200 355-201Z",
        ],
      },
      {
        color: optionalColor(layerColors[1] ?? "#FF8A47") ?? "#FF8A47",
        from: 0.38,
        to: 0.7,
        paths: [
          "m711 386-89-50-89 51 46 28-226 128-222-127 44-28-88-50-86 48-1 63 78 50 276 154 356-204Z",
          "m214 256 88 52 54-29 54 29 90-51-142-82Z",
        ],
      },
      {
        color: optionalColor(layerColors[2] ?? "#FF5A5F") ?? "#FF5A5F",
        from: 0.66,
        to: 1,
        paths: [
          "M360 0 162 110l-1 57 52 29 146-82 207 122-211 123L49 180 0 208l2 60 351 201 358-205v-60Z",
        ],
      },
    ];
    const layerPaths =
      typeof Path2D === "function"
        ? layers.map((layer) => layer.paths.map((path) => new Path2D(path)))
        : null;
    const ease = (value: number) => 1 - Math.pow(1 - value, 3);

    const draw = (time: number) => {
      const width = safeCanvasWidth;
      const height = safeCanvasHeight;
      context.clearRect(0, 0, width, height);
      if (!layerPaths) return;
      const progress = Math.min(1, time / 2400);
      const breathe =
        time > 2400 ? Math.sin((time - 2400) / 1100) * 1.6 : 0;
      const scale = Math.min(width / 712, height / 828) * 0.78;
      const originX = (width - 712 * scale) / 2;
      const originY = (height - 828 * scale) / 2 + breathe;
      const lineProgress = ease(Math.min(1, progress / 0.12));
      if (progress < 0.42 && lineProgress > 0) {
        context.save();
        context.strokeStyle = canvasDotColor ?? "#FFC145";
        context.lineWidth = Math.max(2, width * 0.009);
        context.lineCap = "round";
        context.globalAlpha =
          1 - Math.max(0, (progress - 0.3) / 0.12);
        const lineY = originY + 828 * scale + Math.max(6, height * 0.024);
        context.beginPath();
        context.moveTo(width / 2 - ((712 * scale) / 2) * lineProgress, lineY);
        context.lineTo(width / 2 + ((712 * scale) / 2) * lineProgress, lineY);
        context.stroke();
        context.restore();
      }
      layers.forEach((layer, index) => {
        const layerProgress = ease(
          Math.max(
            0,
            Math.min(1, (progress - layer.from) / (layer.to - layer.from)),
          ),
        );
        if (layerProgress <= 0) return;
        context.save();
        if (layerProgress < 1) {
          context.globalAlpha = layerProgress;
          context.translate(0, (1 - layerProgress) * height * 0.036);
        }
        context.translate(originX, originY);
        context.scale(scale, scale);
        context.fillStyle = layer.color;
        layerPaths[index].forEach((path) => context.fill(path));
        context.restore();
      });
    };
    const drawFinal = () => draw(2400);

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let onScreen = true;
    let windowFocused = document.hasFocus();
    let running = false;

    let elapsed = 0;
    let lastTime: number | null = null;
    const tick = (time: number) => {
      if (lastTime !== null) elapsed += Math.min(time - lastTime, 100);
      lastTime = time;
      draw(elapsed);
      frame = window.requestAnimationFrame(tick);
    };
    const stop = () => {
      if (frame) window.cancelAnimationFrame(frame);
      frame = 0;
      running = false;
      lastTime = null;
    };
    const sync = () => {
      const shouldRun =
        animated &&
        onScreen &&
        windowFocused &&
        !document.hidden &&
        !motionQuery.matches;
      if (shouldRun && !running) {
        running = true;
        frame = window.requestAnimationFrame(tick);
      } else if (!shouldRun) {
        stop();
        if (motionQuery.matches || !animated) drawFinal();
      }
    };

    drawFinal();
    const observer =
      typeof IntersectionObserver === "function"
        ? new IntersectionObserver(
            (entries) => {
              onScreen = entries.some((entry) => entry.isIntersecting);
              sync();
            },
            { threshold: 0.05 },
          )
        : null;
    observer?.observe(canvas);

    const onVisibility = () => sync();
    const onFocus = () => {
      windowFocused = true;
      sync();
    };
    const onBlur = () => {
      windowFocused = false;
      sync();
    };
    const onMotionChange = () => sync();
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("focus", onFocus);
    window.addEventListener("blur", onBlur);
    motionQuery.addEventListener("change", onMotionChange);
    sync();

    return () => {
      stop();
      observer?.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("focus", onFocus);
      window.removeEventListener("blur", onBlur);
      motionQuery.removeEventListener("change", onMotionChange);
    };
  }, [safeCanvasWidth, safeCanvasHeight, animated, canvasColorsKey, canvasDotColor, hasImage]);

  const centered = variant === "centered";
  const layoutClass =
    variant === "split"
      ? "[grid-template-columns:1.1fr_.9fr] max-[720px]:[grid-template-columns:1fr]"
      : "[grid-template-columns:1fr]";
  const canvasMaxWidth =
    size === "sm" ? "max-w-[300px]" : size === "lg" ? "max-w-[460px]" : "max-w-[380px]";
  const subtitleText = subtitle ?? description;
  return (
    <section
      {...attributes}
      data-variant={variant}
      data-size={size}
      onClick={rootClickHandler(attributes, onClick)}
      className={`stackdiorama-hero-canvas-logo ${sectionClass} ${layoutClass} items-center ${paddingClassFor(size, "p-[2.25rem] max-[720px]:p-[1.5rem]")} ${centered ? "text-center" : ""} ${className} ${attributes?.className ?? ""}`.trim()}
      style={rootStyle(background, color, radius, gradient, gradientFrom, gradientVia, gradientTo, gradientAngle, attributes, style)}
    >
      <div
        className={`grid gap-[0.875rem] min-w-0 ${centered ? "justify-items-center" : "justify-items-start"}`}
      >
        {eyebrow ? <p className={eyebrowClass}>{eyebrow}</p> : null}
        <h1 className={titleClassFor(size)}>{title}</h1>
        {subtitleText ? <p className={descriptionClass}>{subtitleText}</p> : null}
        <ActionRow
          actions={actions}
          primaryAction={primaryAction ?? (onStart ? { label: startLabel, onClick: onStart } : actions === undefined ? { label: startLabel, href: "#signup" } : undefined)}
          secondaryAction={secondaryAction ?? (onListen ? { label: listenLabel, onClick: onListen } : actions === undefined ? { label: listenLabel, href: "#radio" } : undefined)}
          centered={centered}
          onAction={onAction}
        />
        {children}
      </div>
      {image !== undefined ? (
        <div className={`w-full ${canvasMaxWidth} justify-self-center`}>{image}</div>
      ) : imageSrc ? (
        <img
          src={imageSrc}
          alt={imageAlt}
          className={`block w-full ${canvasMaxWidth} h-auto justify-self-center`}
        />
      ) : (
        <canvas
          ref={canvasRef}
          role="img"
          aria-label={canvasLabel}
          width={safeCanvasWidth}
          height={safeCanvasHeight}
          style={canvasStyle}
          className={`block w-full ${canvasMaxWidth} h-auto justify-self-center bg-transparent border-0 [outline:none] ${canvasClassName}`.trim()}
        />
      )}
    </section>
  );
}

export interface HeroArtistProps extends HeroBaseProps {
  /** Banner image; `imageSrc`/`image` from HeroBaseProps take precedence. */
  bannerSrc?: string;
  bannerAlt?: string;
  avatarSrc?: string;
  avatarAlt?: string;
  /** Artist name. `title` is accepted as an alias and wins when both are set. */
  name?: ReactNode;
  title?: ReactNode;
  handle?: ReactNode;
  description?: ReactNode;
  verified?: boolean;
  verifiedLabel?: string;
  stats?: HeroStat[];
  primaryAction?: HeroAction;
  secondaryAction?: HeroAction;
  actions?: ReactNode;
  /** Renders a play button when set (Space onPlay). */
  onPlay?: (event: ReactMouseEvent<HTMLElement>) => void;
  playLabel?: ReactNode;
  following?: boolean;
  defaultFollowing?: boolean;
  /** Renders a follow toggle when set; onToggleFollow is the Space alias. */
  onFollow?: (following: boolean, event: ReactMouseEvent<HTMLElement>) => void;
  onToggleFollow?: (following: boolean, event: ReactMouseEvent<HTMLElement>) => void;
  followLabel?: ReactNode;
  followingLabel?: ReactNode;
  /** "banner" (default), "compact" with a shorter banner and avatar, or "centered". */
  variant?: "banner" | "compact" | "centered";
}

export function HeroArtist({
  bannerSrc,
  bannerAlt = "",
  avatarSrc,
  avatarAlt = "",
  name,
  title,
  handle,
  description,
  subtitle,
  verified = false,
  verifiedLabel = "Verified artist",
  stats,
  primaryAction,
  secondaryAction,
  actions,
  onPlay,
  playLabel = "Play top track",
  following,
  defaultFollowing = false,
  onFollow,
  onToggleFollow,
  followLabel = "Follow",
  followingLabel = "Following",
  variant = "banner",
  size = "md",
  image,
  imageSrc,
  imageAlt,
  onClick,
  onAction,
  children,
  attributes,
  className = "",
  style,
  color,
  background,
  gradient,
  gradientFrom,
  gradientVia,
  gradientTo,
  gradientAngle,
  radius,
}: HeroArtistProps) {
  const centered = variant === "centered";
  const compact = variant === "compact";
  const banner = imageSrc ?? bannerSrc;
  const bannerHeight = compact
    ? "h-[110px] max-[720px]:h-[90px]"
    : size === "sm"
      ? "h-[140px] max-[720px]:h-[110px]"
      : size === "lg"
        ? "h-[240px] max-[720px]:h-[160px]"
        : "h-[190px] max-[720px]:h-[140px]";
  const avatarSize = compact
    ? "w-[72px] h-[72px]"
    : size === "sm"
      ? "w-[72px] h-[72px]"
      : size === "lg"
        ? "w-[120px] h-[120px]"
        : "w-[96px] h-[96px]";
  const subtitleText = subtitle ?? description;
  const [innerFollowing, setInnerFollowing] = useState(defaultFollowing);
  const currentFollowing = following ?? innerFollowing;
  const followHandler = onFollow ?? onToggleFollow;
  const bareArtist = name === undefined && title === undefined;
  const [innerPlaying, setInnerPlaying] = useState(false);
  const showDefaultActions =
    actions === undefined && !onPlay && !followHandler && !primaryAction && !secondaryAction;
  return (
    <section
      {...attributes}
      data-variant={variant}
      data-size={size}
      onClick={rootClickHandler(attributes, onClick)}
      className={`stackdiorama-hero-artist ${sectionClass} gap-0 ${centered ? "text-center" : ""} ${className} ${attributes?.className ?? ""}`.trim()}
      style={rootStyle(background, color, radius, gradient, gradientFrom, gradientVia, gradientTo, gradientAngle, attributes, style)}
    >
      <div className={bannerHeight}>
        {image !== undefined ? (
          image
        ) : banner ? (
          <img
            src={banner}
            alt={imageAlt ?? bannerAlt}
            className="block w-full h-full object-cover"
          />
        ) : (
          <span className={artworkPlaceholderClass} aria-hidden="true">
            <MusicIcon />
          </span>
        )}
      </div>
      <div
        className={`grid gap-[0.875rem] ${size === "sm" ? "p-[1.25rem]" : size === "lg" ? "p-[2.25rem]" : "p-[1.75rem]"} pt-0 max-[720px]:p-[1.25rem] max-[720px]:pt-0 ${centered ? "justify-items-center" : ""}`}
      >
        <div
          className={`flex flex-wrap items-end gap-[1rem] [margin-top:-2.75rem] ${centered ? "justify-center" : ""}`}
        >
          {avatarSrc ? (
            <img
              src={avatarSrc}
              alt={avatarAlt}
              className={`${avatarSize} rounded-full object-cover [border:4px_solid_var(--stackdiorama-surface)]`}
            />
          ) : (
            <span
              className={`grid [place-items:center] ${avatarSize} rounded-full [background:var(--stackdiorama-teal)] text-white text-[36px] [border:4px_solid_var(--stackdiorama-surface)]`}
              aria-hidden="true"
            >
              <MusicIcon />
            </span>
          )}
          <div className="grid gap-[0.125rem] min-w-0 pb-[0.25rem]">
            <h1 className={`${titleClassFor(size)} flex items-center gap-[0.5rem]`}>
              {title ?? name ?? "ORU"}
              {verified || bareArtist ? (
                <span
                  className="inline-grid [place-items:center] w-[22px] h-[22px] rounded-full [background:var(--stackdiorama-teal)] text-white text-[13px]"
                  role="img"
                  aria-label={verifiedLabel}
                >
                  <CheckIcon />
                </span>
              ) : null}
            </h1>
            {(handle ?? (bareArtist ? "@oru - Japanese Pop Rock" : undefined)) ? <p className="m-0 [color:var(--stackdiorama-muted)]">{handle ?? "@oru - Japanese Pop Rock"}</p> : null}
          </div>
        </div>
        {(subtitleText ?? (bareArtist ? "Japanese pop rock for daily life. The album Mada Ikiteiru is out now - five tracks, streaming in OGG with full thumbnails." : undefined)) ? <p className={descriptionClass}>{subtitleText ?? "Japanese pop rock for daily life. The album Mada Ikiteiru is out now - five tracks, streaming in OGG with full thumbnails."}</p> : null}
        <StatList stats={stats ?? (bareArtist ? [
          { label: "Followers", value: "48.2K" },
          { label: "Plays / month", value: "269K" },
          { label: "Tracks", value: "27" },
        ] : undefined)} />
        {actions ? (
          <ActionRow actions={actions} centered={centered} onAction={onAction} />
        ) : onPlay || followHandler || primaryAction || secondaryAction || showDefaultActions ? (
          <div className={`${actionsClass} ${centered ? "justify-center" : ""}`} onClick={(event) => event.stopPropagation()}>
            {onPlay || showDefaultActions ? (
              <Button variant="primary" size="lg" icon={innerPlaying ? <PauseIcon /> : <PlayIcon />} aria-pressed={innerPlaying} onClick={(event) => { event.stopPropagation(); setInnerPlaying(!innerPlaying); onPlay?.(event); onAction?.(); }}>
                {innerPlaying ? "Pause" : playLabel}
              </Button>
            ) : null}
            {followHandler || showDefaultActions ? (
              <Button
                variant={currentFollowing ? "secondary" : "primary"}
                size="lg"
                aria-pressed={currentFollowing}
                onClick={(event) => {
                  event.stopPropagation();
                  const next = !currentFollowing;
                  if (following === undefined) setInnerFollowing(next);
                  followHandler?.(next, event);
                  onAction?.();
                }}
              >
                {currentFollowing ? followingLabel : followLabel}
              </Button>
            ) : null}
            {primaryAction ? <ActionButton action={primaryAction} primary={!onPlay && !followHandler} onAction={onAction} /> : null}
            {secondaryAction ? <ActionButton action={secondaryAction} onAction={onAction} /> : null}
          </div>
        ) : null}
        {children}
      </div>
    </section>
  );
}

export interface HeroAlbumProps extends HeroBaseProps {
  /** Artwork image; `imageSrc`/`image` from HeroBaseProps take precedence. */
  artworkSrc?: string;
  artworkAlt?: string;
  eyebrow?: ReactNode;
  title: ReactNode;
  /** Artist line; `subtitle` from HeroBaseProps is an alias used when this is unset. */
  artist?: ReactNode;
  meta?: ReactNode;
  description?: ReactNode;
  tracks?: HeroTrack[];
  isPlaying?: boolean;
  /** Initial playing state when isPlaying is uncontrolled. */
  defaultPlaying?: boolean;
  liked?: boolean;
  defaultLiked?: boolean;
  /** Renders a like toggle when set; onToggleLike is the Space alias. */
  onLike?: (liked: boolean, event: ReactMouseEvent<HTMLElement>) => void;
  onToggleLike?: (liked: boolean, event: ReactMouseEvent<HTMLElement>) => void;
  likeLabel?: string;
  unlikeLabel?: string;
  onShare?: (event: ReactMouseEvent<HTMLElement>) => void;
  shareLabel?: string;
  /** Fires with `onAction` on every play/pause press, plus `onPlay` or `onPause`. */
  onPlayPause?: () => void;
  /** Fires only when the press starts playback (`isPlaying` was false). */
  onPlay?: () => void;
  /** Fires only when the press pauses playback (`isPlaying` was true). */
  onPause?: () => void;
  onPrevious?: () => void;
  onNext?: () => void;
  playLabel?: string;
  pauseLabel?: string;
  previousLabel?: string;
  nextLabel?: string;
  /** Playback progress from 0 to 100. */
  progress?: number;
  progressLabel?: string;
  primaryAction?: HeroAction;
  secondaryAction?: HeroAction;
  actions?: ReactNode;
  /** "split" (default), "stacked" with artwork above the copy, or "compact" with smaller artwork. */
  variant?: "split" | "stacked" | "compact";
}

export function HeroAlbum({
  artworkSrc,
  artworkAlt = "",
  eyebrow,
  title,
  artist,
  subtitle,
  meta,
  description,
  tracks,
  isPlaying: isPlayingProp,
  defaultPlaying = false,
  liked,
  defaultLiked = false,
  onLike,
  onToggleLike,
  likeLabel = "Like album",
  unlikeLabel = "Unlike album",
  onShare,
  shareLabel = "Share album",
  onPlayPause,
  onPlay: onPlayProp,
  onPause: onPauseProp,
  onPrevious,
  onNext,
  playLabel = "Play album",
  pauseLabel = "Pause album",
  previousLabel = "Previous track",
  nextLabel = "Next track",
  progress,
  progressLabel = "Playback progress",
  primaryAction,
  secondaryAction,
  actions,
  variant = "split",
  size = "md",
  image,
  imageSrc,
  imageAlt,
  onClick,
  onAction,
  children,
  attributes,
  className = "",
  style,
  color,
  background,
  gradient,
  gradientFrom,
  gradientVia,
  gradientTo,
  gradientAngle,
  radius,
}: HeroAlbumProps) {
  const artwork = imageSrc ?? artworkSrc;
  const artistLine = artist ?? subtitle;
  const [innerPlaying, setInnerPlaying] = useState(defaultPlaying);
  const isPlaying = isPlayingProp ?? innerPlaying;
  const [innerLiked, setInnerLiked] = useState(defaultLiked);
  const currentLiked = liked ?? innerLiked;
  const likeHandler = onLike ?? onToggleLike;
  const showDefaultIconActions = actions === undefined && !primaryAction && !secondaryAction;
  const onPlay = onPlayProp ?? onPauseProp;
  const onPause = onPauseProp ?? onPlayProp;
  const handlePlayPause = (event: ReactMouseEvent<HTMLElement>) => {
    event.stopPropagation();
    if (isPlayingProp === undefined) setInnerPlaying(!isPlaying);
    onPlayPause?.();
    if (isPlaying) onPause?.();
    else onPlay?.();
    onAction?.();
  };
  const layoutClass =
    variant === "stacked"
      ? "[grid-template-columns:1fr]"
      : variant === "compact"
        ? "[grid-template-columns:160px_1fr] max-[720px]:[grid-template-columns:1fr]"
        : size === "sm"
          ? "[grid-template-columns:200px_1fr] max-[720px]:[grid-template-columns:1fr]"
          : size === "lg"
            ? "[grid-template-columns:320px_1fr] max-[720px]:[grid-template-columns:1fr]"
            : "[grid-template-columns:260px_1fr] max-[720px]:[grid-template-columns:1fr]";
  const clampedProgress =
    progress === undefined || !Number.isFinite(progress)
      ? undefined
      : Math.min(100, Math.max(0, progress));
  const transportClass =
    "inline-grid [place-items:center] w-[44px] h-[44px] rounded-full [border:1px_solid_var(--stackdiorama-border)] [background:var(--stackdiorama-surface)] [color:var(--stackdiorama-text)] text-[20px] cursor-pointer focus-visible:[outline:2px_solid_var(--stackdiorama-teal)] focus-visible:[outline-offset:2px]";
  return (
    <section
      {...attributes}
      data-variant={variant}
      data-size={size}
      onClick={rootClickHandler(attributes, onClick)}
      className={`stackdiorama-hero-album ${sectionClass} ${layoutClass} items-center ${paddingClassFor(size, "p-[2rem] max-[720px]:p-[1.375rem]")} ${className} ${attributes?.className ?? ""}`.trim()}
      style={rootStyle(background, color, radius, gradient, gradientFrom, gradientVia, gradientTo, gradientAngle, attributes, style)}
    >
      <div className="aspect-square max-w-[320px] w-full overflow-hidden rounded-[14px]">
        {image !== undefined ? (
          image
        ) : artwork ? (
          <img
            src={artwork}
            alt={imageAlt ?? artworkAlt}
            className="block w-full h-full object-cover"
          />
        ) : (
          <span className={artworkPlaceholderClass} aria-hidden="true">
            <MusicIcon />
          </span>
        )}
      </div>
      <div className="grid gap-[0.8125rem] min-w-0 justify-items-start">
        {eyebrow ? <p className={eyebrowClass}>{eyebrow}</p> : null}
        <div className="grid gap-[0.25rem]">
          <h1 className={titleClassFor(size)}>{title}</h1>
          {artistLine ? (
            <p className="m-0 text-[17px] font-semibold">{artistLine}</p>
          ) : null}
          {meta ? <p className="m-0 [color:var(--stackdiorama-muted)] text-[14px]">{meta}</p> : null}
        </div>
        {description ? <p className={descriptionClass}>{description}</p> : null}
        {tracks?.length ? (
          <ol className="grid gap-[0.375rem] m-0 p-0 list-none w-full max-w-[520px]">
            {tracks.map((track, index) => (
              <li
                key={index}
                className="flex items-center gap-[0.75rem] [padding:0.5rem_0.75rem] rounded-[10px] [background:var(--stackdiorama-bg)]"
              >
                <span className="[color:var(--stackdiorama-muted)] text-[13px] w-[20px]">{index + 1}</span>
                <span className="flex-1 min-w-0 font-medium">{track.title}</span>
                {track.duration ? (
                  <span className="[color:var(--stackdiorama-muted)] text-[13px]">{track.duration}</span>
                ) : null}
              </li>
            ))}
          </ol>
        ) : null}
        {clampedProgress !== undefined ? (
          <div
            className="w-full max-w-[520px] h-[6px] rounded-full [background:var(--stackdiorama-border)] overflow-hidden"
            role="progressbar"
            aria-label={progressLabel}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(clampedProgress)}
          >
            <div
              className="h-full rounded-full [background:var(--stackdiorama-coral)]"
              style={{ width: `${clampedProgress}%` }}
            />
          </div>
        ) : null}
        {actions ? (
          <div className={actionsClass} onClick={(event) => event.stopPropagation()}>
            {actions}
          </div>
        ) : (
          <div className={actionsClass}>
            {onPrevious ? (
              <button type="button" className={transportClass} onClick={(event) => { event.stopPropagation(); onPrevious?.(); }} aria-label={previousLabel}>
                <PreviousIcon />
              </button>
            ) : null}
            <Button
              variant="primary"
              size="lg"
              onClick={handlePlayPause}
              icon={isPlaying ? <PauseIcon /> : <PlayIcon />}
              aria-pressed={isPlaying}
            >
              {isPlaying ? pauseLabel : playLabel}
            </Button>
            {onNext ? (
              <button type="button" className={transportClass} onClick={(event) => { event.stopPropagation(); onNext?.(); }} aria-label={nextLabel}>
                <NextIcon />
              </button>
            ) : null}
            {likeHandler || showDefaultIconActions ? (
              <IconAction
                label={currentLiked ? unlikeLabel : likeLabel}
                pressed={currentLiked}
                active={currentLiked}
                onClick={(event) => {
                  const next = !currentLiked;
                  if (liked === undefined) setInnerLiked(next);
                  likeHandler?.(next, event);
                  onAction?.();
                }}
              >
                <HeartIcon />
              </IconAction>
            ) : null}
            {onShare || showDefaultIconActions ? (
              <IconAction label={shareLabel} onClick={(event) => {
                  if (onShare) onShare(event);
                  else if (typeof navigator !== "undefined" && navigator.clipboard) {
                    void navigator.clipboard.writeText(window.location.href).catch(() => undefined);
                  }
                  onAction?.();
                }}>
                <ShareIcon />
              </IconAction>
            ) : null}
          </div>
        )}
        <ActionRow
          primaryAction={primaryAction}
          secondaryAction={secondaryAction}
          onAction={onAction}
        />
        {children}
      </div>
    </section>
  );
}

export interface HeroRadioProps extends HeroBaseProps {
  /** Artwork image; `imageSrc`/`image` from HeroBaseProps take precedence. */
  artworkSrc?: string;
  artworkAlt?: string;
  eyebrow?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  live?: boolean;
  liveLabel?: ReactNode;
  listeners?: ReactNode;
  listenersLabel?: ReactNode;
  nowPlaying?: ReactNode;
  isPlaying?: boolean;
  /** Initial listening state when isPlaying is uncontrolled. */
  defaultPlaying?: boolean;
  /** Space alias fired when listening starts, alongside onPlay. */
  onListen?: () => void;
  /** Fires with `onAction` on every listen/stop press, plus `onPlay` or `onPause`. */
  onListenToggle?: () => void;
  /** Fires only when the press starts listening (`isPlaying` was false). */
  onPlay?: () => void;
  /** Fires only when the press stops listening (`isPlaying` was true). */
  onPause?: () => void;
  listenLabel?: string;
  stopLabel?: string;
  primaryAction?: HeroAction;
  secondaryAction?: HeroAction;
  actions?: ReactNode;
  /** "split" (default), "stacked" with artwork below the copy, or "compact" with smaller artwork. */
  variant?: "split" | "stacked" | "compact";
}

export function HeroRadio({
  artworkSrc,
  artworkAlt = "",
  eyebrow,
  title,
  description,
  subtitle,
  live = true,
  liveLabel = "Live now",
  listeners = "3,218",
  listenersLabel = "listening now",
  nowPlaying = "Now playing: Kawaranai Rizumu - ORU",
  isPlaying: isPlayingProp,
  defaultPlaying = false,
  onListen,
  onListenToggle,
  onPlay: onPlayProp,
  onPause: onPauseProp,
  listenLabel = "Listen live",
  stopLabel = "Stop listening",
  primaryAction,
  secondaryAction,
  actions,
  variant = "split",
  size = "md",
  image,
  imageSrc,
  imageAlt,
  onClick,
  onAction,
  children,
  attributes,
  className = "",
  style,
  color,
  background,
  gradient,
  gradientFrom,
  gradientVia,
  gradientTo,
  gradientAngle,
  radius,
}: HeroRadioProps) {
  const artwork = imageSrc ?? artworkSrc;
  const subtitleText = subtitle ?? description;
  const [innerPlaying, setInnerPlaying] = useState(defaultPlaying);
  const isPlaying = isPlayingProp ?? innerPlaying;
  const onPlay = onPlayProp ?? onPauseProp;
  const onPause = onPauseProp ?? onPlayProp;
  const handleListenToggle = (event: ReactMouseEvent<HTMLElement>) => {
    event.stopPropagation();
    if (isPlayingProp === undefined) setInnerPlaying(!isPlaying);
    onListenToggle?.();
    if (isPlaying) onPause?.();
    else {
      onPlay?.();
      onListen?.();
    }
    onAction?.();
  };
  const layoutClass =
    variant === "stacked"
      ? "[grid-template-columns:1fr]"
      : variant === "compact"
        ? "[grid-template-columns:1fr_140px] max-[720px]:[grid-template-columns:1fr]"
        : size === "sm"
          ? "[grid-template-columns:1fr_160px] max-[720px]:[grid-template-columns:1fr]"
          : size === "lg"
            ? "[grid-template-columns:1fr_280px] max-[720px]:[grid-template-columns:1fr]"
            : "[grid-template-columns:1fr_220px] max-[720px]:[grid-template-columns:1fr]";
  return (
    <section
      {...attributes}
      data-variant={variant}
      data-size={size}
      onClick={rootClickHandler(attributes, onClick)}
      className={`stackdiorama-hero-radio ${sectionClass} ${layoutClass} items-center ${paddingClassFor(size, "p-[2rem] max-[720px]:p-[1.375rem]")} ${className} ${attributes?.className ?? ""}`.trim()}
      style={rootStyle(background, color, radius, gradient, gradientFrom, gradientVia, gradientTo, gradientAngle, attributes, style)}
    >
      <div className="grid gap-[0.8125rem] min-w-0 justify-items-start">
        {eyebrow ? <p className={eyebrowClass}>{eyebrow}</p> : null}
        <div className="flex flex-wrap items-center gap-[0.75rem]">
          {live ? (
            <span className="inline-flex items-center gap-[0.4375rem] [padding:0.3125rem_0.6875rem] rounded-full [background:var(--stackdiorama-coral-strong)] text-white text-[12px] font-[800] [text-transform:uppercase] [letter-spacing:.07em]">
              <span className="w-[8px] h-[8px] rounded-full bg-white" aria-hidden="true" />
              {liveLabel}
            </span>
          ) : null}
          {listeners !== undefined ? (
            <span className="inline-flex items-center gap-[0.4375rem] [color:var(--stackdiorama-muted)] text-[14px]">
              <HeadphonesIcon aria-hidden="true" />
              <strong className="[color:var(--stackdiorama-text)]">{listeners}</strong>
              {listenersLabel}
            </span>
          ) : null}
        </div>
        <h1 className={titleClassFor(size)}>{title}</h1>
        {subtitleText ? <p className={descriptionClass}>{subtitleText}</p> : null}
        {nowPlaying ? (
          <p className="m-0 inline-flex items-center gap-[0.5rem] font-medium">
            <RadioIcon aria-hidden="true" />
            {nowPlaying}
          </p>
        ) : null}
        {actions ? (
          <div className={actionsClass} onClick={(event) => event.stopPropagation()}>
            {actions}
          </div>
        ) : (
          <Button
            variant="primary"
            size="lg"
            onClick={handleListenToggle}
            icon={isPlaying ? <PauseIcon /> : <PlayIcon />}
            aria-pressed={isPlaying}
          >
            {isPlaying ? stopLabel : listenLabel}
          </Button>
        )}
        <ActionRow
          primaryAction={primaryAction}
          secondaryAction={secondaryAction}
          onAction={onAction}
        />
        {children}
      </div>
      <div className="aspect-square w-full max-w-[240px] overflow-hidden rounded-[14px] justify-self-end max-[720px]:justify-self-start">
        {image !== undefined ? (
          image
        ) : artwork ? (
          <img
            src={artwork}
            alt={imageAlt ?? artworkAlt}
            className="block w-full h-full object-cover"
          />
        ) : (
          <span className={artworkPlaceholderClass} aria-hidden="true">
            <RadioIcon />
          </span>
        )}
      </div>
    </section>
  );
}

export interface HeroDashboardProps extends HeroBaseProps {
  eyebrow?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  stats?: HeroStat[];
  primaryAction?: HeroAction;
  secondaryAction?: HeroAction;
  actions?: ReactNode;
  /** Space alias: primary action used when primaryAction is unset. */
  onOpen?: (event: ReactMouseEvent<HTMLElement>) => void;
  openLabel?: ReactNode;
  /** Extra panel content, for example a chart, shown beside the copy. Wins over `image`/`imageSrc`. */
  media?: ReactNode;
  /** "split" (default) puts media beside the copy; "stacked" below it; "centered" centers the copy with media below. */
  variant?: "split" | "stacked" | "centered";
}

export function HeroDashboard({
  eyebrow,
  title,
  description,
  subtitle,
  stats,
  primaryAction,
  secondaryAction,
  actions,
  onOpen,
  openLabel = "Open dashboard",
  media,
  variant = "split",
  size = "md",
  image,
  imageSrc,
  imageAlt = "",
  onClick,
  onAction,
  children,
  attributes,
  className = "",
  style,
  color,
  background,
  gradient,
  gradientFrom,
  gradientVia,
  gradientTo,
  gradientAngle,
  radius,
}: HeroDashboardProps) {
  const centered = variant === "centered";
  const panel =
    media ??
    image ??
    (imageSrc ? (
      <img src={imageSrc} alt={imageAlt} className="block w-full h-auto rounded-[14px]" />
    ) : undefined);
  const subtitleText = subtitle ?? description;
  return (
    <section
      {...attributes}
      data-variant={variant}
      data-size={size}
      onClick={rootClickHandler(attributes, onClick)}
      className={`stackdiorama-hero-dashboard ${sectionClass} ${panel && variant === "split" ? "[grid-template-columns:1.1fr_.9fr] max-[720px]:[grid-template-columns:1fr]" : "[grid-template-columns:1fr]"} items-center ${paddingClassFor(size, "p-[2.125rem] max-[720px]:p-[1.375rem]")} ${centered ? "text-center" : ""} ${className} ${attributes?.className ?? ""}`.trim()}
      style={rootStyle(background, color, radius, gradient, gradientFrom, gradientVia, gradientTo, gradientAngle, attributes, style)}
    >
      <div
        className={`grid gap-[0.875rem] min-w-0 ${centered ? "justify-items-center" : "justify-items-start"}`}
      >
        {eyebrow ? <p className={eyebrowClass}>{eyebrow}</p> : null}
        <h1 className={titleClassFor(size)}>{title}</h1>
        {subtitleText ? <p className={descriptionClass}>{subtitleText}</p> : null}
        <StatList stats={stats ?? [
          { label: "Plays", value: "269.6K" },
          { label: "Royalties", value: "Rp2.73M" },
          { label: "Followers", value: "48,210" },
        ]} />
        <ActionRow
          actions={actions}
          primaryAction={primaryAction ?? (onOpen ? { label: openLabel, onClick: onOpen } : actions === undefined ? { label: openLabel, href: "#dashboard" } : undefined)}
          secondaryAction={secondaryAction}
          centered={centered}
          onAction={onAction}
        />
        {children}
      </div>
      {panel ? <div className="min-w-0">{panel}</div> : null}
    </section>
  );
}

export interface HeroDarkCtaProps extends HeroBaseProps {
  eyebrow?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  /** Primary call to action; `primaryAction` is an alias used when this is unset. */
  action?: HeroAction;
  primaryAction?: HeroAction;
  secondaryAction?: HeroAction;
  actions?: ReactNode;
  /** Space alias: primary action used when action/primaryAction is unset. */
  onSignup?: (event: ReactMouseEvent<HTMLElement>) => void;
  signupLabel?: ReactNode;
  align?: "left" | "center";
  /**
   * "dark" (default) is the slate panel, "light" uses the surface
   * background, and "outline" is transparent with a border. Explicit
   * `color`, `background`, and gradient props win over the variant.
   */
  variant?: "dark" | "light" | "outline";
}

export function HeroDarkCta({
  eyebrow,
  title,
  description,
  subtitle,
  action,
  primaryAction,
  secondaryAction,
  actions,
  onSignup,
  signupLabel = "Create artist account",
  align = "center",
  variant = "dark",
  size = "md",
  image,
  imageSrc,
  imageAlt = "",
  onClick,
  onAction,
  children,
  attributes,
  className = "",
  style,
  color,
  background,
  gradient,
  gradientFrom,
  gradientVia,
  gradientTo,
  gradientAngle,
  radius,
}: HeroDarkCtaProps) {
  const centered = align === "center";
  const subtitleText = subtitle ?? description;
  const variantColor =
    color ?? (variant === "dark" ? "#ffffff" : "var(--stackdiorama-text)");
  const variantBackground =
    background ??
    (variant === "dark"
      ? "#282D35"
      : variant === "light"
        ? "var(--stackdiorama-surface)"
        : "transparent");
  return (
    <section
      {...attributes}
      data-variant={variant}
      data-size={size}
      onClick={rootClickHandler(attributes, onClick)}
      className={`stackdiorama-hero-dark-cta ${sectionClass} ${variant === "outline" ? "[border-color:var(--stackdiorama-border)]" : "[border-color:transparent]"} ${paddingClassFor(size, "p-[2.625rem_2.125rem] max-[720px]:p-[1.75rem_1.375rem]")} ${centered ? "text-center justify-items-center" : "justify-items-start"} ${className} ${attributes?.className ?? ""}`.trim()}
      style={rootStyle(
        variantBackground,
        variantColor,
        radius,
        gradient,
        gradientFrom,
        gradientVia,
        gradientTo,
        gradientAngle,
        attributes,
        style,
      )}
    >
      <div className={`grid gap-[0.8125rem] max-w-[680px] ${centered ? "justify-items-center" : "justify-items-start"}`}>
        {image !== undefined ? (
          image
        ) : imageSrc ? (
          <img
            src={imageSrc}
            alt={imageAlt}
            className="block max-w-full h-auto rounded-[14px]"
          />
        ) : null}
        {eyebrow ? (
          <p className="[color:var(--stackdiorama-gold)] [font-weight:800] [text-transform:uppercase] [letter-spacing:.08em] text-[12px] m-0">
            {eyebrow}
          </p>
        ) : null}
        <h2 className={titleClassFor(size)}>{title}</h2>
        {subtitleText ? (
          <p className="m-0 leading-[1.55] opacity-[.82]">{subtitleText}</p>
        ) : null}
        <ActionRow
          actions={actions}
          primaryAction={action ?? primaryAction ?? (onSignup ? { label: signupLabel, onClick: onSignup } : actions === undefined ? { label: signupLabel, href: "#signup" } : undefined)}
          secondaryAction={secondaryAction ?? (actions === undefined && !action && !primaryAction && !onSignup ? { label: "See the player", href: "#player" } : undefined)}
          centered={centered}
          onAction={onAction}
        />
        {children}
      </div>
    </section>
  );
}

export default HeroCanvasLogo;
