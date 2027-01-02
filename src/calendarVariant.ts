import { optionalColor, safeBackground, safeStyleValue } from "./customize";
import type { CSSProperties } from "react";

/** Day and month-nav button styles from the Stackdio UX Space. */
export type CalendarVariant =
  | "default"
  | "rounded"
  | "square"
  | "pill"
  | "bordered"
  | "ghost"
  | "gradient"
  | "today-outline";

export interface CalendarDayState {
  selected: boolean;
  inRange: boolean;
  today: boolean;
  outside: boolean;
  disabled: boolean;
}

const DAY_RADIUS: Record<CalendarVariant, string> = {
  default: "0.5rem",
  rounded: "0.875rem",
  square: "0.125rem",
  pill: "62.4375rem",
  bordered: "0.5rem",
  ghost: "0.5rem",
  gradient: "0.5rem",
  "today-outline": "0.5rem",
};

const NAV_RADIUS: Record<CalendarVariant, string> = {
  default: "0.5625rem",
  rounded: "0.875rem",
  square: "0.125rem",
  pill: "50%",
  bordered: "0.5625rem",
  ghost: "0.5625rem",
  gradient: "0.5625rem",
  "today-outline": "0.5625rem",
};

export function calendarDayStyle(
  variant: CalendarVariant,
  state: CalendarDayState,
  accent: string,
  dayRadius?: number | string,
): CSSProperties {
  const style: CSSProperties = {
    position: "relative",
    display: "grid",
    placeItems: "center",
    minHeight: "2.375rem",
    padding: 0,
    margin: 0,
    border: "0.0625rem solid transparent",
    borderRadius: typeof dayRadius === "number" ? `${dayRadius / 16}rem` : dayRadius ?? DAY_RADIUS[variant],
    background: "transparent",
    color: "var(--stackdiorama-text, light-dark(#20242c, #f2f4f7))",
    font: "inherit",
    fontSize: "0.84375rem",
    fontWeight: 600,
    cursor: safeStyleValue(state.disabled ? "not-allowed" : "pointer"),
  };
  if (state.outside) {
    style.color = "var(--stackdiorama-faint, light-dark(#98a0ac, #7c8594))";
    style.opacity = 0.55;
  }
  if (state.inRange && !state.selected) {
    style.background =
      safeBackground(variant === "bordered"
        ? "color-mix(in srgb, var(--stackdiorama-orange, #ff8a47) 14%, var(--stackdiorama-surface, light-dark(#ffffff, #1d2129)))"
        : "color-mix(in srgb, var(--stackdiorama-orange, #ff8a47) 18%, var(--stackdiorama-surface, light-dark(#ffffff, #1d2129)))");
    if (dayRadius === undefined && variant === "default") style.borderRadius = 0;
  }
  if (variant === "bordered") {
    style.border = "0.0625rem solid var(--stackdiorama-border-2, light-dark(#d3d8e0, #3c434f))";
    if (!state.selected && !state.inRange) {
      style.background = "var(--stackdiorama-surface, light-dark(#ffffff, #1d2129))";
    }
  }
  if (state.today) {
    if (variant === "ghost") {
      style.textDecoration = "underline";
      style.textDecorationColor = "var(--stackdiorama-orange, #ff8a47)";
      style.textUnderlineOffset = "0.25rem";
    } else if (variant === "today-outline") {
      style.boxShadow = safeStyleValue(state.selected
        ? "inset 0 0 0 0.125rem var(--stackdiorama-orange, #ff8a47), inset 0 0 0 0.25rem var(--stackdiorama-surface, light-dark(#ffffff, #1d2129))"
        : "inset 0 0 0 0.125rem var(--stackdiorama-orange, #ff8a47)");
      style.fontWeight = 800;
      if (!state.selected) style.color = "var(--stackdiorama-text, light-dark(#20242c, #f2f4f7))";
    } else {
      style.boxShadow = "inset 0 0 0 0.09375rem var(--stackdiorama-orange, #ff8a47)";
    }
  }
  if (state.selected) {
    style.fontWeight = 800;
    style.opacity = 1;
    if (variant === "square" || variant === "today-outline") {
      style.background = "var(--stackdiorama-slate, #282d35)";
      style.color = "#fff";
    } else if (variant === "bordered") {
      style.background =
        "color-mix(in srgb, var(--stackdiorama-coral, #ff5a5f) 12%, var(--stackdiorama-surface, light-dark(#ffffff, #1d2129)))";
      style.borderColor = optionalColor(accent);
      style.color = "var(--stackdiorama-coral-text, light-dark(#c22e35, #ff8a8e))";
    } else if (variant === "ghost") {
      style.background =
        "color-mix(in srgb, var(--stackdiorama-coral, #ff5a5f) 14%, var(--stackdiorama-surface, light-dark(#ffffff, #1d2129)))";
      style.color = "var(--stackdiorama-coral-text, light-dark(#c22e35, #ff8a8e))";
    } else if (variant === "gradient") {
      style.background =
        "linear-gradient(120deg, var(--stackdiorama-coral, #ff5a5f), var(--stackdiorama-orange, #ff8a47) 55%, var(--stackdiorama-gold, #ffc145))";
      style.color = "#fff";
      style.boxShadow = "0 0.5rem 1.125rem -0.5rem rgba(255, 90, 95, 0.7)";
    } else {
      style.background = safeBackground(accent);
      style.color = "#fff";
    }
    if (state.today && variant === "today-outline") {
      style.boxShadow =
        "inset 0 0 0 0.125rem var(--stackdiorama-orange, #ff8a47), inset 0 0 0 0.25rem var(--stackdiorama-surface, light-dark(#ffffff, #1d2129))";
    }
  }
  if (style.background === "transparent") delete style.background;
  if (state.disabled) {
    style.opacity = 0.45;
    style.cursor = "not-allowed";
  }
  return style;
}

export function calendarNavStyle(variant: CalendarVariant): CSSProperties {
  const style: CSSProperties = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    flex: "none",
    width: "2.75rem",
    height: "2.75rem",
    padding: 0,
    borderRadius: NAV_RADIUS[variant],
    border: "0.0625rem solid var(--stackdiorama-border-2, light-dark(#d3d8e0, #3c434f))",
    background: "var(--stackdiorama-surface, light-dark(#ffffff, #1d2129))",
    color: "var(--stackdiorama-text, light-dark(#20242c, #f2f4f7))",
    cursor: "pointer",
    font: "inherit",
    transition: "0.16s",
  };
  if (variant === "bordered" || variant === "today-outline") {
    style.border = "0.09375rem solid var(--stackdiorama-border-2, light-dark(#d3d8e0, #3c434f))";
  }
  if (variant === "ghost") {
    style.borderColor = "transparent";
    style.background = "transparent";
    style.color = "var(--stackdiorama-muted, light-dark(#68707d, #a6aebb))";
  }
  if (variant === "gradient") {
    style.background =
      "linear-gradient(120deg, var(--stackdiorama-coral, #ff5a5f), var(--stackdiorama-orange, #ff8a47) 55%, var(--stackdiorama-gold, #ffc145))";
    style.borderColor = "transparent";
    style.color = "#fff";
  }
  return style;
}
