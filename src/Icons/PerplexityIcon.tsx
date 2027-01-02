import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface PerplexityIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Perplexity mark cropped from the wordmark.
   Source: https://commons.wikimedia.org/wiki/File:Perplexity_AI_logo.svg
   Trademark of its owner; included for identification only, with no
   endorsement implied. Original keeps the real brand colors; Mono
   renders the mark in one currentColor with its gaps preserved. */
const originalArtwork = "<path d=\"m23.566,1.398l-9.495,9.504h9.495V1.398v2.602V1.398Zm-9.496,9.504L4.574,1.398v9.504h9.496Zm-.021-10.902v36m9.517-15.596l-9.495-9.504v13.625l9.495,9.504v-13.625Zm-18.991,0l9.496-9.504v13.625l-9.496,9.504v-13.625ZM.5,10.9v13.57h4.074v-4.066l9.496-9.504H.5Zm13.57,0l9.495,9.504v4.066h4.075v-13.57h-13.57Z\" fill=\"none\" stroke=\"#20808d\" stroke-miterlimit=\"10\" />";
const monoArtwork = "<path d=\"m23.566,1.398l-9.495,9.504h9.495V1.398v2.602V1.398Zm-9.496,9.504L4.574,1.398v9.504h9.496Zm-.021-10.902v36m9.517-15.596l-9.495-9.504v13.625l9.495,9.504v-13.625Zm-18.991,0l9.496-9.504v13.625l-9.496,9.504v-13.625ZM.5,10.9v13.57h4.074v-4.066l9.496-9.504H.5Zm13.57,0l9.495,9.504v4.066h4.075v-13.57h-13.57Z\" fill=\"none\" stroke=\"currentColor\" stroke-miterlimit=\"10\" />";

export function PerplexityIcon({ size = 24, width, height, variant = "mono", ...props }: PerplexityIconProps) {
  return (
    <svg viewBox="0 0 27.64 36" width={width ?? size} height={height ?? size}
      preserveAspectRatio="xMidYMid meet" aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: variant === "original" ? originalArtwork : monoArtwork }}
      {...safeIconProps(props)} />
  );
}
export default PerplexityIcon;
