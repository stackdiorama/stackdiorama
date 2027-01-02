export const stackdioColors = {
  coral: "#FF5A5F",
  orange: "#FF8A47",
  gold: "#FFC145",
  teal: "#147A6B",
  slate: "#282D35",
} as const;

export type StackdioColor = keyof typeof stackdioColors;

/**
 * Design tokens. Every value here has a CSS variable equivalent in
 * styles.css, so theming works from CSS alone without importing JS:
 *
 * - fontStack       -> --stackdiorama-font
 * - fontMono        -> --stackdiorama-font-mono
 * - fontSizes       -> --stackdiorama-font-size-sm/md/lg/xl
 * - spacing         -> --stackdiorama-space-1 .. --stackdiorama-space-6
 * - radius          -> --stackdiorama-radius-sm (6), --stackdiorama-radius (9),
 *   --stackdiorama-radius-lg (12), --stackdiorama-radius-xl (14),
 *   --stackdiorama-radius-hero (16), --stackdiorama-radius-pill
 * - iconSizes       -> --stackdiorama-icon-sm (16), --stackdiorama-icon-md (20), --stackdiorama-icon-lg (24)
 * - colors          -> --stackdiorama-coral, --stackdiorama-orange, --stackdiorama-gold, --stackdiorama-teal, --stackdiorama-slate
 * - surface/text/muted/border/danger -> --stackdiorama-surface, --stackdiorama-text, --stackdiorama-muted,
 *   --stackdiorama-border, --stackdiorama-danger
 * - shadow          -> --stackdiorama-shadow
 */
export const stackdioTokens = {
  colors: stackdioColors,
  fontStack:
    '"Stackdio Sans", "Plus Jakarta Sans", "Noto Sans JP", "Hiragino Kaku Gothic ProN", "Yu Gothic", "Segoe UI", system-ui, -apple-system, sans-serif',
  fontDisplay:
    '"Stackdio Sans", "Plus Jakarta Sans", "Noto Sans JP", system-ui, sans-serif',
  fontSerif:
    'Georgia, "Times New Roman", "Hiragino Mincho ProN", "Yu Mincho", serif',
  fontMono:
    '"Stackdio Mono", "JetBrains Mono", ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace',
  fontSizes: { sm: 13, md: 15, lg: 17, xl: 28 },
  spacing: { 1: "0.25rem", 2: "0.5rem", 3: "0.75rem", 4: "1rem", 5: "1.5rem", 6: "2rem" },
  radius: { sm: 6, md: 9, lg: 12, xl: 14, hero: 16, pill: 999 },
  iconSizes: { sm: 16, md: 20, lg: 24 },
  bg: "#F5F6F8",
  surface: "#FFFFFF",
  surface2: "#EEF0F3",
  text: "#20242C",
  muted: "#68707D",
  faint: "#98A0AC",
  border: "#E3E6EB",
  border2: "#D3D8E0",
  ok: "#147A6B",
  danger: "#D92D20",
  warn: "#B54708",
  gradient: "linear-gradient(120deg, #FF5A5F, #FF8A47 55%, #FFC145)",
  shadow: "0 1px 2px rgba(40,45,53,.05), 0 8px 24px -12px rgba(40,45,53,.14)",
  shadowLg: "0 24px 48px -16px rgba(40,45,53,.28)",
  ease: "cubic-bezier(.25, 1, .3, 1)",
} as const;

export type StackdioTokens = typeof stackdioTokens;
