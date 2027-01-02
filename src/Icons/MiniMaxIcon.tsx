import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface MiniMaxIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* MiniMax waveform on the official pink to orange tile, traced from the official favicon.
   Source: https://www.minimax.io/favicon.ico
   Trademark of its owner; included for identification only, with no
   endorsement implied. Original keeps the real brand colors; Mono
   renders the mark in one currentColor with its gaps preserved. */
const originalArtwork = "<defs><linearGradient id=\"stackdiorama-minimax-gradient\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop offset=\"0\" stop-color=\"#EC4899\"/><stop offset=\"1\" stop-color=\"#F97316\"/></linearGradient></defs><rect width=\"48\" height=\"48\" rx=\"11\" fill=\"url(#stackdiorama-minimax-gradient)\"/><path d=\"M7 24h3.5l3-6.5 4 13 4.5-19 4.5 19 4-13 3 6.5H41\" fill=\"none\" stroke=\"#ffffff\" stroke-width=\"3.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>";
const monoArtwork = "<defs><mask id=\"stackdiorama-minimax-mono-mask\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"48\" height=\"48\"><rect width=\"48\" height=\"48\" fill=\"#ffffff\"/><path d=\"M7 24h3.5l3-6.5 4 13 4.5-19 4.5 19 4-13 3 6.5H41\" fill=\"none\" stroke=\"#000000\" stroke-width=\"3.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></mask></defs><rect width=\"48\" height=\"48\" rx=\"11\" fill=\"currentColor\" mask=\"url(#stackdiorama-minimax-mono-mask)\"/>";

export function MiniMaxIcon({ size = 24, width, height, variant = "mono", ...props }: MiniMaxIconProps) {
  return (
    <svg viewBox="0 0 48 48" width={width ?? size} height={height ?? size}
      preserveAspectRatio="xMidYMid meet" aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: variant === "original" ? originalArtwork : monoArtwork }}
      {...safeIconProps(props)} />
  );
}
export default MiniMaxIcon;
