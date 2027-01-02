import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface OracleLinuxIconProps extends IconProps {
  variant?: "mono" | "original";
}

export const OracleLinuxIconAliases: readonly string[] = ["oracle linux", "ol"];

/* Oracle Linux official artwork: https://commons.wikimedia.org/wiki/File:Oracle_linux_logo.svg
   License/trademark: Public domain file; Oracle Linux trademark of its owner. Tight viewBox -3.46 -3.46 237.93 84.93; wide aspect kept.
   Original keeps real brand colors; mono is currentColor with surface knockouts. */
const artwork = "<svg x=\"0\" y=\"0\" width=\"24\" height=\"24\" viewBox=\"-3.46 -3.46 237.93 84.93\" preserveAspectRatio=\"xMidYMid meet\"><defs ><rect x=\"-138.25\" y=\"81.57\" width=\"382.37\" height=\"240.21\" /><rect x=\"-17.61\" y=\"104.36\" width=\"171.05\" height=\"197.31\" /></defs><g transform=\"translate(0.3477,0.1183)\"><path d=\"m 99.59 19.52 h 15.24 L 106.78 6.52 91.98 30 h -6.73 l 18 -28.17 a 4.29 4.29 0 0 1 7 -0.05 L 128.3 30 h -6.73 l -3.17 -5.25 h -15.42 l -3.36 -5.23 m 69.93 5.23 V 0.28 h -5.72 v 26.88 a 2.76 2.76 0 0 0 0.85 2 2.89 2.89 0 0 0 2.08 0.87 h 26 l 3.39 -5.25 h -26.63 m -94.54 -4.4 a 10.05 10.05 0 0 0 0 -20.1 h -25 V 30 h 5.71 V 5.54 h 18.94 a 4.81 4.81 0 0 1 0 9.62 H 58.52 L 75.58 30 h 8.29 L 72.41 20.38 h 2.57 M 14.86 30 h 17.27 a 14.86 14.86 0 0 0 0 -29.71 H 14.86 a 14.86 14.86 0 1 0 0 29.71 m 16.88 -5.23 h -16.5 a 9.62 9.62 0 0 1 0 -19.23 h 16.5 a 9.62 9.62 0 1 1 0 19.23 M 140.23 30 h 17.63 l 3.34 -5.23 h -20.58 a 9.62 9.62 0 1 1 0 -19.23 h 16.75 l 3.38 -5.25 h -20.52 a 14.86 14.86 0 1 0 0 29.71 m 69.87 -5.23 a 9.62 9.62 0 0 1 -9.26 -7 h 24.42 l 3.36 -5.24 h -27.78 a 9.61 9.61 0 0 1 9.26 -7 h 16.76 l 3.35 -5.25 h -20.5 a 14.86 14.86 0 0 0 0 29.71 h 17.63 l 3.35 -5.23 h -20.6\" style=\"fill:#c74634\" /><path style=\"fill:#c74634;fill-opacity:1;stroke-width:5.2519;stroke-linecap:square;paint-order:stroke fill markers\" d=\"m 25.39 47.93 h 4.98 v 3.83 h -4.98 z m 61.5 18.56 -7.24 -10.24 h 4.96 l 4.64 7.08 h 0.24 l 4.76 -7.08 h 4.72 l -7.28 10.16 7.64 10.88 h -4.96 l -5.08 -7.72 h -0.24 l -5.12 7.72 h -4.72 z m -21.6 11.28 q -6.68 0 -6.68 -7.24 V 56.25 h 4.12 v 13.76 q 0 2.36 1.04 3.32 1.08 0.92 3.12 0.92 1.4 0 2.6 -0.68 1.2 -0.72 1.88 -2 0.72 -1.28 0.72 -2.96 V 56.25 h 4.12 v 21.04 h -3.32 l -0.4 -2.8 h -0.28 q -1.16 1.6 -2.92 2.44 -1.76 0.84 -4 0.84 z M 35.81 56.25 h 3.32 l 0.4 2.8 h 0.28 q 1.12 -1.6 2.88 -2.44 1.8 -0.84 4.04 -0.84 6.68 0 6.68 7.24 v 14.28 h -4.12 v -13.76 q 0 -2.36 -1.08 -3.28 -1.04 -0.96 -3.08 -0.96 -1.4 0 -2.6 0.72 -1.2 0.68 -1.92 1.96 -0.68 1.28 -0.68 2.96 v 12.36 H 35.81 Z M 3.61 47.93 h 4.44 v 25.52 h 14.28 v 3.84 h -18.72 z M 26.26 59.46 V 77.29 H 30.37 V 56.28 h -6.39 v 1.83 z\" /></g></svg>";
const monoArtwork = "<svg x=\"0\" y=\"0\" width=\"24\" height=\"24\" viewBox=\"-3.46 -3.46 237.93 84.93\" preserveAspectRatio=\"xMidYMid meet\" fill=\"currentColor\"><defs ><rect x=\"-138.25\" y=\"81.57\" width=\"382.37\" height=\"240.21\" /><rect x=\"-17.61\" y=\"104.36\" width=\"171.05\" height=\"197.31\" /></defs><g transform=\"translate(0.3477,0.1183)\"><path d=\"m 99.59 19.52 h 15.24 L 106.78 6.52 91.98 30 h -6.73 l 18 -28.17 a 4.29 4.29 0 0 1 7 -0.05 L 128.3 30 h -6.73 l -3.17 -5.25 h -15.42 l -3.36 -5.23 m 69.93 5.23 V 0.28 h -5.72 v 26.88 a 2.76 2.76 0 0 0 0.85 2 2.89 2.89 0 0 0 2.08 0.87 h 26 l 3.39 -5.25 h -26.63 m -94.54 -4.4 a 10.05 10.05 0 0 0 0 -20.1 h -25 V 30 h 5.71 V 5.54 h 18.94 a 4.81 4.81 0 0 1 0 9.62 H 58.52 L 75.58 30 h 8.29 L 72.41 20.38 h 2.57 M 14.86 30 h 17.27 a 14.86 14.86 0 0 0 0 -29.71 H 14.86 a 14.86 14.86 0 1 0 0 29.71 m 16.88 -5.23 h -16.5 a 9.62 9.62 0 0 1 0 -19.23 h 16.5 a 9.62 9.62 0 1 1 0 19.23 M 140.23 30 h 17.63 l 3.34 -5.23 h -20.58 a 9.62 9.62 0 1 1 0 -19.23 h 16.75 l 3.38 -5.25 h -20.52 a 14.86 14.86 0 1 0 0 29.71 m 69.87 -5.23 a 9.62 9.62 0 0 1 -9.26 -7 h 24.42 l 3.36 -5.24 h -27.78 a 9.61 9.61 0 0 1 9.26 -7 h 16.76 l 3.35 -5.25 h -20.5 a 14.86 14.86 0 0 0 0 29.71 h 17.63 l 3.35 -5.23 h -20.6\" style=\"fill:currentColor\" /><path style=\"fill:currentColor;stroke-width:5.2519;stroke-linecap:square;paint-order:stroke fill markers\" d=\"m 25.39 47.93 h 4.98 v 3.83 h -4.98 z m 61.5 18.56 -7.24 -10.24 h 4.96 l 4.64 7.08 h 0.24 l 4.76 -7.08 h 4.72 l -7.28 10.16 7.64 10.88 h -4.96 l -5.08 -7.72 h -0.24 l -5.12 7.72 h -4.72 z m -21.6 11.28 q -6.68 0 -6.68 -7.24 V 56.25 h 4.12 v 13.76 q 0 2.36 1.04 3.32 1.08 0.92 3.12 0.92 1.4 0 2.6 -0.68 1.2 -0.72 1.88 -2 0.72 -1.28 0.72 -2.96 V 56.25 h 4.12 v 21.04 h -3.32 l -0.4 -2.8 h -0.28 q -1.16 1.6 -2.92 2.44 -1.76 0.84 -4 0.84 z M 35.81 56.25 h 3.32 l 0.4 2.8 h 0.28 q 1.12 -1.6 2.88 -2.44 1.8 -0.84 4.04 -0.84 6.68 0 6.68 7.24 v 14.28 h -4.12 v -13.76 q 0 -2.36 -1.08 -3.28 -1.04 -0.96 -3.08 -0.96 -1.4 0 -2.6 0.72 -1.2 0.68 -1.92 1.96 -0.68 1.28 -0.68 2.96 v 12.36 H 35.81 Z M 3.61 47.93 h 4.44 v 25.52 h 14.28 v 3.84 h -18.72 z M 26.26 59.46 V 77.29 H 30.37 V 56.28 h -6.39 v 1.83 z\" /></g></svg>";

export function OracleLinuxIcon({ size = 24, width, height, variant = "mono", style, ...props }: OracleLinuxIconProps) {
  const html = variant === "original" ? artwork : monoArtwork;
  return (
    <svg
      viewBox="0 0 24 24"
      width={width ?? size}
      height={height ?? size}
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      style={variant === "original" ? { color: "#c74634", ...style } : style}
      dangerouslySetInnerHTML={{ __html: html }}
      {...safeIconProps(props)}
    />
  );
}
export default OracleLinuxIcon;
