import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface NokiaSROSIconProps extends IconProps {
  variant?: "mono" | "original";
}

export const NokiaSROSIconAliases: readonly string[] = ["nokia", "sr os", "sros"];

/* Nokia SR OS official artwork: https://commons.wikimedia.org/wiki/File:Nokia_2023.svg
   License/trademark: Public domain file; Nokia SR OS trademark of its owner. Tight viewBox -5.08 -5.08 348.83 89.85; wide aspect kept.
   Original keeps real brand colors; mono is currentColor with surface knockouts. */
const artwork = "<svg x=\"0\" y=\"0\" width=\"24\" height=\"24\" viewBox=\"-5.08 -5.08 348.83 89.85\" preserveAspectRatio=\"xMidYMid meet\" fill=\"#005aff\"><path d=\"M114.19 1.15 c-21.86 0 -38.83 15.91 -38.83 38.7 0 23.81 16.96 38.7 38.83 38.7 s38.87 -14.89 38.83 -38.7 c-0.03 -21.59 -16.96 -38.7 -38.83 -38.7 zm0 10.65 c15.26 0 27.63 11.48 27.63 28.04 0 16.87 -12.37 28.05 -27.63 28.05 S86.57 56.71 86.57 39.84 c0 -16.56 12.37 -28.04 27.63 -28.04 zm119.91 -9.38 v74.84 h11.22 V2.42 zm-30.98 0 l-41.66 37.42 41.66 37.42 h16.7 l-41.72 -37.42 41.72 -37.42 zM296.84 0 l-6.09 11.25 20.67 38.39 h-41.45 l-14.95 27.62 h12.35 l9.03 -16.57 h40.9 l9.03 16.57 h12.35 zM0 0 v77.26 h11.46 v-51.06 L70.98 79.69 V63.67 z\"/></svg>";
const monoArtwork = "<svg x=\"0\" y=\"0\" width=\"24\" height=\"24\" viewBox=\"-5.08 -5.08 348.83 89.85\" preserveAspectRatio=\"xMidYMid meet\" fill=\"currentColor\"><path d=\"M114.19 1.15 c-21.86 0 -38.83 15.91 -38.83 38.7 0 23.81 16.96 38.7 38.83 38.7 s38.87 -14.89 38.83 -38.7 c-0.03 -21.59 -16.96 -38.7 -38.83 -38.7 zm0 10.65 c15.26 0 27.63 11.48 27.63 28.04 0 16.87 -12.37 28.05 -27.63 28.05 S86.57 56.71 86.57 39.84 c0 -16.56 12.37 -28.04 27.63 -28.04 zm119.91 -9.38 v74.84 h11.22 V2.42 zm-30.98 0 l-41.66 37.42 41.66 37.42 h16.7 l-41.72 -37.42 41.72 -37.42 zM296.84 0 l-6.09 11.25 20.67 38.39 h-41.45 l-14.95 27.62 h12.35 l9.03 -16.57 h40.9 l9.03 16.57 h12.35 zM0 0 v77.26 h11.46 v-51.06 L70.98 79.69 V63.67 z\"/></svg>";

export function NokiaSROSIcon({ size = 24, width, height, variant = "mono", style, ...props }: NokiaSROSIconProps) {
  const html = variant === "original" ? artwork : monoArtwork;
  return (
    <svg
      viewBox="0 0 24 24"
      width={width ?? size}
      height={height ?? size}
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      style={variant === "original" ? { color: "#005aff", ...style } : style}
      dangerouslySetInnerHTML={{ __html: html }}
      {...safeIconProps(props)}
    />
  );
}
export default NokiaSROSIcon;
