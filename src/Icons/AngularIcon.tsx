import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface AngularIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Official Angular gradient logo (Devicon angular-original.svg, scaled to the 24 box); mono is the single-color glyph.
   Mono renders one currentColor; Original Logo uses the brand artwork. */
const monoArtwork = "<path fill=\"currentColor\" stroke=\"none\" d=\"M16.712 17.711H7.288l-1.204 2.916L12 24l5.916-3.373-1.204-2.916ZM14.692 0l7.832 16.855.814-12.856L14.692 0ZM9.308 0 .662 3.999l.814 12.856L9.308 0Zm-.405 13.93h6.198L12 6.396 8.903 13.93Z\"/>";
const originalArtwork = "<g transform=\"scale(0.1875)\"><linearGradient id=\"stackdiorama-angular-a\" x1=\"14.704\" x2=\"110.985\" y1=\"46.27\" y2=\"92.024\" gradientTransform=\"matrix(1 0 0 -1 0 130)\" gradientUnits=\"userSpaceOnUse\"><stop offset=\"0\" stop-color=\"#E40035\"/><stop offset=\".24\" stop-color=\"#F60A48\"/><stop offset=\".352\" stop-color=\"#F20755\"/><stop offset=\".494\" stop-color=\"#DC087D\"/><stop offset=\".745\" stop-color=\"#9717E7\"/><stop offset=\"1\" stop-color=\"#6C00F5\"/></linearGradient><path fill=\"url(#stackdiorama-angular-a)\" d=\"m124.5 21.3-4.4 68.6L78.3 0l46.2 21.3zm-29 88.7L64 128l-31.5-18 6.4-15.5h50.3l6.3 15.5zM64 34.1l16.5 40.2h-33L64 34.1zM7.9 89.9 3.5 21.3 49.7 0 7.9 89.9z\"/><linearGradient id=\"stackdiorama-angular-b\" x1=\"28.733\" x2=\"91.742\" y1=\"117.071\" y2=\"45.195\" gradientTransform=\"matrix(1 0 0 -1 0 130)\" gradientUnits=\"userSpaceOnUse\"><stop offset=\"0\" stop-color=\"#FF31D9\"/><stop offset=\"1\" stop-color=\"#FF5BE1\" stop-opacity=\"0\"/></linearGradient><path fill=\"url(#stackdiorama-angular-b)\" d=\"m124.5 21.3-4.4 68.6L78.3 0l46.2 21.3zm-29 88.7L64 128l-31.5-18 6.4-15.5h50.3l6.3 15.5zM64 34.1l16.5 40.2h-33L64 34.1zM7.9 89.9 3.5 21.3 49.7 0 7.9 89.9z\"/></g>";

export function AngularIcon({ size = 24, width, height, variant = "mono", style, ...props }: AngularIconProps) {
  return (
    <svg viewBox="0 0 24 24" width={width ?? size} height={height ?? size}
      preserveAspectRatio="xMidYMid meet" aria-hidden="true" style={style}
      dangerouslySetInnerHTML={{ __html: variant === "original" ? originalArtwork : monoArtwork }} {...safeIconProps(props)} />
  );
}
export default AngularIcon;
