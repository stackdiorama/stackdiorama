import { useId } from "react";
import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface SketchIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Official Sketch logo artwork via Devicon 2.18 (MIT); trademark belongs to its owner. Original keeps the real brand colours; mono is currentColor
   with near-white glyph shapes knocked out so they stay readable. */
const originalArtwork = "<g transform=\"translate(1.000 1.000) scale(0.17188)\"><path fill=\"#fdb300\" d=\"M27.93 10.334 64 6.547l36.07 3.788L128 47.517l-64 73.936L0 47.517Z\" /><path fill=\"#ea6c00\" d=\"M25.925 47.517 64 121.453 0 47.517Zm76.15 0L64 121.453l64-73.936Z\" /><path fill=\"#fdad00\" d=\"M25.925 47.517h76.15L64 121.453Z\" /><path fill=\"#fdd231\" d=\"m64 6.547-36.07 3.787-2.005 37.183Zm0 0 36.07 3.787 2.005 37.183z\" /><path fill=\"#fdad00\" d=\"m128 47.517-27.93-37.183 2.005 37.183z\" /><path fill=\"#feeeb7\" d=\"m64 6.547-38.075 40.97h76.15z\" /><path fill=\"#fdad00\" d=\"m0 47.517 27.93-37.183-2.005 37.183Z\" /></g>";
const monoArtwork = "<g transform=\"translate(1.000 1.000) scale(0.17188)\"><mask id=\"m\" maskUnits=\"userSpaceOnUse\" x=\"0.0\" y=\"0.0\" width=\"128.0\" height=\"128.0\"><rect x=\"0.0\" y=\"0.0\" width=\"128.0\" height=\"128.0\" fill=\"#fff\"/><path fill=\"#000\" d=\"m64 6.547-38.075 40.97h76.15z\" /></mask><g mask=\"url(#m)\"><path fill=\"currentColor\" d=\"M27.93 10.334 64 6.547l36.07 3.788L128 47.517l-64 73.936L0 47.517Z\" fill-opacity=\"0.51\" /><path fill=\"currentColor\" d=\"M25.925 47.517 64 121.453 0 47.517Zm76.15 0L64 121.453l64-73.936Z\" fill-opacity=\"0.68\" /><path fill=\"currentColor\" d=\"M25.925 47.517h76.15L64 121.453Z\" fill-opacity=\"0.52\" /><path fill=\"currentColor\" d=\"m64 6.547-36.07 3.787-2.005 37.183Zm0 0 36.07 3.787 2.005 37.183z\" fill-opacity=\"0.45\" /><path fill=\"currentColor\" d=\"m128 47.517-27.93-37.183 2.005 37.183z\" fill-opacity=\"0.52\" /><path fill=\"currentColor\" d=\"m0 47.517 27.93-37.183-2.005 37.183Z\" fill-opacity=\"0.52\" /></g></g>";

export function SketchIcon({ size = 24, width, height, variant = "mono", ...props }: SketchIconProps) {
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
export default SketchIcon;
