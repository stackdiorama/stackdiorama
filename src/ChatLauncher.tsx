import { useEffect, useId, useRef, useState } from "react";
import type {
  ButtonHTMLAttributes,
  CSSProperties,
  HTMLAttributes,
  MouseEvent,
  ReactNode,
} from "react";
import { customStyle, optionalColor, safeBackground } from "./customize";
import { CloseIcon } from "./Icons/CloseIcon";
import { MessageIcon } from "./Icons/MessageIcon";

type RootAttributes = HTMLAttributes<HTMLElement> &
  Record<`data-${string}`, string | number | boolean | undefined>;

type ButtonAttributes = Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  "type" | "disabled" | "onClick" | "aria-label" | "aria-expanded" | "aria-haspopup" | "aria-controls"
> &
  Record<`data-${string}`, string | number | boolean | undefined>;

export type ChatLauncherVariant = "solid" | "outline" | "ghost" | "gradient";
export type ChatLauncherSize = "sm" | "md" | "lg";

export interface ChatLauncherProps {
  /** Controlled open state. Leave unset for uncontrolled state. */
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Launcher button style. Solid by default; gradient is opt-in. */
  variant?: ChatLauncherVariant;
  /** Launcher button size: sm 3rem, md 3.5rem (default), lg 4rem. */
  size?: ChatLauncherSize;
  /** Fires with onOpenChange whenever opening is requested. */
  onOpen?: () => void;
  /** Fires with onOpenChange whenever closing is requested. */
  onClose?: () => void;
  /**
   * Launcher button click. Call `event.preventDefault()` to stop the
   * panel from toggling.
   */
  onClick?: (event: MouseEvent<HTMLButtonElement>) => void;
  /** Disables the launcher button. An open panel can still be closed. */
  disabled?: boolean;
  unreadCount?: number;
  label?: string;
  panelTitle?: ReactNode;
  panelSubtitle?: ReactNode;
  position?: "bottom-right" | "bottom-left";
  /** Launcher icon while closed. Defaults to a message icon. */
  icon?: ReactNode;
  /** Close icon for the panel header and the launcher while open. */
  closeIcon?: ReactNode;
  closeLabel?: string;
  closeOnEscape?: boolean;
  /** Shown in the panel when no children are supplied. */
  emptyText?: ReactNode;
  /** Panel content, for example a ChatBox or message list. */
  children?: ReactNode;
  /** Attributes for the root element. */
  attributes?: RootAttributes;
  /** Attributes for the launcher button; managed keys are omitted. */
  buttonAttributes?: ButtonAttributes;
  /** Attributes for the panel; role, label and id stay managed. */
  panelAttributes?: RootAttributes;
  /** Class for the root element. */
  className?: string;
  /** Style for the root element, merged over `attributes.style`. */
  rootStyle?: CSSProperties;
  buttonClassName?: string;
  /** Style for the launcher button, merged over `style`. */
  buttonStyle?: CSSProperties;
  panelClassName?: string;
  panelStyle?: CSSProperties;
  headerClassName?: string;
  badgeClassName?: string;
  badgeStyle?: CSSProperties;
  /** Launcher button style. Kept for compatibility; see `buttonStyle`. */
  style?: CSSProperties;
  /** Launcher button text and icon color. */
  color?: string;
  /** Launcher button background while the gradient is disabled. */
  background?: string;
  gradient?: boolean;
  gradientFrom?: string;
  gradientTo?: string;
  /** Launcher button corner radius. */
  radius?: number | string;
  panelColor?: string;
  panelBackground?: string;
  panelGradient?: boolean;
  panelGradientFrom?: string;
  panelGradientTo?: string;
  panelRadius?: number | string;
  badgeColor?: string;
  badgeBackground?: string;
}

/**
 * Floating chat button with an unread count badge. It opens a chat
 * panel whose content is supplied as children. Escape closes the
 * panel and focus returns to the launcher button.
 */
export function ChatLauncher({
  open,
  defaultOpen = false,
  onOpenChange,
  variant = "solid",
  size = "md",
  onOpen,
  onClose,
  onClick,
  disabled = false,
  unreadCount = 0,
  label = "Open chat",
  panelTitle = "Chat",
  panelSubtitle,
  position = "bottom-right",
  icon,
  closeIcon,
  closeLabel = "Close chat",
  closeOnEscape = true,
  emptyText = "No messages yet.",
  children,
  attributes,
  buttonAttributes,
  panelAttributes,
  className = "",
  rootStyle,
  buttonClassName = "",
  buttonStyle,
  panelClassName = "",
  panelStyle,
  headerClassName = "",
  badgeClassName = "",
  badgeStyle,
  style,
  color,
  background,
  gradient,
  gradientFrom,
  gradientTo,
  radius,
  panelColor,
  panelBackground,
  panelGradient,
  panelGradientFrom,
  panelGradientTo,
  panelRadius,
  badgeColor,
  badgeBackground,
}: ChatLauncherProps) {
  const [innerOpen, setInnerOpen] = useState(defaultOpen);
  const isOpen = open ?? innerOpen;
  const buttonRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const wasOpenRef = useRef(isOpen);
  const panelId = `${useId()}-panel`;

  const setOpen = (next: boolean) => {
    if (open === undefined) setInnerOpen(next);
    onOpenChange?.(next);
    if (next) onOpen?.();
    else onClose?.();
  };

  useEffect(() => {
    if (isOpen && !wasOpenRef.current) closeRef.current?.focus();
    if (!isOpen && wasOpenRef.current) buttonRef.current?.focus();
    wasOpenRef.current = isOpen;
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || !closeOnEscape) return;
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape" && !event.defaultPrevented) setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isOpen, closeOnEscape, open, onOpenChange, onClose]);

  const unread = Number.isFinite(unreadCount)
    ? Math.max(0, Math.floor(unreadCount))
    : 0;
  const badgeText = unread > 99 ? "99+" : String(unread);
  const buttonLabel =
    unread > 0 ? `${label}, ${unread} unread messages` : label;
  const rightSide = position === "bottom-right";
  const buttonSize = { sm: "3rem", md: "3.5rem", lg: "4rem" }[size];
  const gradientActive =
    gradient === true || (variant === "gradient" && gradient !== false);
  const variantStyle: CSSProperties =
    variant === "outline"
      ? {
          background: "var(--stackdiorama-surface)",
          color: "var(--stackdiorama-text)",
          borderColor: optionalColor(color ?? "var(--stackdiorama-border-2)"),
        }
      : variant === "ghost"
        ? {
            background: "transparent",
            color: "var(--stackdiorama-text)",
            borderColor: "transparent",
          }
        : {
            background: "var(--stackdiorama-coral-strong)",
            color: "#fff",
            borderColor: "transparent",
          };
  const resolvedCloseIcon = closeIcon ?? <CloseIcon />;

  return (
    <div
      {...attributes}
      data-open={isOpen || undefined}
      className={`stackdiorama-chat-launcher fixed bottom-[1.25rem] z-[60] [font-family:var(--stackdiorama-font)] ${
        rightSide ? "right-[1.25rem]" : "left-[1.25rem]"
      } ${className} ${attributes?.className ?? ""}`.trim()}
      style={{ ...attributes?.style, ...rootStyle }}
    >
      {isOpen ? (
        <section
          {...panelAttributes}
          id={panelId}
          role="dialog"
          aria-label={typeof panelTitle === "string" ? panelTitle : "Chat"}
          className={`stackdiorama-chat-launcher__panel absolute grid [grid-template-rows:auto_1fr] w-[min(22.5rem,calc(100vw-2.5rem))] max-h-[min(35rem,calc(100dvh-7.5rem))] overflow-hidden [border:1px_solid_var(--stackdiorama-border)] rounded-[1rem] [background:var(--stackdiorama-surface)] [color:var(--stackdiorama-text)] [box-shadow:var(--stackdiorama-shadow-lg)] ${
            rightSide ? "right-0" : "left-0"
          } ${panelClassName} ${panelAttributes?.className ?? ""}`.trim()}
          style={customStyle(
            { bottom: `calc(${buttonSize} + 1rem)`, ...panelAttributes?.style },
            {
              color: optionalColor(panelColor),
              background: safeBackground(panelBackground),
              gradient: panelGradient,
              gradientFrom: panelGradientFrom,
              gradientTo: panelGradientTo,
              radius: panelRadius,
            },
            panelStyle,
          )}
        >
          <header
            className={`stackdiorama-chat-launcher__header flex items-center gap-[0.75rem] [padding:0.875rem_1rem] [border-bottom:1px_solid_var(--stackdiorama-border)] ${headerClassName}`.trim()}
          >
            <div className="grid gap-[1px] flex-1 min-w-0">
              <strong className="text-[1rem] leading-[1.3]">{panelTitle}</strong>
              {panelSubtitle ? (
                <span className="[color:var(--stackdiorama-muted)] text-[0.8125rem]">
                  {panelSubtitle}
                </span>
              ) : null}
            </div>
            <button
              ref={closeRef}
              type="button"
              onClick={() => setOpen(false)}
              aria-label={closeLabel}
              className="inline-grid [place-items:center] w-[2.25rem] h-[2.25rem] rounded-full [border:1px_solid_var(--stackdiorama-border)] [background:var(--stackdiorama-surface)] [color:var(--stackdiorama-text)] text-[1.125rem] cursor-pointer focus-visible:[outline:2px_solid_var(--stackdiorama-teal)] focus-visible:[outline-offset:2px]"
            >
              {resolvedCloseIcon}
            </button>
          </header>
          <div className="min-h-0 overflow-auto">
            {children ?? (
              <p className="m-0 [padding:1.25rem_1rem] [color:var(--stackdiorama-muted)]">
                {emptyText}
              </p>
            )}
          </div>
        </section>
      ) : null}
      <button
        {...buttonAttributes}
        ref={buttonRef}
        type="button"
        disabled={disabled}
        onClick={(event) => {
          onClick?.(event);
          if (!event.defaultPrevented) setOpen(!isOpen);
        }}
        aria-label={isOpen ? closeLabel : buttonLabel}
        aria-expanded={isOpen}
        aria-haspopup="dialog"
        aria-controls={isOpen ? panelId : undefined}
        data-variant={variant}
        data-size={size}
        className={`stackdiorama-chat-launcher__button stackdiorama-chat-launcher__button--${variant} relative inline-grid [place-items:center] rounded-full [border:1px_solid_transparent] text-[1.625rem] cursor-pointer disabled:cursor-not-allowed disabled:opacity-60 [box-shadow:var(--stackdiorama-shadow-lg)] focus-visible:[outline:2px_solid_var(--stackdiorama-teal)] focus-visible:[outline-offset:2px] ${buttonClassName} ${buttonAttributes?.className ?? ""}`.trim()}
        style={customStyle(
          {
            width: buttonSize,
            height: buttonSize,
            ...variantStyle,
            ...buttonAttributes?.style,
          },
          {
            color: optionalColor(color),
            background: safeBackground(background),
            gradient: gradientActive ? true : gradient,
            gradientFrom,
            gradientTo,
            radius,
          },
          { ...style, ...buttonStyle },
        )}
      >
        {isOpen ? resolvedCloseIcon : (icon ?? <MessageIcon />)}
        {unread > 0 && !isOpen ? (
          <span
            className={`stackdiorama-chat-launcher__badge absolute top-[-0.25rem] right-[-0.25rem] inline-grid [place-items:center] min-w-[1.375rem] h-[1.375rem] [padding:0_0.375rem] rounded-full [background:var(--stackdiorama-gold)] [color:var(--stackdiorama-slate)] [border:2px_solid_var(--stackdiorama-surface)] text-[0.75rem] font-[800] leading-none ${badgeClassName}`.trim()}
            style={customStyle(
              undefined,
              { color: optionalColor(badgeColor), background: safeBackground(badgeBackground) },
              badgeStyle,
            )}
            aria-hidden="true"
          >
            {badgeText}
          </span>
        ) : null}
      </button>
    </div>
  );
}

export default ChatLauncher;
