import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface KimiIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Kimi K and blue dot on the official black tile, traced from the Kimi logo.
   Source: https://en.wikipedia.org/wiki/File:Kimi-logo-2025.png
   Trademark of its owner; included for identification only, with no
   endorsement implied. Original keeps the real brand colors; Mono
   renders the mark in one currentColor with its gaps preserved. */
const originalArtwork = "<rect width=\"48\" height=\"48\" rx=\"10\" fill=\"#000000\"/><path fill=\"#ffffff\" d=\"M13 11h6.5v9.5L28.5 11H36L25.8 22.6 36.5 37h-7.4l-9.6-12.2V37H13z\"/><circle cx=\"39\" cy=\"11.5\" r=\"3.4\" fill=\"#2E7CF6\"/>";
const monoArtwork = "<defs><mask id=\"stackdiorama-kimi-mono-mask\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"48\" height=\"48\"><rect width=\"48\" height=\"48\" fill=\"#ffffff\"/><path fill=\"#000000\" d=\"M13 11h6.5v9.5L28.5 11H36L25.8 22.6 36.5 37h-7.4l-9.6-12.2V37H13z\"/><circle cx=\"39\" cy=\"11.5\" r=\"3.4\" fill=\"#000000\"/></mask></defs><rect width=\"48\" height=\"48\" rx=\"10\" fill=\"currentColor\" mask=\"url(#stackdiorama-kimi-mono-mask)\"/>";

export function KimiIcon({ size = 24, width, height, variant = "mono", ...props }: KimiIconProps) {
  return (
    <svg viewBox="0 0 48 48" width={width ?? size} height={height ?? size}
      preserveAspectRatio="xMidYMid meet" aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: variant === "original" ? originalArtwork : monoArtwork }}
      {...safeIconProps(props)} />
  );
}
export default KimiIcon;
