import type { CSSProperties, HTMLAttributes, MouseEvent, ReactNode } from "react";
import { Button } from "./Button";
import { customStyle, optionalColor, safeBackground, safeGradient } from "./customize";
import { safeHref, safeRel } from "./safeHref";

export type HeroVariant = "soft" | "solid" | "outline" | "minimal";
export type HeroSize = "sm" | "md" | "lg";
export type HeroAlign = "left" | "center" | "right";

export interface HeroActionItem {
  label: ReactNode;
  href?: string;
  target?: string;
  disabled?: boolean;
  onClick?: () => void;
}

export interface HeroProps {
  /** Small pill above the title. Alias: `eyebrow` (badge wins when both are set). */
  badge?: ReactNode;
  eyebrow?: ReactNode;
  title?: ReactNode;
  /** Heading element for the title. Default "h1". */
  titleAs?: "h1" | "h2" | "h3";
  /** Supporting text under the title. Alias: `description` (subtitle wins). */
  subtitle?: ReactNode;
  description?: ReactNode;
  /** Built-in primary call to action. Ignored when `actions` is set. */
  primaryAction?: HeroActionItem;
  /** Built-in secondary call to action. Ignored when `actions` is set. */
  secondaryAction?: HeroActionItem;
  /** Custom action slot; takes precedence over the built-in actions. */
  actions?: ReactNode;
  /** Media slot shown beside the copy. Takes precedence over `image`. */
  media?: ReactNode;
  /** Image URL rendered in the media slot when `media` is not set. */
  image?: string;
  imageAlt?: string;
  mediaPosition?: "left" | "right";
  /** Extra content rendered after the actions. */
  children?: ReactNode;
  variant?: HeroVariant;
  size?: HeroSize;
  align?: HeroAlign;
  color?: string;
  background?: string;
  /** true: gradient background (wins over `background`). false: solid background. */
  gradient?: boolean;
  gradientFrom?: string;
  gradientVia?: string;
  gradientTo?: string;
  gradientAngle?: number;
  radius?: number | string;
  /** Fires with the primary action's own onClick; does not trigger root onClick. */
  onPrimaryAction?: (event: MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => void;
  /** Fires with the secondary action's own onClick; does not trigger root onClick. */
  onSecondaryAction?: (event: MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => void;
  /** Click on the hero root; merged with `attributes.onClick` (both fire). */
  onClick?: (event: MouseEvent<HTMLElement>) => void;
  /** Custom attributes spread on the root element. */
  attributes?: HTMLAttributes<HTMLElement> & Record<`data-${string}`, string | number | boolean | undefined>;
  className?: string;
  contentClassName?: string;
  badgeClassName?: string;
  titleClassName?: string;
  subtitleClassName?: string;
  actionsClassName?: string;
  mediaClassName?: string;
  style?: CSSProperties;
}

const variantStyles: Record<HeroVariant, CSSProperties> = {
  // Soft keeps its background in a class so the dark-theme rule in
  // styles.css can override it; the other variants are solid inline.
  soft: { color: "var(--stackdiorama-text)" },
  solid: { background: "var(--stackdiorama-coral-strong)", color: "#fff", borderColor: "transparent" },
  outline: { background: "var(--stackdiorama-surface)", color: "var(--stackdiorama-text)" },
  minimal: { background: "transparent", color: "var(--stackdiorama-text)", borderColor: "transparent" },
};

/** Solid fallback used when the gradient is explicitly turned off. */
const solidFallback: Record<HeroVariant, string> = {
  soft: "var(--stackdiorama-surface)",
  solid: "var(--stackdiorama-coral-strong)",
  outline: "var(--stackdiorama-surface)",
  minimal: "transparent",
};

const contentPadding: Record<HeroSize, string> = {
  sm: "p-[1.5rem]",
  md: "p-[2.375rem] max-[720px]:p-[1.5rem]",
  lg: "p-[3.5rem] max-[720px]:p-[1.75rem]",
};

const titleSizes: Record<HeroSize, string | undefined> = {
  sm: "clamp(22px, 2.6vw, 30px)",
  md: undefined,
  lg: "clamp(34px, 4.6vw, 56px)",
};

function HeroCta({
  action, primary, onAction,
}: {
  action: HeroActionItem;
  primary?: boolean;
  onAction?: (event: MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => void;
}) {
  const handleClick = (event: MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => {
    event.stopPropagation();
    if (action.disabled) {
      event.preventDefault();
      return;
    }
    action.onClick?.();
    onAction?.(event);
  };
  const href = safeHref(action.href);
  if (href) {
    return (
      <a
        href={href}
        target={action.target}
        rel={safeRel(action.target, undefined)}
        aria-disabled={action.disabled || undefined}
        onClick={handleClick}
        className={`inline-flex items-center justify-center gap-[0.5rem] min-h-[44px] [padding:0.625rem_1.125rem] [border:1px_solid_transparent] [border-radius:var(--stackdiorama-radius)] font-semibold no-underline focus-visible:[outline:2px_solid_var(--stackdiorama-teal)] focus-visible:[outline-offset:2px] ${action.disabled ? "opacity-50 pointer-events-none" : "cursor-pointer"} ${primary ? "[background:var(--stackdiorama-coral-strong)] text-white" : "[background:var(--stackdiorama-surface)] [border-color:var(--stackdiorama-border)] [color:var(--stackdiorama-text)]"}`}
      >
        {action.label}
      </a>
    );
  }
  return (
    <Button variant={primary ? "primary" : "secondary"} size="lg" disabled={action.disabled} onClick={handleClick}>
      {action.label}
    </Button>
  );
}

export function Hero({
  badge, eyebrow, title, titleAs = "h1", subtitle, description,
  primaryAction, secondaryAction, actions, media, image, imageAlt = "",
  mediaPosition = "right", children, variant = "soft", size = "md", align = "left",
  color, background, gradient, gradientFrom, gradientVia, gradientTo, gradientAngle = 135,
  radius, onPrimaryAction, onSecondaryAction, onClick, attributes,
  className = "", contentClassName = "", badgeClassName = "", titleClassName = "",
  subtitleClassName = "", actionsClassName = "", mediaClassName = "", style,
}: HeroProps) {
  const centered = align === "center";
  const badgeContent = badge ?? eyebrow;
  const subtitleContent = subtitle ?? description;
  const mediaContent = media ?? (image ? (
    <img src={image} alt={imageAlt} className="max-w-full h-auto rounded-[12px]" />
  ) : null);
  const hasActions = Boolean(actions ?? primaryAction ?? secondaryAction);

  const angle = Number.isFinite(gradientAngle) ? gradientAngle : 135;
  const solidBackground =
    typeof background === "string" && background.includes("linear-gradient")
      ? undefined
      : background;
  const resolvedBackground = gradient
    ? safeGradient(`linear-gradient(${angle}deg, ${gradientFrom ?? "var(--stackdiorama-coral, #ff5a5f)"}${gradientVia ? `, ${gradientVia} 55%` : ""}, ${gradientTo ?? "var(--stackdiorama-orange, #ff8a47)"})`)
    : gradient === false
      ? solidBackground ?? solidFallback[variant]
      : background;

  const handleClick = attributes?.onClick || onClick
    ? (event: MouseEvent<HTMLElement>) => {
        attributes?.onClick?.(event);
        onClick?.(event);
      }
    : undefined;

  const TitleTag = titleAs;
  const titleStyle: CSSProperties | undefined = titleSizes[size]
    ? { fontSize: titleSizes[size] }
    : undefined;

  return (
    <section
      {...attributes}
      onClick={handleClick}
      className={`stackdiorama-hero stackdiorama-hero--${variant} stackdiorama-hero--${size} stackdiorama-hero--${align} grid items-center [border:1px_solid_var(--stackdiorama-border)] rounded-[16px] overflow-hidden relative [font-family:var(--stackdiorama-font)] max-[720px]:[grid-template-columns:1fr] ${variant === "soft" ? "[background:linear-gradient(150deg,color-mix(in_srgb,var(--stackdiorama-coral)_8%,var(--stackdiorama-surface)),var(--stackdiorama-surface)_55%,color-mix(in_srgb,var(--stackdiorama-gold)_10%,var(--stackdiorama-surface)))]" : ""} ${centered ? "text-center [justify-items:center]" : align === "right" ? "text-right [justify-items:end]" : ""}${handleClick ? " cursor-pointer" : ""} ${attributes?.className ?? ""} ${className}`.trim()}
      style={customStyle(
        {
          ...variantStyles[variant],
          gridTemplateColumns: mediaContent && !centered ? "1.1fr .9fr" : "1fr",
          ...attributes?.style,
        },
        { color: optionalColor(color), background: safeBackground(resolvedBackground), radius },
        style,
      )}
    >
      <div className={`min-w-0 ${contentPadding[size]} ${contentClassName}`.trim()}>
        {badgeContent ? (
          <p className={`inline-flex gap-[0.4375rem] items-center [color:var(--stackdiorama-coral-text)] [background:color-mix(in_srgb,var(--stackdiorama-coral)_14%,var(--stackdiorama-surface))] rounded-[8px] px-[0.75rem] py-[0.375rem] [font-weight:800] [text-transform:uppercase] [letter-spacing:.07em] text-[11.5px] ${badgeClassName}`.trim()}>
            {badgeContent}
          </p>
        ) : null}
        {title ? (
          <TitleTag
            className={`${titleAs === "h1" ? "" : "m-[1rem_0_0.75rem] text-[clamp(27px,3.6vw,42px)] leading-[1.08] [letter-spacing:-0.03em] font-[800]"} ${titleClassName}`.trim()}
            style={titleStyle}
          >
            {title}
          </TitleTag>
        ) : null}
        {subtitleContent ? (
          <p
            className={`${centered ? "mx-auto" : align === "right" ? "ml-auto" : ""} ${subtitleClassName}`.trim()}
            style={variant === "solid" && !color ? { color: "inherit", opacity: 0.88 } : undefined}
          >
            {subtitleContent}
          </p>
        ) : null}
        {hasActions ? (
          <div
            className={`flex flex-wrap gap-[0.625rem] ${centered ? "justify-center" : align === "right" ? "justify-end" : ""} ${actionsClassName}`.trim()}
            onClick={(event) => event.stopPropagation()}
          >
            {actions ?? (
              <>
                {primaryAction ? <HeroCta action={primaryAction} primary onAction={onPrimaryAction} /> : null}
                {secondaryAction ? <HeroCta action={secondaryAction} onAction={onSecondaryAction} /> : null}
              </>
            )}
          </div>
        ) : null}
        {children}
      </div>
      {mediaContent ? (
        <div
          className={`stackdiorama-hero__media min-w-0 flex flex-col items-center gap-[0.5rem] p-[1.625rem] ${mediaClassName}`.trim()}
          style={mediaPosition === "left" && !centered ? { order: -1 } : undefined}
        >
          {mediaContent}
        </div>
      ) : null}
    </section>
  );
}

export default Hero;
