import { useId } from "react";
import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface ZephirIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Official Zephir emblem from assets.phalcon.io zephir_logo SVG; trademark belongs to its owner. Original keeps the real brand colours; mono is currentColor
   with near-white glyph shapes knocked out so they stay readable. */
const originalArtwork = "<g transform=\"translate(1.000 1.044) scale(0.17033)\"><path d=\"M115.249 76.387l-50.924 25.46L13.4 76.388 0 96.487l64.325 32.163 64.325-32.162-13.401-20.101z\" fill=\"#3f2084\" /><path d=\"M113.462 73.706L99.167 52.265l-34.843 17.42-34.842-17.42-14.294 21.44 49.136 24.57 49.138-24.57z\" fill=\"#49489b\" /><path d=\"M97.38 49.584L83.085 28.143l-18.76 9.381-18.761-9.381-14.295 21.441 33.056 16.528L97.38 49.584z\" fill=\"#5c439e\" /><path d=\"M81.3 25.462L64.325 0 47.35 25.462l16.975 8.488L81.3 25.462z\" fill=\"#804ea3\" /></g>";
const monoArtwork = "<g transform=\"translate(1.000 1.044) scale(0.17033)\"><path d=\"M115.249 76.387l-50.924 25.46L13.4 76.388 0 96.487l64.325 32.163 64.325-32.162-13.401-20.101z\" fill=\"currentColor\" fill-opacity=\"0.94\" /><path d=\"M113.462 73.706L99.167 52.265l-34.843 17.42-34.842-17.42-14.294 21.44 49.136 24.57 49.138-24.57z\" fill=\"currentColor\" fill-opacity=\"0.83\" /><path d=\"M97.38 49.584L83.085 28.143l-18.76 9.381-18.761-9.381-14.295 21.441 33.056 16.528L97.38 49.584z\" fill=\"currentColor\" fill-opacity=\"0.83\" /><path d=\"M81.3 25.462L64.325 0 47.35 25.462l16.975 8.488L81.3 25.462z\" fill=\"currentColor\" fill-opacity=\"0.78\" /></g>";

export function ZephirIcon({ size = 24, width, height, variant = "mono", ...props }: ZephirIconProps) {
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
export default ZephirIcon;
