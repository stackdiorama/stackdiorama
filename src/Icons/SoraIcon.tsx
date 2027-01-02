import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface SoraIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Sora cloud with star eyes on the official dark tile, traced from the Sora app icon.
   Source: https://en.wikipedia.org/wiki/File:OpenAI_Sora_icon.png
   Trademark of its owner; included for identification only, with no
   endorsement implied. Original keeps the real brand colors; Mono
   renders the mark in one currentColor with its gaps preserved. */
const originalArtwork = "<defs><linearGradient id=\"stackdiorama-sora-gradient\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#EAF7FF\"/><stop offset=\"1\" stop-color=\"#8EC9FF\"/></linearGradient></defs><rect width=\"48\" height=\"48\" rx=\"11\" fill=\"#0B1E3A\"/><path fill=\"url(#stackdiorama-sora-gradient)\" d=\"M15 38a7.5 7.5 0 0 1-1.2-14.9A10.5 10.5 0 0 1 34 14.6a9 9 0 0 1 7 8.8A8.5 8.5 0 0 1 37.5 38z\"/><ellipse cx=\"20.5\" cy=\"28\" rx=\"3.3\" ry=\"4.7\" fill=\"#10243E\" transform=\"rotate(-12 20.5 28)\"/><ellipse cx=\"31.5\" cy=\"26.5\" rx=\"3.3\" ry=\"4.7\" fill=\"#10243E\" transform=\"rotate(-12 31.5 26.5)\"/><path fill=\"#ffffff\" d=\"M21.8 23.6l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7zM32.8 22.1l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7z\"/>";
const monoArtwork = "<defs><mask id=\"stackdiorama-sora-mono-mask\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"48\" height=\"48\"><rect width=\"48\" height=\"48\" fill=\"#ffffff\"/><ellipse cx=\"20.5\" cy=\"28\" rx=\"3.3\" ry=\"4.7\" fill=\"#000000\" transform=\"rotate(-12 20.5 28)\"/><ellipse cx=\"31.5\" cy=\"26.5\" rx=\"3.3\" ry=\"4.7\" fill=\"#000000\" transform=\"rotate(-12 31.5 26.5)\"/></mask></defs><path fill=\"currentColor\" mask=\"url(#stackdiorama-sora-mono-mask)\" d=\"M15 38a7.5 7.5 0 0 1-1.2-14.9A10.5 10.5 0 0 1 34 14.6a9 9 0 0 1 7 8.8A8.5 8.5 0 0 1 37.5 38z\"/>";

export function SoraIcon({ size = 24, width, height, variant = "mono", ...props }: SoraIconProps) {
  return (
    <svg viewBox="0 0 48 48" width={width ?? size} height={height ?? size}
      preserveAspectRatio="xMidYMid meet" aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: variant === "original" ? originalArtwork : monoArtwork }}
      {...safeIconProps(props)} />
  );
}
export default SoraIcon;
