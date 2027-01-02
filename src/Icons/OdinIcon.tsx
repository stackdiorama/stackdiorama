import { useId } from "react";
import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface OdinIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Official Odin logo artwork via Devicon 2.18 (MIT); trademark belongs to its owner. Original keeps the real brand colours; mono is currentColor
   with near-white glyph shapes knocked out so they stay readable. */
const originalArtwork = "<g transform=\"translate(1.000 1.000) scale(0.17188)\"><defs><radialGradient id=\"a-a\" cx=\"0\" cy=\"0\" r=\"1\" fx=\"0\" fy=\"0\" gradientTransform=\"scale(127.99992 127.99926)\" gradientUnits=\"userSpaceOnUse\"><stop offset=\"0\" stop-color=\"#189cff\" /><stop offset=\".58\" stop-color=\"#138eeb\" /><stop offset=\".8\" stop-color=\"#0971bf\" /><stop offset=\"1\" stop-color=\"#005493\" /></radialGradient></defs><g fill-rule=\"evenodd\"><path fill=\"url(#a-a)\" d=\"M128 12.8C128 5.735 122.266 0 115.2 0H12.8C5.735 0 0 5.734 0 12.8v102.4c0 7.066 5.734 12.8 12.8 12.8h102.4c7.066 0 12.8-5.734 12.8-12.8Zm0 0\" /><path fill=\"#fff\" d=\"M36 104.496c-1.89-1.297-3.383-2.55-3.383-2.55l48.547-84.083s1.996.742 3.648 1.532c2.079 1 3.801 1.972 3.801 1.972 23.532 13.582 31.606 43.719 18.02 67.246-13.582 23.532-43.719 31.606-67.246 18.02 0 0-1.649-.945-3.387-2.137m48.512-76.023L43.488 99.527c19.61 11.325 44.719 4.594 56.04-15.015s4.593-44.719-15.016-56.04m-60.91 63.68c-1.649-2.391-2.239-3.536-2.239-3.536-8.48-14.73-9.101-33.465.004-49.23C30.47 23.617 47.004 14.789 64 14.77c0 0 2.297-.008 4.207.175 2.879.278 4.793.649 4.793.649L26.574 96s-1.101-1.14-2.972-3.848m35.488-68.88c-12.371 1.504-23.914 8.602-30.617 20.215-6.707 11.614-7.082 25.157-2.196 36.621Zm0 0\" /></g></g>";
const monoArtwork = "<g transform=\"translate(1.000 1.000) scale(0.17188)\"><mask id=\"m\" maskUnits=\"userSpaceOnUse\" x=\"0.0\" y=\"0.0\" width=\"128.0\" height=\"128.0\"><rect x=\"0.0\" y=\"0.0\" width=\"128.0\" height=\"128.0\" fill=\"#fff\"/><path fill=\"#000\" d=\"M36 104.496c-1.89-1.297-3.383-2.55-3.383-2.55l48.547-84.083s1.996.742 3.648 1.532c2.079 1 3.801 1.972 3.801 1.972 23.532 13.582 31.606 43.719 18.02 67.246-13.582 23.532-43.719 31.606-67.246 18.02 0 0-1.649-.945-3.387-2.137m48.512-76.023L43.488 99.527c19.61 11.325 44.719 4.594 56.04-15.015s4.593-44.719-15.016-56.04m-60.91 63.68c-1.649-2.391-2.239-3.536-2.239-3.536-8.48-14.73-9.101-33.465.004-49.23C30.47 23.617 47.004 14.789 64 14.77c0 0 2.297-.008 4.207.175 2.879.278 4.793.649 4.793.649L26.574 96s-1.101-1.14-2.972-3.848m35.488-68.88c-12.371 1.504-23.914 8.602-30.617 20.215-6.707 11.614-7.082 25.157-2.196 36.621Zm0 0\" /></mask><g mask=\"url(#m)\"><defs /><g fill-rule=\"evenodd\"><path fill=\"currentColor\" d=\"M128 12.8C128 5.735 122.266 0 115.2 0H12.8C5.735 0 0 5.734 0 12.8v102.4c0 7.066 5.734 12.8 12.8 12.8h102.4c7.066 0 12.8-5.734 12.8-12.8Zm0 0\" fill-opacity=\"0.75\" /></g></g></g>";

export function OdinIcon({ size = 24, width, height, variant = "mono", ...props }: OdinIconProps) {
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
export default OdinIcon;
