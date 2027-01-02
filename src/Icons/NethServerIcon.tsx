import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface NethServerIconProps extends IconProps {
  variant?: "mono" | "original";
}

export const NethServerIconAliases: readonly string[] = ["nethserver", "nethesis"];

/* NethServer official artwork: https://www.nethserver.org/favicon/safari-pinned-tab.svg
   License/trademark: NethServer trademark of Nethesis. Tight viewBox -1.34 -1.34 92.03 92.03; wide aspect kept.
   Original keeps real brand colors; mono is currentColor with surface knockouts. */
const artwork = "<svg x=\"0\" y=\"0\" width=\"24\" height=\"24\" viewBox=\"-1.34 -1.34 92.03 92.03\" preserveAspectRatio=\"xMidYMid meet\"><defs><style>.nethservericon-cls-1{fill:#1d1d1b;}.nethservericon-cls-2{fill:#fff;}</style></defs><g data-name=\"Livello 2\"><g data-name=\"Livello 1\"><path class=\"nethservericon-cls-1\" d=\"M0 44.67 A44.68 44.68 0 1 1 44.68 89.35 44.67 44.67 0 0 1 0 44.67 Z\"/><path class=\"nethservericon-cls-2\" d=\"M54.81 26.67 a15.12 15.12 0 0 1 8.93 2.81 9.67 9.67 0 0 1 3.9 7.57 h-6 a5.41 5.41 0 0 0 -3 -4.42 9.6 9.6 0 0 0 -3.76 -0.85 Z\"/><path class=\"nethservericon-cls-2\" d=\"M33.94 32.4 a7.17 7.17 0 0 0 -6.06 2.67 8.1 8.1 0 0 0 -1.65 5.19 V59.44 H20.11 V40.07 a12.84 12.84 0 0 1 4 -9.85 13.7 13.7 0 0 1 9.85 -3.63 13.78 13.78 0 0 1 9.94 3.68 13.07 13.07 0 0 1 3.88 9.8 v6.67 H41.65 V40.26 A8.16 8.16 0 0 0 40 35.07 7.19 7.19 0 0 0 33.94 32.4 Z\"/><path class=\"nethservericon-cls-2\" d=\"M65.26 58.75 c-2.36 2 -5.77 3 -10.12 3 s-7.33 -1 -9.85 -3 a9.69 9.69 0 0 1 -3.75 -7.66 h6 a7.13 7.13 0 0 0 1.37 3.39 c1.3 1.55 2.84 2.34 5.92 2.34 a13.82 13.82 0 0 0 4.45 -0.6 4.53 4.53 0 0 0 3.45 -4.52 A3.46 3.46 0 0 0 61 48.62 a16.88 16.88 0 0 0 -5 -1.7 l-1.17 -0.26 h0 V40.78 L60 42 a15.29 15.29 0 0 1 5.85 2.43 8 8 0 0 1 2.93 6.74 A9.57 9.57 0 0 1 65.26 58.75 Z\"/></g></g></svg>";
const monoArtwork = "<svg x=\"0\" y=\"0\" width=\"24\" height=\"24\" viewBox=\"-1.34 -1.34 92.03 92.03\" preserveAspectRatio=\"xMidYMid meet\" fill=\"currentColor\"><defs><style>.nethservericon-cls-1{fill:currentColor;}.nethservericon-cls-2{fill:var(--stackdiorama-surface, #ffffff);}</style></defs><g data-name=\"Livello 2\"><g data-name=\"Livello 1\"><path class=\"nethservericon-cls-1\" d=\"M0 44.67 A44.68 44.68 0 1 1 44.68 89.35 44.67 44.67 0 0 1 0 44.67 Z\"/><path class=\"nethservericon-cls-2\" d=\"M54.81 26.67 a15.12 15.12 0 0 1 8.93 2.81 9.67 9.67 0 0 1 3.9 7.57 h-6 a5.41 5.41 0 0 0 -3 -4.42 9.6 9.6 0 0 0 -3.76 -0.85 Z\"/><path class=\"nethservericon-cls-2\" d=\"M33.94 32.4 a7.17 7.17 0 0 0 -6.06 2.67 8.1 8.1 0 0 0 -1.65 5.19 V59.44 H20.11 V40.07 a12.84 12.84 0 0 1 4 -9.85 13.7 13.7 0 0 1 9.85 -3.63 13.78 13.78 0 0 1 9.94 3.68 13.07 13.07 0 0 1 3.88 9.8 v6.67 H41.65 V40.26 A8.16 8.16 0 0 0 40 35.07 7.19 7.19 0 0 0 33.94 32.4 Z\"/><path class=\"nethservericon-cls-2\" d=\"M65.26 58.75 c-2.36 2 -5.77 3 -10.12 3 s-7.33 -1 -9.85 -3 a9.69 9.69 0 0 1 -3.75 -7.66 h6 a7.13 7.13 0 0 0 1.37 3.39 c1.3 1.55 2.84 2.34 5.92 2.34 a13.82 13.82 0 0 0 4.45 -0.6 4.53 4.53 0 0 0 3.45 -4.52 A3.46 3.46 0 0 0 61 48.62 a16.88 16.88 0 0 0 -5 -1.7 l-1.17 -0.26 h0 V40.78 L60 42 a15.29 15.29 0 0 1 5.85 2.43 8 8 0 0 1 2.93 6.74 A9.57 9.57 0 0 1 65.26 58.75 Z\"/></g></g></svg>";

export function NethServerIcon({ size = 24, width, height, variant = "mono", style, ...props }: NethServerIconProps) {
  const html = variant === "original" ? artwork : monoArtwork;
  return (
    <svg
      viewBox="0 0 24 24"
      width={width ?? size}
      height={height ?? size}
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      style={variant === "original" ? { color: "#1d1d1b", ...style } : style}
      dangerouslySetInnerHTML={{ __html: html }}
      {...safeIconProps(props)}
    />
  );
}
export default NethServerIcon;
