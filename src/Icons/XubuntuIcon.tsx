import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface XubuntuIconProps extends IconProps {
  variant?: "mono" | "original";
}

export const XubuntuIconAliases: readonly string[] = ["xubuntu", "ubuntu xfce"];

/* Xubuntu official artwork: https://commons.wikimedia.org/wiki/File:Xubuntu_logo.svg
   License/trademark: CC BY-SA 2.0 file; Xubuntu trademark of its owner. Tight viewBox -9 -9 618 618; wide aspect kept.
   Original keeps real brand colors; mono is currentColor with surface knockouts. */
const artwork = "<svg x=\"0\" y=\"0\" width=\"24\" height=\"24\" viewBox=\"-9 -9 618 618\" preserveAspectRatio=\"xMidYMid meet\"><defs /><g ><circle r=\"300\" cy=\"300\" cx=\"300\" style=\"fill:#0044aa;fill-opacity:1;stroke:none;stroke-width:9.375\" /><g ><path d=\"m 212.82 166.15 c -4.34 21.52 1.89 46.15 10.61 75.94 0.53 1.8 -0.49 4.1 -1.41 4.36 -3.95 1.15 -10.74 -0.07 -12.05 -2.77 -6.79 -13.94 -10.01 -28.19 -17.94 -41.91 -5.48 -9.49 -11.16 -18.55 -17.92 -24.67 -8.21 -7.44 -14.64 -8.9 -23.42 -5.23 -11.08 4.63 -17.77 15.73 -20.07 25.68 -2.33 10.1 -1.36 21.76 0.47 31.88 2.15 11.91 4.87 21.3 8.38 32.45 -2.68 7.91 -18.79 51.35 -22.68 81.46 -5 38.65 -19.06 155.61 109.81 142.61 47.53 -4.8 86.27 -21.45 122.92 -38.55 16.8 -7.83 37.87 -17.94 58.12 -29.06 20.27 -11.13 39.07 -23 53.44 -35.62 14.39 -12.65 24.88 -26.51 22.97 -40.31 -3.08 -22.25 -17.83 -38.79 -37.5 -51.56 -19.74 -12.82 -53.45 -24.74 -77.81 -31.85 -31.97 -9.34 -56.71 -12.97 -86.72 -14.6 -1.68 -30.4 2.37 -70.4 -16.88 -93.7 -4.46 -5.4 -10.96 -8.83 -18.75 -9.38 -12.53 0.5 -29.55 4.87 -33.57 24.84 z\" style=\"fill:#ffffff;fill-opacity:1;stroke:none;stroke-width:9.375\" /><g style=\"fill:#ffffff;stroke:#ffffff;stroke-opacity:1\" transform=\"matrix(1.6174,0,0,1.6174,-1485.51,-62.8075)\" ><path d=\"m 1212.54 120.93 c -5.9 -4.88 -52.13 68.07 -41.9 75.63 6.15 4.6 44.54 -73.03 41.9 -75.63 z\" style=\"fill:#ffffff;stroke:#ffffff;stroke-width:3.96997pt;stroke-opacity:1\" /><path d=\"m 1159.39 110.71 c -2.92 -3.39 -18.4 75.22 -11.24 78.7 6.15 4.6 16.85 -74.61 11.24 -78.7 z\" style=\"fill:#ffffff;stroke:#ffffff;stroke-width:3.96997pt;stroke-opacity:1\" /></g></g></g></svg>";
const monoArtwork = "<svg x=\"0\" y=\"0\" width=\"24\" height=\"24\" viewBox=\"-9 -9 618 618\" preserveAspectRatio=\"xMidYMid meet\" fill=\"currentColor\"><defs /><g ><circle r=\"300\" cy=\"300\" cx=\"300\" style=\"fill:currentColor;stroke:none;stroke-width:9.375\" /><g ><path d=\"m 212.82 166.15 c -4.34 21.52 1.89 46.15 10.61 75.94 0.53 1.8 -0.49 4.1 -1.41 4.36 -3.95 1.15 -10.74 -0.07 -12.05 -2.77 -6.79 -13.94 -10.01 -28.19 -17.94 -41.91 -5.48 -9.49 -11.16 -18.55 -17.92 -24.67 -8.21 -7.44 -14.64 -8.9 -23.42 -5.23 -11.08 4.63 -17.77 15.73 -20.07 25.68 -2.33 10.1 -1.36 21.76 0.47 31.88 2.15 11.91 4.87 21.3 8.38 32.45 -2.68 7.91 -18.79 51.35 -22.68 81.46 -5 38.65 -19.06 155.61 109.81 142.61 47.53 -4.8 86.27 -21.45 122.92 -38.55 16.8 -7.83 37.87 -17.94 58.12 -29.06 20.27 -11.13 39.07 -23 53.44 -35.62 14.39 -12.65 24.88 -26.51 22.97 -40.31 -3.08 -22.25 -17.83 -38.79 -37.5 -51.56 -19.74 -12.82 -53.45 -24.74 -77.81 -31.85 -31.97 -9.34 -56.71 -12.97 -86.72 -14.6 -1.68 -30.4 2.37 -70.4 -16.88 -93.7 -4.46 -5.4 -10.96 -8.83 -18.75 -9.38 -12.53 0.5 -29.55 4.87 -33.57 24.84 z\" style=\"fill:var(--stackdiorama-surface, #ffffff);stroke:none;stroke-width:9.375\" /><g style=\"fill:var(--stackdiorama-surface, #ffffff);stroke:var(--stackdiorama-surface, #ffffff);\" transform=\"matrix(1.6174,0,0,1.6174,-1485.51,-62.8075)\" ><path d=\"m 1212.54 120.93 c -5.9 -4.88 -52.13 68.07 -41.9 75.63 6.15 4.6 44.54 -73.03 41.9 -75.63 z\" style=\"fill:var(--stackdiorama-surface, #ffffff);stroke:var(--stackdiorama-surface, #ffffff);stroke-width:3.96997pt;\" /><path d=\"m 1159.39 110.71 c -2.92 -3.39 -18.4 75.22 -11.24 78.7 6.15 4.6 16.85 -74.61 11.24 -78.7 z\" style=\"fill:var(--stackdiorama-surface, #ffffff);stroke:var(--stackdiorama-surface, #ffffff);stroke-width:3.96997pt;\" /></g></g></g></svg>";

export function XubuntuIcon({ size = 24, width, height, variant = "mono", style, ...props }: XubuntuIconProps) {
  const html = variant === "original" ? artwork : monoArtwork;
  return (
    <svg
      viewBox="0 0 24 24"
      width={width ?? size}
      height={height ?? size}
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      style={variant === "original" ? { color: "#0044aa", ...style } : style}
      dangerouslySetInnerHTML={{ __html: html }}
      {...safeIconProps(props)}
    />
  );
}
export default XubuntuIcon;
