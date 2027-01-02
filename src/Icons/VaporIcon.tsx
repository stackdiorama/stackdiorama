import { useId } from "react";
import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface VaporIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Official Vapor logo artwork via Devicon 2.18 (MIT); trademark belongs to its owner. Original keeps the real brand colours; mono is currentColor
   with near-white glyph shapes knocked out so they stay readable. */
const originalArtwork = "<g transform=\"translate(1.000 1.000) scale(0.17188)\"><path fill=\"#141416\" fill-rule=\"evenodd\" d=\"M8.238 46.853 62.688 0l57.074 46.853v.335L64 92.033 8.238 47.188Z\" clip-rule=\"evenodd\" /><path fill=\"#40c4ff\" fill-rule=\"evenodd\" d=\"M64.296 92.024h.33s.107 8.411 0 12.44c-.107 4.03-.33 0-.33 0L8.238 59.411v-12.44z\" clip-rule=\"evenodd\" /><path fill=\"#3dc4ff\" fill-rule=\"evenodd\" d=\"M64.296 104.128h.33v12.103l-.33.337L8.238 71.515v-12.44z\" clip-rule=\"evenodd\" /><path fill=\"#fff\" fill-opacity=\".25\" fill-rule=\"evenodd\" d=\"M64.296 104.128h.33v12.103l-.33.337L8.238 71.515v-12.44z\" clip-rule=\"evenodd\" /><path fill=\"#3dc4ff\" fill-rule=\"evenodd\" d=\"m64.296 116.233.33-.337v11.768l-.33.336L8.238 82.947V71.179Z\" clip-rule=\"evenodd\" /><path fill=\"#fff\" fill-opacity=\".5\" fill-rule=\"evenodd\" d=\"m64.296 116.233.33-.337v11.768l-.33.336L8.238 82.947V71.179Z\" clip-rule=\"evenodd\" /><path fill=\"#e040fb\" fill-rule=\"evenodd\" d=\"M63.883 92.024v12.44l55.879-45.053v-12.44Z\" clip-rule=\"evenodd\" /><path fill=\"#e040fb\" fill-rule=\"evenodd\" d=\"M63.883 104.128v12.44l55.879-45.053v-12.44z\" clip-rule=\"evenodd\" /><path fill=\"#fff\" fill-opacity=\".25\" fill-rule=\"evenodd\" d=\"M63.883 104.128v12.44l55.879-45.053v-12.44z\" clip-rule=\"evenodd\" /><path fill=\"#e040fb\" fill-rule=\"evenodd\" d=\"M63.883 116.233V128l55.879-44.717V71.18Z\" clip-rule=\"evenodd\" /><path fill=\"#fff\" fill-opacity=\".5\" fill-rule=\"evenodd\" d=\"M63.883 116.233V128l55.879-44.717V71.18Z\" clip-rule=\"evenodd\" /><path fill=\"#fff\" d=\"M45.647 29.863s26.345.837 33.349 6.834c7.004 5.997 7.996 16.555 2.217 23.584-5.78 7.028-16.142 7.863-23.146 1.867-7.003-5.997-12.42-32.285-12.42-32.285Z\" /></g>";
const monoArtwork = "<g transform=\"translate(1.000 1.000) scale(0.17188)\"><mask id=\"m\" maskUnits=\"userSpaceOnUse\" x=\"0.0\" y=\"0.0\" width=\"128.0\" height=\"128.0\"><rect x=\"0.0\" y=\"0.0\" width=\"128.0\" height=\"128.0\" fill=\"#fff\"/><path fill=\"#000\" fill-rule=\"evenodd\" d=\"M64.296 104.128h.33v12.103l-.33.337L8.238 71.515v-12.44z\" clip-rule=\"evenodd\" /><path fill=\"#000\" fill-rule=\"evenodd\" d=\"m64.296 116.233.33-.337v11.768l-.33.336L8.238 82.947V71.179Z\" clip-rule=\"evenodd\" /><path fill=\"#000\" fill-rule=\"evenodd\" d=\"M63.883 104.128v12.44l55.879-45.053v-12.44z\" clip-rule=\"evenodd\" /><path fill=\"#000\" fill-rule=\"evenodd\" d=\"M63.883 116.233V128l55.879-44.717V71.18Z\" clip-rule=\"evenodd\" /><path fill=\"#000\" d=\"M45.647 29.863s26.345.837 33.349 6.834c7.004 5.997 7.996 16.555 2.217 23.584-5.78 7.028-16.142 7.863-23.146 1.867-7.003-5.997-12.42-32.285-12.42-32.285Z\" /></mask><g mask=\"url(#m)\"><path fill=\"currentColor\" fill-rule=\"evenodd\" d=\"M8.238 46.853 62.688 0l57.074 46.853v.335L64 92.033 8.238 47.188Z\" clip-rule=\"evenodd\" /><path fill=\"currentColor\" fill-rule=\"evenodd\" d=\"M64.296 92.024h.33s.107 8.411 0 12.44c-.107 4.03-.33 0-.33 0L8.238 59.411v-12.44z\" clip-rule=\"evenodd\" fill-opacity=\"0.54\" /><path fill=\"currentColor\" fill-rule=\"evenodd\" d=\"M64.296 104.128h.33v12.103l-.33.337L8.238 71.515v-12.44z\" clip-rule=\"evenodd\" fill-opacity=\"0.54\" /><path fill=\"currentColor\" fill-rule=\"evenodd\" d=\"m64.296 116.233.33-.337v11.768l-.33.336L8.238 82.947V71.179Z\" clip-rule=\"evenodd\" fill-opacity=\"0.54\" /><path fill=\"currentColor\" fill-rule=\"evenodd\" d=\"M63.883 92.024v12.44l55.879-45.053v-12.44Z\" clip-rule=\"evenodd\" fill-opacity=\"0.73\" /><path fill=\"currentColor\" fill-rule=\"evenodd\" d=\"M63.883 104.128v12.44l55.879-45.053v-12.44z\" clip-rule=\"evenodd\" fill-opacity=\"0.73\" /><path fill=\"currentColor\" fill-rule=\"evenodd\" d=\"M63.883 116.233V128l55.879-44.717V71.18Z\" clip-rule=\"evenodd\" fill-opacity=\"0.73\" /></g></g>";

export function VaporIcon({ size = 24, width, height, variant = "mono", ...props }: VaporIconProps) {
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
export default VaporIcon;
