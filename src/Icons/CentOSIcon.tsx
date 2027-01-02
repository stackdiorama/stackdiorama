import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface CentOSIconProps extends IconProps {
  variant?: "mono" | "original";
}

export const CentOSIconAliases: readonly string[] = ["centos", "centos linux", "centos stream"];

/* CentOS official artwork: https://commons.wikimedia.org/wiki/File:CentOS_Linux_color_logo_(2020).svg
   License/trademark: CC BY-SA 4.0 file; CentOS trademark of its owner. Tight viewBox -0.64 -0.64 43.6 43.6; wide aspect kept.
   Original keeps real brand colors; mono is currentColor with surface knockouts. */
const artwork = "<svg x=\"0\" y=\"0\" width=\"24\" height=\"24\" viewBox=\"-0.64 -0.64 43.6 43.6\" preserveAspectRatio=\"xMidYMid meet\"><defs /><g transform=\"matrix(1.0529,0,0,1.0529,-387.492,265.985)\"><ellipse style=\"fill:#a14f8c;fill-opacity:1;stroke:none;stroke-width:1.32292;stroke-linecap:round;stroke-miterlimit:4;stroke-dasharray:none;stroke-opacity:1;paint-order:fill markers stroke;stop-color:#000000\" cx=\"435.08\" cy=\"-124.14\" rx=\"20.1\" ry=\"20.1\" transform=\"rotate(-15)\" /><g transform=\"matrix(1.15,0,0,1.15,-53.7723,39.3246)\"><path style=\"fill:#ffffff;fill-opacity:1;stroke-width:7.93746;stroke-linecap:round;paint-order:fill markers stroke;stop-color:#000000\" d=\"m 384.26 -249.62 -3.87 3.87 -5.48 -0 -0 5.48 -3.87 3.87 3.87 3.87 0 5.48 5.48 -0 3.87 3.87 3.87 -3.87 5.48 -0 -0 -5.48 3.87 -3.87 -3.88 -3.87 -5.48 -5.48 z m 1.18 3.87 v 4.18 l -1.18 1.18 -1.18 -1.18 v -4.18 z m -6.96 1.91 2.96 2.96 0 1.66 -1.66 0 -2.96 -2.96 z m -3.57 6.27 h 4.18 l 1.18 1.18 -1.18 1.18 h -4.18 z m 14.43 0 h 4.18 v 2.35 h -4.18 l -1.18 -1.18 z m -9.5 3.94 1.66 0 v 1.66 l -2.96 2.96 -1.66 -1.66 z m 7.18 -0 1.66 0 2.96 2.96 -1.66 1.66 -2.96 -2.96 z m -2.76 1.14 1.18 1.18 v 4.18 h -2.35 v -4.18 z\" /><path style=\"fill:#efa724;fill-opacity:1;stroke-width:8.59212;stroke-linecap:round;paint-order:fill markers stroke;stop-color:#000000\" d=\"m 385.43 -239.09 -1.18 1.04 -1.18 -1.04 v 1.53 h -1.53 l 1.04 1.18 -1.04 1.18 h 1.53 v 1.53 l 1.18 -1.04 1.18 1.04 v -1.53 h 1.53 l -1.04 -1.18 1.04 -1.18 h -1.53 z\" /><path style=\"fill:#efa724;fill-opacity:1;stroke-width:6.14231;stroke-linecap:round;paint-order:fill markers stroke;stop-color:#000000\" d=\"m 388.13 -245.74 1.9 1.9 -2.96 2.96 0 1.66 1.66 0 2.96 -2.96 1.91 1.91 -0 -5.48 z\" /></g></g></svg>";
const monoArtwork = "<svg x=\"0\" y=\"0\" width=\"24\" height=\"24\" viewBox=\"-0.64 -0.64 43.6 43.6\" preserveAspectRatio=\"xMidYMid meet\" fill=\"currentColor\"><defs /><g transform=\"matrix(1.0529,0,0,1.0529,-387.492,265.985)\"><ellipse style=\"fill:currentColor;fill-opacity:0.68;stroke:none;stroke-width:1.32292;stroke-linecap:round;stroke-miterlimit:4;stroke-dasharray:none;paint-order:fill markers stroke;stop-color:currentColor;stop-opacity:1.00\" cx=\"435.08\" cy=\"-124.14\" rx=\"20.1\" ry=\"20.1\" transform=\"rotate(-15)\" /><g transform=\"matrix(1.15,0,0,1.15,-53.7723,39.3246)\"><path style=\"fill:var(--stackdiorama-surface, #ffffff);stroke-width:7.93746;stroke-linecap:round;paint-order:fill markers stroke;stop-color:currentColor;stop-opacity:1.00\" d=\"m 384.26 -249.62 -3.87 3.87 -5.48 -0 -0 5.48 -3.87 3.87 3.87 3.87 0 5.48 5.48 -0 3.87 3.87 3.87 -3.87 5.48 -0 -0 -5.48 3.87 -3.87 -3.88 -3.87 -5.48 -5.48 z m 1.18 3.87 v 4.18 l -1.18 1.18 -1.18 -1.18 v -4.18 z m -6.96 1.91 2.96 2.96 0 1.66 -1.66 0 -2.96 -2.96 z m -3.57 6.27 h 4.18 l 1.18 1.18 -1.18 1.18 h -4.18 z m 14.43 0 h 4.18 v 2.35 h -4.18 l -1.18 -1.18 z m -9.5 3.94 1.66 0 v 1.66 l -2.96 2.96 -1.66 -1.66 z m 7.18 -0 1.66 0 2.96 2.96 -1.66 1.66 -2.96 -2.96 z m -2.76 1.14 1.18 1.18 v 4.18 h -2.35 v -4.18 z\" /><path style=\"fill:currentColor;fill-opacity:0.45;stroke-width:8.59212;stroke-linecap:round;paint-order:fill markers stroke;stop-color:currentColor;stop-opacity:1.00\" d=\"m 385.43 -239.09 -1.18 1.04 -1.18 -1.04 v 1.53 h -1.53 l 1.04 1.18 -1.04 1.18 h 1.53 v 1.53 l 1.18 -1.04 1.18 1.04 v -1.53 h 1.53 l -1.04 -1.18 1.04 -1.18 h -1.53 z\" /><path style=\"fill:currentColor;fill-opacity:0.45;stroke-width:6.14231;stroke-linecap:round;paint-order:fill markers stroke;stop-color:currentColor;stop-opacity:1.00\" d=\"m 388.13 -245.74 1.9 1.9 -2.96 2.96 0 1.66 1.66 0 2.96 -2.96 1.91 1.91 -0 -5.48 z\" /></g></g></svg>";

export function CentOSIcon({ size = 24, width, height, variant = "mono", style, ...props }: CentOSIconProps) {
  const html = variant === "original" ? artwork : monoArtwork;
  return (
    <svg
      viewBox="0 0 24 24"
      width={width ?? size}
      height={height ?? size}
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      style={variant === "original" ? { color: "#a14f8c", ...style } : style}
      dangerouslySetInnerHTML={{ __html: html }}
      {...safeIconProps(props)}
    />
  );
}
export default CentOSIcon;
