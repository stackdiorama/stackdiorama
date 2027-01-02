import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface MXLinuxIconProps extends IconProps {
  variant?: "mono" | "original";
}

export const MXLinuxIconAliases: readonly string[] = ["mx linux", "mx"];

/* MX Linux official artwork: https://commons.wikimedia.org/wiki/File:MX_Linux_logo.svg
   License/trademark: Public domain file; MX Linux trademark of its owner. Tight viewBox -4.47 -4.47 306.89 278.82; wide aspect kept.
   Original keeps real brand colors; mono is currentColor with surface knockouts. */
const artwork = "<svg x=\"0\" y=\"0\" width=\"24\" height=\"24\" viewBox=\"-4.47 -4.47 306.89 278.82\" preserveAspectRatio=\"xMidYMid meet\"><defs /><g transform=\"translate(-1.0235,-781.42)\"><g transform=\"matrix(1.2037,0,0,1.2037,-30.5531,-169.799)\"><rect ry=\"17.04\" y=\"790.25\" x=\"26.23\" height=\"224.22\" width=\"247.53\" style=\"color:#000000;clip-rule:nonzero;display:inline;overflow:visible;visibility:visible;opacity:1;isolation:auto;mix-blend-mode:normal;color-interpolation:sRGB;color-interpolation-filters:linearRGB;solid-color:#000000;solid-opacity:1;fill:#ffffff;fill-opacity:1;fill-rule:nonzero;stroke:#ffffff;stroke-width:0;stroke-linecap:round;stroke-linejoin:round;stroke-miterlimit:4;stroke-dasharray:none;stroke-dashoffset:0;stroke-opacity:1;color-rendering:auto;image-rendering:auto;shape-rendering:auto;text-rendering:auto;enable-background:accumulate\" /><rect ry=\"11.52\" y=\"797.23\" x=\"33.44\" height=\"209.36\" width=\"233.11\" style=\"color:#000000;clip-rule:nonzero;display:inline;overflow:visible;visibility:visible;opacity:1;isolation:auto;mix-blend-mode:normal;color-interpolation:sRGB;color-interpolation-filters:linearRGB;solid-color:#000000;solid-opacity:1;fill:#000000;fill-opacity:1;fill-rule:nonzero;stroke:#ffffff;stroke-width:0;stroke-linecap:round;stroke-linejoin:round;stroke-miterlimit:4;stroke-dasharray:none;stroke-dashoffset:0;stroke-opacity:1;color-rendering:auto;image-rendering:auto;shape-rendering:auto;text-rendering:auto;enable-background:accumulate\" /><path d=\"m 202.74 829.98 -46.23 53.9 -46.08 -53.69 -18.9 16.23 48.57 56.59 -7.09 8.27 -12.04 -14.23 -32.87 38.85 -32.88 38.85 65.76 0 41.64 0 24.12 0 16.97 0 41.1 0 -20.55 -24.68 -20.55 -24.68 -5.69 6.84 -31.58 -36.79 47.73 -55.65 -11.42 -9.79 z m -52.73 84.58 31.82 37.09 -7.27 8.74 L 153.84 935.9 l -10.99 -12.99 7.17 -8.35 z\" style=\"fill:#ffffff;fill-rule:evenodd;stroke:#000000;stroke-width:0;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:4;stroke-dasharray:none;stroke-opacity:1\" /></g></g></svg>";
const monoArtwork = "<svg x=\"0\" y=\"0\" width=\"24\" height=\"24\" viewBox=\"-4.47 -4.47 306.89 278.82\" preserveAspectRatio=\"xMidYMid meet\" fill=\"currentColor\"><defs /><g transform=\"translate(-1.0235,-781.42)\"><g transform=\"matrix(1.2037,0,0,1.2037,-30.5531,-169.799)\"><rect ry=\"17.04\" y=\"790.25\" x=\"26.23\" height=\"224.22\" width=\"247.53\" style=\"color:#000000;clip-rule:nonzero;display:inline;overflow:visible;visibility:visible;opacity:1;isolation:auto;mix-blend-mode:normal;color-interpolation:sRGB;color-interpolation-filters:linearRGB;solid-color:#000000;solid-opacity:1;fill:var(--stackdiorama-surface, #ffffff);fill-rule:nonzero;stroke:var(--stackdiorama-surface, #ffffff);stroke-width:0;stroke-linecap:round;stroke-linejoin:round;stroke-miterlimit:4;stroke-dasharray:none;stroke-dashoffset:0;color-rendering:auto;image-rendering:auto;shape-rendering:auto;text-rendering:auto;enable-background:accumulate\" /><rect ry=\"11.52\" y=\"797.23\" x=\"33.44\" height=\"209.36\" width=\"233.11\" style=\"color:#000000;clip-rule:nonzero;display:inline;overflow:visible;visibility:visible;opacity:1;isolation:auto;mix-blend-mode:normal;color-interpolation:sRGB;color-interpolation-filters:linearRGB;solid-color:#000000;solid-opacity:1;fill:currentColor;fill-rule:nonzero;stroke:var(--stackdiorama-surface, #ffffff);stroke-width:0;stroke-linecap:round;stroke-linejoin:round;stroke-miterlimit:4;stroke-dasharray:none;stroke-dashoffset:0;color-rendering:auto;image-rendering:auto;shape-rendering:auto;text-rendering:auto;enable-background:accumulate\" /><path d=\"m 202.74 829.98 -46.23 53.9 -46.08 -53.69 -18.9 16.23 48.57 56.59 -7.09 8.27 -12.04 -14.23 -32.87 38.85 -32.88 38.85 65.76 0 41.64 0 24.12 0 16.97 0 41.1 0 -20.55 -24.68 -20.55 -24.68 -5.69 6.84 -31.58 -36.79 47.73 -55.65 -11.42 -9.79 z m -52.73 84.58 31.82 37.09 -7.27 8.74 L 153.84 935.9 l -10.99 -12.99 7.17 -8.35 z\" style=\"fill:var(--stackdiorama-surface, #ffffff);fill-rule:evenodd;stroke:currentColor;stroke-width:0;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:4;stroke-dasharray:none;\" /></g></g></svg>";

export function MXLinuxIcon({ size = 24, width, height, variant = "mono", style, ...props }: MXLinuxIconProps) {
  const html = variant === "original" ? artwork : monoArtwork;
  return (
    <svg
      viewBox="0 0 24 24"
      width={width ?? size}
      height={height ?? size}
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      style={variant === "original" ? { color: "#000000", ...style } : style}
      dangerouslySetInnerHTML={{ __html: html }}
      {...safeIconProps(props)}
    />
  );
}
export default MXLinuxIcon;
