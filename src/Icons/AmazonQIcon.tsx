import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface AmazonQIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Amazon Q hexagon on the official purple tile, traced from the Amazon Q logo.
   Source: https://en.wikipedia.org/wiki/File:Amazon-q-logo.jpg
   Trademark of its owner; included for identification only, with no
   endorsement implied. Original keeps the real brand colors; Mono
   renders the mark in one currentColor with its gaps preserved. */
const originalArtwork = "<rect width=\"48\" height=\"48\" fill=\"#6D28D9\"/><path d=\"M24 9.5 36.5 16.7v14.6L24 38.5 11.5 31.3V16.7z\" fill=\"none\" stroke=\"#ffffff\" stroke-width=\"3.2\" stroke-linejoin=\"round\"/><path d=\"M24 24l7.5 7.5\" stroke=\"#ffffff\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><circle cx=\"24\" cy=\"24\" r=\"2.2\" fill=\"#ffffff\"/>";
const monoArtwork = "<defs><mask id=\"stackdiorama-amazon-q-mono-mask\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"48\" height=\"48\"><rect width=\"48\" height=\"48\" fill=\"#ffffff\"/><path d=\"M24 9.5 36.5 16.7v14.6L24 38.5 11.5 31.3V16.7z\" fill=\"none\" stroke=\"#000000\" stroke-width=\"3.2\" stroke-linejoin=\"round\"/><path d=\"M24 24l7.5 7.5\" stroke=\"#000000\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><circle cx=\"24\" cy=\"24\" r=\"2.2\" fill=\"#000000\"/></mask></defs><rect width=\"48\" height=\"48\" fill=\"currentColor\" mask=\"url(#stackdiorama-amazon-q-mono-mask)\"/>";

export function AmazonQIcon({ size = 24, width, height, variant = "mono", ...props }: AmazonQIconProps) {
  return (
    <svg viewBox="0 0 48 48" width={width ?? size} height={height ?? size}
      preserveAspectRatio="xMidYMid meet" aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: variant === "original" ? originalArtwork : monoArtwork }}
      {...safeIconProps(props)} />
  );
}
export default AmazonQIcon;
