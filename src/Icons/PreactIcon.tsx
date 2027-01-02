import { useId } from "react";
import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface PreactIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Official Preact emblem from preactjs/preact-www logo-text.svg; trademark belongs to its owner. Original keeps the real brand colours; mono is currentColor
   with near-white glyph shapes knocked out so they stay readable. */
const originalArtwork = "<g transform=\"translate(12.000 12.000) scale(0.04297)\"><path d=\"M0,-256 221.7025033688164,-128 221.7025033688164,128 0,256 -221.7025033688164,128 -221.7025033688164,-128z\" fill=\"#673ab8\" />\n  <ellipse cx=\"0\" cy=\"0\" stroke-width=\"16px\" rx=\"75px\" ry=\"196px\" fill=\"none\" stroke=\"white\" transform=\"rotate(52.5)\" />\n  <ellipse cx=\"0\" cy=\"0\" stroke-width=\"16px\" rx=\"75px\" ry=\"196px\" fill=\"none\" stroke=\"white\" transform=\"rotate(-52.5)\" />\n  <circle cx=\"0\" cy=\"0\" r=\"34\" fill=\"white\" />\n  </g>";
const monoArtwork = "<g transform=\"translate(12.000 12.000) scale(0.04297)\"><mask id=\"m\" maskUnits=\"userSpaceOnUse\" x=\"-256\" y=\"-256\" width=\"512\" height=\"512\"><rect x=\"-256\" y=\"-256\" width=\"512\" height=\"512\" fill=\"#fff\"/><ellipse cx=\"0\" cy=\"0\" stroke-width=\"16px\" rx=\"75px\" ry=\"196px\" fill=\"none\" stroke=\"#000\" transform=\"rotate(52.5)\" />\n  <ellipse cx=\"0\" cy=\"0\" stroke-width=\"16px\" rx=\"75px\" ry=\"196px\" fill=\"none\" stroke=\"#000\" transform=\"rotate(-52.5)\" />\n  <circle cx=\"0\" cy=\"0\" r=\"34\" fill=\"#000\" />\n  </mask><g mask=\"url(#m)\"><path d=\"M0,-256 221.7025033688164,-128 221.7025033688164,128 0,256 -221.7025033688164,128 -221.7025033688164,-128z\" fill=\"currentColor\" fill-opacity=\"0.84\" />\n  </g></g>";

export function PreactIcon({ size = 24, width, height, variant = "mono", ...props }: PreactIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const artwork = (variant === "original" ? originalArtwork : monoArtwork)
    .replace(/id="([^"]+)"/g, `id="${uid}-$1"`)
    .replace(/url\(#([^)]+)\)/g, `url(#${uid}-$1)`);
  return (
    <svg viewBox="0 0 24 24" width={width ?? size} height={height ?? size}
      preserveAspectRatio="xMidYMid meet" aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: artwork }} {...safeIconProps(props)} />
  );
}
export default PreactIcon;
