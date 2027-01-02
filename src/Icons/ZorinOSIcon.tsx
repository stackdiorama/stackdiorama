import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface ZorinOSIconProps extends IconProps {
  variant?: "mono" | "original";
}

export const ZorinOSIconAliases: readonly string[] = ["zorin", "zorin os"];

/* Zorin OS official artwork: https://commons.wikimedia.org/wiki/File:Zorin_Logomark.svg
   License/trademark: CC BY-SA 4.0 file; Zorin OS trademark of its owner. Tight viewBox -11.25 -11.25 772.5 672.5; wide aspect kept.
   Original keeps real brand colors; mono is currentColor with surface knockouts. */
const artwork = "<svg x=\"0\" y=\"0\" width=\"24\" height=\"24\" viewBox=\"-11.25 -11.25 772.5 672.5\" preserveAspectRatio=\"xMidYMid meet\"><defs /><g style=\"fill:#15a6f0;fill-opacity:1\"><path style=\"fill:#15a6f0;fill-opacity:1;stroke:none\" d=\"m 125 542 62.4 108 375.3 0 L 625 542 z\" /><path style=\"fill:#15a6f0;fill-opacity:1;stroke:none\" d=\"M 750 325 687.1 434 288 434 687.1 216 z\" /><path d=\"M 0 325 62.9 216 462 216 62.9 434 z\" style=\"fill:#15a6f0;fill-opacity:1;stroke:none\" /><path d=\"M 125 108 187.4 0 562.6 0 625 108 z\" style=\"fill:#15a6f0;fill-opacity:1;stroke:none\" /></g></svg>";
const monoArtwork = "<svg x=\"0\" y=\"0\" width=\"24\" height=\"24\" viewBox=\"-11.25 -11.25 772.5 672.5\" preserveAspectRatio=\"xMidYMid meet\" fill=\"currentColor\"><defs /><g style=\"fill:currentColor;\"><path style=\"fill:currentColor;stroke:none\" d=\"m 125 542 62.4 108 375.3 0 L 625 542 z\" /><path style=\"fill:currentColor;stroke:none\" d=\"M 750 325 687.1 434 288 434 687.1 216 z\" /><path d=\"M 0 325 62.9 216 462 216 62.9 434 z\" style=\"fill:currentColor;stroke:none\" /><path d=\"M 125 108 187.4 0 562.6 0 625 108 z\" style=\"fill:currentColor;stroke:none\" /></g></svg>";

export function ZorinOSIcon({ size = 24, width, height, variant = "mono", style, ...props }: ZorinOSIconProps) {
  const html = variant === "original" ? artwork : monoArtwork;
  return (
    <svg
      viewBox="0 0 24 24"
      width={width ?? size}
      height={height ?? size}
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      style={variant === "original" ? { color: "#15a6f0", ...style } : style}
      dangerouslySetInnerHTML={{ __html: html }}
      {...safeIconProps(props)}
    />
  );
}
export default ZorinOSIcon;
