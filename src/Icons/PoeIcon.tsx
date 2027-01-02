import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface PoeIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Poe robot speech head with pink and blue trails on the official black tile, traced from the official favicon.
   Source: https://poe.com/favicon.ico
   Trademark of its owner; included for identification only, with no
   endorsement implied. Original keeps the real brand colors; Mono
   renders the mark in one currentColor with its gaps preserved. */
const originalArtwork = "<rect width=\"48\" height=\"48\" rx=\"11\" fill=\"#000000\"/><path fill=\"#ffffff\" d=\"M13 11h22a5 5 0 0 1 5 5v9a5 5 0 0 1-5 5h-13l-7 6v-6h-2a5 5 0 0 1-5-5v-9a5 5 0 0 1 5-5z\"/><ellipse cx=\"18.5\" cy=\"20.5\" rx=\"2.7\" ry=\"3.6\" fill=\"#000000\"/><ellipse cx=\"29.5\" cy=\"20.5\" rx=\"2.7\" ry=\"3.6\" fill=\"#000000\"/><path d=\"M24 36h9l4-5\" fill=\"none\" stroke=\"#E93FD8\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M24 40.5h11l4-5\" fill=\"none\" stroke=\"#5D5CDE\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>";
const monoArtwork = "<defs><mask id=\"stackdiorama-poe-mono-mask\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"48\" height=\"48\"><rect width=\"48\" height=\"48\" fill=\"#ffffff\"/><ellipse cx=\"18.5\" cy=\"20.5\" rx=\"2.7\" ry=\"3.6\" fill=\"#000000\"/><ellipse cx=\"29.5\" cy=\"20.5\" rx=\"2.7\" ry=\"3.6\" fill=\"#000000\"/></mask></defs><g fill=\"currentColor\"><path mask=\"url(#stackdiorama-poe-mono-mask)\" d=\"M13 11h22a5 5 0 0 1 5 5v9a5 5 0 0 1-5 5h-13l-7 6v-6h-2a5 5 0 0 1-5-5v-9a5 5 0 0 1 5-5z\"/><path d=\"M24 36h9l4-5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M24 40.5h11l4-5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g>";

export function PoeIcon({ size = 24, width, height, variant = "mono", ...props }: PoeIconProps) {
  return (
    <svg viewBox="0 0 48 48" width={width ?? size} height={height ?? size}
      preserveAspectRatio="xMidYMid meet" aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: variant === "original" ? originalArtwork : monoArtwork }}
      {...safeIconProps(props)} />
  );
}
export default PoeIcon;
