import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface StabilityIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Stability S and dot on the official lavender circle, traced from the official favicon.
   Source: https://stability.ai/favicon.ico
   Trademark of its owner; included for identification only, with no
   endorsement implied. Original keeps the real brand colors; Mono
   renders the mark in one currentColor with its gaps preserved. */
const originalArtwork = "<defs><linearGradient id=\"stackdiorama-stability-gradient\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#C9B8F5\"/><stop offset=\"1\" stop-color=\"#A78BFA\"/></linearGradient></defs><circle cx=\"24\" cy=\"24\" r=\"24\" fill=\"url(#stackdiorama-stability-gradient)\"/><path fill=\"#111111\" d=\"M32.6 14.6c-1.7-2.5-4.7-3.9-8.2-3.9-5 0-8.7 3.1-8.7 7.4 0 3.3 2.1 5.3 6.2 6.5l2.9.8c2.3.7 3.4 1.6 3.4 3.3 0 1.9-1.7 3.1-4.2 3.1-2.9 0-5.2-1.4-6.7-3.9l-4.5 2.9c2.1 3.9 6.1 6 11 6 5.6 0 9.5-3.3 9.5-8.1 0-3.5-2.1-5.6-6.4-6.8l-2.9-.8c-2.1-.6-3.1-1.5-3.1-2.9 0-1.7 1.5-2.9 3.8-2.9 2.5 0 4.6 1.1 6.1 3.3z\"/><circle cx=\"36.8\" cy=\"34.6\" r=\"3.1\" fill=\"#111111\"/>";
const monoArtwork = "<defs><mask id=\"stackdiorama-stability-mono-mask\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"48\" height=\"48\"><rect width=\"48\" height=\"48\" fill=\"#ffffff\"/><path fill=\"#000000\" d=\"M32.6 14.6c-1.7-2.5-4.7-3.9-8.2-3.9-5 0-8.7 3.1-8.7 7.4 0 3.3 2.1 5.3 6.2 6.5l2.9.8c2.3.7 3.4 1.6 3.4 3.3 0 1.9-1.7 3.1-4.2 3.1-2.9 0-5.2-1.4-6.7-3.9l-4.5 2.9c2.1 3.9 6.1 6 11 6 5.6 0 9.5-3.3 9.5-8.1 0-3.5-2.1-5.6-6.4-6.8l-2.9-.8c-2.1-.6-3.1-1.5-3.1-2.9 0-1.7 1.5-2.9 3.8-2.9 2.5 0 4.6 1.1 6.1 3.3z\"/><circle cx=\"36.8\" cy=\"34.6\" r=\"3.1\" fill=\"#000000\"/></mask></defs><circle cx=\"24\" cy=\"24\" r=\"24\" fill=\"currentColor\" mask=\"url(#stackdiorama-stability-mono-mask)\"/>";

export function StabilityIcon({ size = 24, width, height, variant = "mono", ...props }: StabilityIconProps) {
  return (
    <svg viewBox="0 0 48 48" width={width ?? size} height={height ?? size}
      preserveAspectRatio="xMidYMid meet" aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: variant === "original" ? originalArtwork : monoArtwork }}
      {...safeIconProps(props)} />
  );
}
export default StabilityIcon;
