import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface SiriIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Siri orb with the official pink, violet, teal and blue glow, traced from the Siri icon.
   Source: https://en.wikipedia.org/wiki/Siri
   Trademark of its owner; included for identification only, with no
   endorsement implied. Original keeps the real brand colors; Mono
   renders the mark in one currentColor with its gaps preserved. */
const originalArtwork = "<defs><radialGradient id=\"stackdiorama-siri-gradient\" cx=\"0.38\" cy=\"0.42\" r=\"0.85\"><stop offset=\"0\" stop-color=\"#FFFFFF\"/><stop offset=\"0.28\" stop-color=\"#F9A8D4\"/><stop offset=\"0.55\" stop-color=\"#818CF8\"/><stop offset=\"0.8\" stop-color=\"#2DD4BF\"/><stop offset=\"1\" stop-color=\"#0EA5E9\"/></radialGradient></defs><circle cx=\"24\" cy=\"24\" r=\"21\" fill=\"url(#stackdiorama-siri-gradient)\"/><ellipse cx=\"24\" cy=\"24\" rx=\"17\" ry=\"7.5\" fill=\"none\" stroke=\"#ffffff\" stroke-opacity=\"0.65\" stroke-width=\"1.6\" transform=\"rotate(-24 24 24)\"/><ellipse cx=\"24\" cy=\"24\" rx=\"17\" ry=\"7.5\" fill=\"none\" stroke=\"#ffffff\" stroke-opacity=\"0.5\" stroke-width=\"1.6\" transform=\"rotate(38 24 24)\"/>";
const monoArtwork = "<circle cx=\"24\" cy=\"24\" r=\"21\" fill=\"currentColor\"/>";

export function SiriIcon({ size = 24, width, height, variant = "mono", ...props }: SiriIconProps) {
  return (
    <svg viewBox="0 0 48 48" width={width ?? size} height={height ?? size}
      preserveAspectRatio="xMidYMid meet" aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: variant === "original" ? originalArtwork : monoArtwork }}
      {...safeIconProps(props)} />
  );
}
export default SiriIcon;
