import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface UnraidIconProps extends IconProps {
  variant?: "mono" | "original";
}

export const UnraidIconAliases: readonly string[] = ["unraid", "nas"];

/* Unraid official artwork: https://commons.wikimedia.org/wiki/File:Unraid_logo.svg
   License/trademark: Public domain file; Unraid trademark of its owner. Tight viewBox -3.34 -3.34 229.07 146.47; wide aspect kept.
   Original keeps real brand colors; mono is currentColor with surface knockouts. */
const artwork = "<svg x=\"0\" y=\"0\" width=\"24\" height=\"24\" viewBox=\"-3.34 -3.34 229.07 146.47\" preserveAspectRatio=\"xMidYMid meet\"><path fill=\"#ffffff\" d=\"M146.7 130.2 H135 l-3 9 h-6.5 l13.4 -38.5 h8 l13.4 38.5 h-7.1 l-10.6 -31.6 -5.8 16.9 h8.2 l1.7 5.7 zM29.7 100.8 v25.4 c0 8.9 -5.8 13.6 -14.9 13.6 -9 0 -14.8 -4.7 -14.8 -13.6 v-25.4 h6.5 v25.4 c0 5.2 3.2 7.9 8.2 7.9 5.2 0 8.4 -2.7 8.4 -7.9 v-25.4 h6.6 zM50.9 112.7 v26.5 h-6.5 v-38.5 h6.1 l17 26.5 v-26.5 H74 v38.5 h-6.1 l-17 -26.5 zM171.3 100.8 h6.5 v38.5 h-6.5 v-38.5 zM222.4 125.4 c0 9 -5.9 13.8 -15.2 13.8 h-14.5 v-38.5 h14.6 c9.2 0 15.1 4.8 15.1 13.8 v10.9 zm-6.6 -10.8 c0 -5.3 -3.3 -8.1 -8.5 -8.1 h-8.1 v27.1 h8 c5.3 0 8.6 -2.8 8.6 -8.1 v-10.9 zM108.3 124.7 c4.3 -1.6 6.9 -5.3 6.9 -11.5 0 -8.7 -5.1 -12.4 -12.8 -12.4 H88.8 v38.5 h6.5 v-32.8 h6.9 c3.8 0 6.2 1.8 6.2 6.7 s-2.4 6.8 -6.2 6.8 h-3.4 l9.2 19.4 h7.5 l-7.2 -14.7 z\" class=\"st0\"></path><linearGradient id=\"unraidicon-SVGID_1_\" x1=\"68.07\" x2=\"154.07\" y1=\"81.49\" y2=\"-4.51\" gradientUnits=\"userSpaceOnUse\"><stop offset=\"0\" stop-color=\"#e32929\"></stop><stop offset=\"1\" stop-color=\"#ff8d30\"></stop></linearGradient><path fill=\"url(#unraidicon-SVGID_1_)\" d=\"M107.8 19.2 h6.5 v38.5 h-6.5 V19.2 zM50.9 57.7 h-6.5 V19.2 h6.5 v38.5 zm25.2 4.6 h6.5 V77 h-6.5 V62.3 zM60.2 45.8 h6.5 v23.8 h-6.5 V45.8 zm31.7 0 h6.5 v23.8 h-6.5 V45.8 zm79.4 -26.6 h6.5 v38.5 h-6.5 V19.2 zm-25.2 -4.5 h-6.5 V0 h6.5 v14.7 zM162 31.1 h-6.5 V7.4 h6.5 v23.7 zm-31.8 0 h-6.5 V7.4 h6.5 v23.7 z\"></path></svg>";
const monoArtwork = "<svg x=\"0\" y=\"0\" width=\"24\" height=\"24\" viewBox=\"-3.34 -3.34 229.07 146.47\" preserveAspectRatio=\"xMidYMid meet\" fill=\"currentColor\"><path fill=\"var(--stackdiorama-surface, #ffffff)\" d=\"M146.7 130.2 H135 l-3 9 h-6.5 l13.4 -38.5 h8 l13.4 38.5 h-7.1 l-10.6 -31.6 -5.8 16.9 h8.2 l1.7 5.7 zM29.7 100.8 v25.4 c0 8.9 -5.8 13.6 -14.9 13.6 -9 0 -14.8 -4.7 -14.8 -13.6 v-25.4 h6.5 v25.4 c0 5.2 3.2 7.9 8.2 7.9 5.2 0 8.4 -2.7 8.4 -7.9 v-25.4 h6.6 zM50.9 112.7 v26.5 h-6.5 v-38.5 h6.1 l17 26.5 v-26.5 H74 v38.5 h-6.1 l-17 -26.5 zM171.3 100.8 h6.5 v38.5 h-6.5 v-38.5 zM222.4 125.4 c0 9 -5.9 13.8 -15.2 13.8 h-14.5 v-38.5 h14.6 c9.2 0 15.1 4.8 15.1 13.8 v10.9 zm-6.6 -10.8 c0 -5.3 -3.3 -8.1 -8.5 -8.1 h-8.1 v27.1 h8 c5.3 0 8.6 -2.8 8.6 -8.1 v-10.9 zM108.3 124.7 c4.3 -1.6 6.9 -5.3 6.9 -11.5 0 -8.7 -5.1 -12.4 -12.8 -12.4 H88.8 v38.5 h6.5 v-32.8 h6.9 c3.8 0 6.2 1.8 6.2 6.7 s-2.4 6.8 -6.2 6.8 h-3.4 l9.2 19.4 h7.5 l-7.2 -14.7 z\" class=\"st0\"></path><linearGradient id=\"unraidicon-SVGID_1_\" x1=\"68.07\" x2=\"154.07\" y1=\"81.49\" y2=\"-4.51\" gradientUnits=\"userSpaceOnUse\"><stop offset=\"0\" stop-color=\"currentColor\" stop-opacity=\"1.00\"></stop><stop offset=\"1\" stop-color=\"currentColor\" stop-opacity=\"0.45\"></stop></linearGradient><path fill=\"url(#unraidicon-SVGID_1_)\" d=\"M107.8 19.2 h6.5 v38.5 h-6.5 V19.2 zM50.9 57.7 h-6.5 V19.2 h6.5 v38.5 zm25.2 4.6 h6.5 V77 h-6.5 V62.3 zM60.2 45.8 h6.5 v23.8 h-6.5 V45.8 zm31.7 0 h6.5 v23.8 h-6.5 V45.8 zm79.4 -26.6 h6.5 v38.5 h-6.5 V19.2 zm-25.2 -4.5 h-6.5 V0 h6.5 v14.7 zM162 31.1 h-6.5 V7.4 h6.5 v23.7 zm-31.8 0 h-6.5 V7.4 h6.5 v23.7 z\"></path></svg>";

export function UnraidIcon({ size = 24, width, height, variant = "mono", style, ...props }: UnraidIconProps) {
  const html = variant === "original" ? artwork : monoArtwork;
  return (
    <svg
      viewBox="0 0 24 24"
      width={width ?? size}
      height={height ?? size}
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      style={variant === "original" ? { color: "#e32929", ...style } : style}
      dangerouslySetInnerHTML={{ __html: html }}
      {...safeIconProps(props)}
    />
  );
}
export default UnraidIcon;
