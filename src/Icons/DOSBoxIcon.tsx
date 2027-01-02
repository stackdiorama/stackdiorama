import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface DOSBoxIconProps extends IconProps {
  variant?: "mono" | "original";
}

export const DOSBoxIconAliases: readonly string[] = ["dosbox", "dos"];

/* DOSBox official artwork: https://commons.wikimedia.org/wiki/File:Antu_dosbox.svg
   License/trademark: CC BY-SA 3.0 file; DOSBox trademark of its owner. Tight viewBox -0.72 5.12 49.44 37.76; wide aspect kept.
   Original keeps real brand colors; mono is currentColor with surface knockouts. */
const artwork = "<svg x=\"0\" y=\"0\" width=\"24\" height=\"24\" viewBox=\"-0.72 5.12 49.44 37.76\" preserveAspectRatio=\"xMidYMid meet\"><defs><linearGradient gradientTransform=\"matrix(1.09091 0 0 1.06528-383.34-560.93)\" gradientUnits=\"userSpaceOnUse\" y2=\"507.8\" x2=\"0\" y1=\"542.8\" id=\"dosboxicon-0\"><stop stop-color=\"#2c3e50\"/><stop offset=\"1\" stop-color=\"#5b7085\"/></linearGradient></defs><g transform=\"matrix(0.2266 0 0 0.2266-51.801 16.962)\" enable-background=\"new\"><rect y=\"-19.98\" x=\"38.38\" height=\"36.22\" width=\"48\" fill=\"url(#dosboxicon-0)\" rx=\"1.7\" stroke-width=\"1.71\" transform=\"matrix(4.414 0 0 4.414 59.28 39.36)\"/><g transform=\"matrix(1.0401 0 0 1.0401 152.58 36.07)\" fill=\"#fff\" stroke=\"#fff\"><g transform=\"matrix(8.9049 0 0 8.9049 207.83-103.31)\" stroke-linejoin=\"round\" stroke-linecap=\"round\" stroke-width=\"0.17\"><path d=\"m5.08 13.1 c-0.03 -0.03 -0.07 -0.04 -0.12 -0.04 h-4.92 c-0.05 0 -0.09 0.01 -0.12 0.04 -0.03 0.03 -0.05 0.07 -0.05 0.11 v0.31 c0 0.05 0.01 0.08 0.05 0.11 0.03 0.03 0.07 0.04 0.12 0.04 h4.92 c0.05 0 0.09 -0.01 0.12 -0.04 0.03 -0.03 0.05 -0.07 0.05 -0.11 v-0.31 c0 -0.05 -0.01 -0.08 -0.05 -0.11 z\"/><path d=\"m-2.79 8.49 c-0.03 -0.03 -0.07 -0.05 -0.12 -0.05 -0.04 0 -0.08 0.02 -0.12 0.05 l-0.26 0.24 c-0.03 0.03 -0.05 0.07 -0.05 0.11 0 0.04 0.02 0.08 0.05 0.11 l2.02 1.92 -2.02 1.92 c-0.03 0.03 -0.05 0.07 -0.05 0.11 0 0.04 0.02 0.08 0.05 0.11 l0.26 0.24 c0.03 0.03 0.07 0.05 0.12 0.05 0.04 0 0.08 -0.02 0.12 -0.05 l2.39 -2.27 c0.03 -0.03 0.05 -0.07 0.05 -0.11 0 -0.04 -0.02 -0.08 -0.05 -0.11 l-2.39 -2.27 z\"/></g><path d=\"m120.81 20.66 q-10.73 0 -17.66 -7.22 -6.93 -7.32 -6.93 -18.24 0 -10.93 6.93 -18.15 6.93 -7.32 17.66 -7.32 8 0 13.27 3.9 5.27 3.9 7.71 9.85 l-8.2 3.42 q-3.71 -8.98 -13.37 -8.98 -5.95 0 -10.54 4.88 -4.49 4.88 -4.49 12.39 0 7.51 4.49 12.39 4.58 4.88 10.54 4.88 10.05 0 13.85 -8.98 l8 3.42 q-2.44 5.85 -7.9 9.85 -5.37 3.9 -13.37 3.9 z\"/><path d=\"m160.37 17.74 q-1.95 1.95 -4.68 1.95 -2.73 0 -4.68 -1.95 -1.95 -1.95 -1.95 -4.68 0 -2.73 1.95 -4.68 1.95 -1.95 4.68 -1.95 2.73 0 4.68 1.95 1.95 1.95 1.95 4.68 0 2.73 -1.95 4.68 zm0 -35.71 q-1.95 1.95 -4.68 1.95 -2.73 0 -4.68 -1.95 -1.95 -1.95 -1.95 -4.68 0 -2.73 1.95 -4.68 1.95 -1.95 4.68 -1.95 2.73 0 4.68 1.95 1.95 1.95 1.95 4.68 0 2.73 -1.95 4.68 z\"/></g></g></svg>";
const monoArtwork = "<svg x=\"0\" y=\"0\" width=\"24\" height=\"24\" viewBox=\"-0.72 5.12 49.44 37.76\" preserveAspectRatio=\"xMidYMid meet\" fill=\"currentColor\"><defs><linearGradient gradientTransform=\"matrix(1.09091 0 0 1.06528-383.34-560.93)\" gradientUnits=\"userSpaceOnUse\" y2=\"507.8\" x2=\"0\" y1=\"542.8\" id=\"dosboxicon-0\"><stop stop-color=\"currentColor\" stop-opacity=\"1.00\"/><stop offset=\"1\" stop-color=\"currentColor\" stop-opacity=\"0.45\"/></linearGradient></defs><g transform=\"matrix(0.2266 0 0 0.2266-51.801 16.962)\" enable-background=\"new\"><rect y=\"-19.98\" x=\"38.38\" height=\"36.22\" width=\"48\" fill=\"url(#dosboxicon-0)\" rx=\"1.7\" stroke-width=\"1.71\" transform=\"matrix(4.414 0 0 4.414 59.28 39.36)\"/><g transform=\"matrix(1.0401 0 0 1.0401 152.58 36.07)\" fill=\"var(--stackdiorama-surface, #ffffff)\" stroke=\"var(--stackdiorama-surface, #ffffff)\"><g transform=\"matrix(8.9049 0 0 8.9049 207.83-103.31)\" stroke-linejoin=\"round\" stroke-linecap=\"round\" stroke-width=\"0.17\"><path d=\"m5.08 13.1 c-0.03 -0.03 -0.07 -0.04 -0.12 -0.04 h-4.92 c-0.05 0 -0.09 0.01 -0.12 0.04 -0.03 0.03 -0.05 0.07 -0.05 0.11 v0.31 c0 0.05 0.01 0.08 0.05 0.11 0.03 0.03 0.07 0.04 0.12 0.04 h4.92 c0.05 0 0.09 -0.01 0.12 -0.04 0.03 -0.03 0.05 -0.07 0.05 -0.11 v-0.31 c0 -0.05 -0.01 -0.08 -0.05 -0.11 z\"/><path d=\"m-2.79 8.49 c-0.03 -0.03 -0.07 -0.05 -0.12 -0.05 -0.04 0 -0.08 0.02 -0.12 0.05 l-0.26 0.24 c-0.03 0.03 -0.05 0.07 -0.05 0.11 0 0.04 0.02 0.08 0.05 0.11 l2.02 1.92 -2.02 1.92 c-0.03 0.03 -0.05 0.07 -0.05 0.11 0 0.04 0.02 0.08 0.05 0.11 l0.26 0.24 c0.03 0.03 0.07 0.05 0.12 0.05 0.04 0 0.08 -0.02 0.12 -0.05 l2.39 -2.27 c0.03 -0.03 0.05 -0.07 0.05 -0.11 0 -0.04 -0.02 -0.08 -0.05 -0.11 l-2.39 -2.27 z\"/></g><path d=\"m120.81 20.66 q-10.73 0 -17.66 -7.22 -6.93 -7.32 -6.93 -18.24 0 -10.93 6.93 -18.15 6.93 -7.32 17.66 -7.32 8 0 13.27 3.9 5.27 3.9 7.71 9.85 l-8.2 3.42 q-3.71 -8.98 -13.37 -8.98 -5.95 0 -10.54 4.88 -4.49 4.88 -4.49 12.39 0 7.51 4.49 12.39 4.58 4.88 10.54 4.88 10.05 0 13.85 -8.98 l8 3.42 q-2.44 5.85 -7.9 9.85 -5.37 3.9 -13.37 3.9 z\"/><path d=\"m160.37 17.74 q-1.95 1.95 -4.68 1.95 -2.73 0 -4.68 -1.95 -1.95 -1.95 -1.95 -4.68 0 -2.73 1.95 -4.68 1.95 -1.95 4.68 -1.95 2.73 0 4.68 1.95 1.95 1.95 1.95 4.68 0 2.73 -1.95 4.68 zm0 -35.71 q-1.95 1.95 -4.68 1.95 -2.73 0 -4.68 -1.95 -1.95 -1.95 -1.95 -4.68 0 -2.73 1.95 -4.68 1.95 -1.95 4.68 -1.95 2.73 0 4.68 1.95 1.95 1.95 1.95 4.68 0 2.73 -1.95 4.68 z\"/></g></g></svg>";

export function DOSBoxIcon({ size = 24, width, height, variant = "mono", style, ...props }: DOSBoxIconProps) {
  const html = variant === "original" ? artwork : monoArtwork;
  return (
    <svg
      viewBox="0 0 24 24"
      width={width ?? size}
      height={height ?? size}
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      style={variant === "original" ? { color: "#2c3e50", ...style } : style}
      dangerouslySetInnerHTML={{ __html: html }}
      {...safeIconProps(props)}
    />
  );
}
export default DOSBoxIcon;
