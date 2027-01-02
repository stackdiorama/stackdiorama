import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface AlpineLinuxIconProps extends IconProps {
  variant?: "mono" | "original";
}

export const AlpineLinuxIconAliases: readonly string[] = ["alpine", "alpine linux"];

/* Alpine Linux official artwork: https://commons.wikimedia.org/wiki/File:Alpine_Linux_Logo.svg
   License/trademark: MIT file; Alpine Linux trademark of its owner. Tight viewBox -0.96 3.32 65.91 57.35; wide aspect kept.
   Original keeps real brand colors; mono is currentColor with surface knockouts. */
const artwork = "<svg x=\"0\" y=\"0\" width=\"24\" height=\"24\" viewBox=\"-0.96 3.32 65.91 57.35\" preserveAspectRatio=\"xMidYMid meet\" fill=\"#0d597f\"><path d=\"M23.25 38.81 v-6.75 l-4.86 4.86 q0.71 0.5 1.48 0.91 c0.46 0.24 0.87 0.43 1.3 0.58 s0.78 0.24 1.13 0.3 0.66 0.09 0.95 0.1 m24.82 -0.56 q0.07 0.06 0.14 0.1 a3 3 0 0 0 0.39 0.2 3 3 0 0 0 0.64 0.19 q0.45 0.09 0.9 0.09 c0.3 0 0.61 -0.03 0.95 -0.09 a7 7 0 0 0 1.14 -0.3 10 10 0 0 0 1.32 -0.58 q0.78 -0.41 1.5 -0.92 l-3.69 -3.6 -12.21 -12.26 -5.36 5.36 -7.23 -7.46 L8.44 36.93 a14 14 0 0 0 1.5 0.92 c0.47 0.25 0.91 0.43 1.32 0.58 a7 7 0 0 0 1.14 0.3 5.5 5.5 0 0 0 0.95 0.09 4.5 4.5 0 0 0 0.9 -0.09 3.3 3.3 0 0 0 0.64 -0.19 2.5 2.5 0 0 0 0.39 -0.2 l0.14 -0.1 8.19 -8.19 2.92 -2.81 8.11 8.11 2.84 2.91 a1 1 0 0 0 0.14 0.1 2.5 2.5 0 0 0 0.39 0.2 q0.31 0.13 0.64 0.19 c0.26 0.05 0.56 0.09 0.9 0.09 0.3 0 0.61 -0.03 0.95 -0.09 a7 7 0 0 0 1.14 -0.3 10 10 0 0 0 1.32 -0.58 q0.78 -0.41 1.5 -0.92 l-6.51 -6.37 1.2 -1.2 5.63 5.63 3.28 3.25 m-0.07 -33.96 16 27.71 L48 59.71 H16 L-0 32 16 4.28 z\"/><path d=\"m38.02 30.65 -4.26 -4.26 0.3 -0.3 4.3 4.24 z\"/></svg>";
const monoArtwork = "<svg x=\"0\" y=\"0\" width=\"24\" height=\"24\" viewBox=\"-0.96 3.32 65.91 57.35\" preserveAspectRatio=\"xMidYMid meet\" fill=\"currentColor\"><path d=\"M23.25 38.81 v-6.75 l-4.86 4.86 q0.71 0.5 1.48 0.91 c0.46 0.24 0.87 0.43 1.3 0.58 s0.78 0.24 1.13 0.3 0.66 0.09 0.95 0.1 m24.82 -0.56 q0.07 0.06 0.14 0.1 a3 3 0 0 0 0.39 0.2 3 3 0 0 0 0.64 0.19 q0.45 0.09 0.9 0.09 c0.3 0 0.61 -0.03 0.95 -0.09 a7 7 0 0 0 1.14 -0.3 10 10 0 0 0 1.32 -0.58 q0.78 -0.41 1.5 -0.92 l-3.69 -3.6 -12.21 -12.26 -5.36 5.36 -7.23 -7.46 L8.44 36.93 a14 14 0 0 0 1.5 0.92 c0.47 0.25 0.91 0.43 1.32 0.58 a7 7 0 0 0 1.14 0.3 5.5 5.5 0 0 0 0.95 0.09 4.5 4.5 0 0 0 0.9 -0.09 3.3 3.3 0 0 0 0.64 -0.19 2.5 2.5 0 0 0 0.39 -0.2 l0.14 -0.1 8.19 -8.19 2.92 -2.81 8.11 8.11 2.84 2.91 a1 1 0 0 0 0.14 0.1 2.5 2.5 0 0 0 0.39 0.2 q0.31 0.13 0.64 0.19 c0.26 0.05 0.56 0.09 0.9 0.09 0.3 0 0.61 -0.03 0.95 -0.09 a7 7 0 0 0 1.14 -0.3 10 10 0 0 0 1.32 -0.58 q0.78 -0.41 1.5 -0.92 l-6.51 -6.37 1.2 -1.2 5.63 5.63 3.28 3.25 m-0.07 -33.96 16 27.71 L48 59.71 H16 L-0 32 16 4.28 z\"/><path d=\"m38.02 30.65 -4.26 -4.26 0.3 -0.3 4.3 4.24 z\"/></svg>";

export function AlpineLinuxIcon({ size = 24, width, height, variant = "mono", style, ...props }: AlpineLinuxIconProps) {
  const html = variant === "original" ? artwork : monoArtwork;
  return (
    <svg
      viewBox="0 0 24 24"
      width={width ?? size}
      height={height ?? size}
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      style={variant === "original" ? { color: "#0d597f", ...style } : style}
      dangerouslySetInnerHTML={{ __html: html }}
      {...safeIconProps(props)}
    />
  );
}
export default AlpineLinuxIcon;
