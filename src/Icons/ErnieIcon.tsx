import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface ErnieIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* ERNIE cube in Baidu blues, traced from the ERNIE logo; Baidu ERNIE at yiyan.baidu.com.
   Source: https://en.wikipedia.org/wiki/File:Ernie_Bot_Logo.png
   Trademark of its owner; included for identification only, with no
   endorsement implied. Original keeps the real brand colors; Mono
   renders the mark in one currentColor with its gaps preserved. */
const originalArtwork = "<path fill=\"#4DA3FF\" d=\"M24 5 41 14.5 24 24 7 14.5z\"/><path fill=\"#1B6FE0\" d=\"M7 14.5 24 24v19L7 33.5z\"/><path fill=\"#0B3D91\" d=\"M41 14.5 24 24v19l17-9.5z\"/><path d=\"M7 14.5 24 24l17-9.5M24 24v19\" fill=\"none\" stroke=\"#ffffff\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/><circle cx=\"24\" cy=\"24\" r=\"2.5\" fill=\"#ffffff\"/>";
const monoArtwork = "<defs><mask id=\"stackdiorama-ernie-mono-mask\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"48\" height=\"48\"><rect width=\"48\" height=\"48\" fill=\"#ffffff\"/><path d=\"M7 14.5 24 24l17-9.5M24 24v19\" fill=\"none\" stroke=\"#000000\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/><circle cx=\"24\" cy=\"24\" r=\"2.5\" fill=\"#000000\"/></mask></defs><path fill=\"currentColor\" mask=\"url(#stackdiorama-ernie-mono-mask)\" d=\"M24 5 41 14.5 41 33.5 24 43 7 33.5 7 14.5z\"/>";

export function ErnieIcon({ size = 24, width, height, variant = "mono", ...props }: ErnieIconProps) {
  return (
    <svg viewBox="0 0 48 48" width={width ?? size} height={height ?? size}
      preserveAspectRatio="xMidYMid meet" aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: variant === "original" ? originalArtwork : monoArtwork }}
      {...safeIconProps(props)} />
  );
}
export default ErnieIcon;
