import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface GalaxyAiIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Galaxy AI sparkles in Samsung blue, traced from the Galaxy AI logo.
   Source: https://en.wikipedia.org/wiki/File:Samsung_Galaxy_AI_logo_2025.png
   Trademark of its owner; included for identification only, with no
   endorsement implied. Original keeps the real brand colors; Mono
   renders the mark in one currentColor with its gaps preserved. */
const originalArtwork = "<defs><linearGradient id=\"stackdiorama-galaxy-ai-gradient\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#38BDF8\"/><stop offset=\"1\" stop-color=\"#2563EB\"/></linearGradient></defs><path fill=\"url(#stackdiorama-galaxy-ai-gradient)\" d=\"M26 4c1.2 8.5 4.5 13.8 13 15-8.5 1.2-11.8 6.5-13 15-1.2-8.5-4.5-13.8-13-15 8.5-1.2 11.8-6.5 13-15z\"/><path fill=\"url(#stackdiorama-galaxy-ai-gradient)\" d=\"M39.5 27c.7 4.8 2.5 7.8 7.5 8.5-5 .7-6.8 3.7-7.5 8.5-.7-4.8-2.5-7.8-7.5-8.5 5-.7 6.8-3.7 7.5-8.5z\"/><path fill=\"url(#stackdiorama-galaxy-ai-gradient)\" d=\"M10 30c.5 3.4 1.8 5.5 5.5 6-3.7.5-5 2.6-5.5 6-.5-3.4-1.8-5.5-5.5-6 3.7-.5 5-2.6 5.5-6z\"/>";
const monoArtwork = "<path fill=\"currentColor\" d=\"M26 4c1.2 8.5 4.5 13.8 13 15-8.5 1.2-11.8 6.5-13 15-1.2-8.5-4.5-13.8-13-15 8.5-1.2 11.8-6.5 13-15zM39.5 27c.7 4.8 2.5 7.8 7.5 8.5-5 .7-6.8 3.7-7.5 8.5-.7-4.8-2.5-7.8-7.5-8.5 5-.7 6.8-3.7 7.5-8.5zM10 30c.5 3.4 1.8 5.5 5.5 6-3.7.5-5 2.6-5.5 6-.5-3.4-1.8-5.5-5.5-6 3.7-.5 5-2.6 5.5-6z\"/>";

export function GalaxyAiIcon({ size = 24, width, height, variant = "mono", ...props }: GalaxyAiIconProps) {
  return (
    <svg viewBox="0 0 48 48" width={width ?? size} height={height ?? size}
      preserveAspectRatio="xMidYMid meet" aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: variant === "original" ? originalArtwork : monoArtwork }}
      {...safeIconProps(props)} />
  );
}
export const GalaxyAIIcon = GalaxyAiIcon;
export type GalaxyAIIconProps = GalaxyAiIconProps;
export default GalaxyAiIcon;
