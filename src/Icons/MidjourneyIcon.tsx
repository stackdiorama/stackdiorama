import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface MidjourneyIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Midjourney sailboat mark.
   Source: https://en.wikipedia.org/wiki/File:Midjourney_logo.svg
   Trademark of its owner; included for identification only, with no
   endorsement implied. Original keeps the real brand colors; Mono
   renders the mark in one currentColor with its gaps preserved. */
const originalArtwork = "<path id=\"stackdiorama-midjourneyicon-waves\" d=\"M-43,680c20,0,50-42,85-48,20,0,35,42,85,48,35,0,50-42,85-42s50,42,85,42,50-42,85-42,50,42,85,42,50-42,85-42,50,42,85,42\" transform=\"translate(52 -106.5)\" fill=\"none\" stroke=\"#000\" stroke-width=\"18px\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path id=\"stackdiorama-midjourneyicon-hull\" d=\"M25.4,638.2,2.5,594.4l590-38c-46.4,42.2-106,76.4-166.3,104.4\" transform=\"translate(52 -106.5)\" fill=\"none\" stroke=\"#000\" stroke-width=\"18px\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path id=\"stackdiorama-midjourneyicon-front_sail\" d=\"M237.4,186.4c100.4,30.7,240.8,179,288.6,338.4-26.2-10.3-45.8-20.8-82.6-11.4C407.8,383.9,344.1,260.2,237.4,186.4Z\" transform=\"translate(52 -106.5)\" fill=\"none\" stroke=\"#000\" stroke-width=\"18px\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path id=\"stackdiorama-midjourneyicon-rear_sail\" d=\"M50.7,115.5c128.6,55,305,208.1,337.4,412-148.3-59.8-261.2-27.9-339.8,20.6C168.2,395.7,114.4,222.4,50.7,115.5Z\" transform=\"translate(52 -106.5)\" fill=\"none\" stroke=\"#000\" stroke-width=\"18px\" stroke-linecap=\"round\" stroke-linejoin=\"round\" />";
const monoArtwork = "<path id=\"stackdiorama-midjourneyicon-waves\" d=\"M-43,680c20,0,50-42,85-48,20,0,35,42,85,48,35,0,50-42,85-42s50,42,85,42,50-42,85-42,50,42,85,42,50-42,85-42,50,42,85,42\" transform=\"translate(52 -106.5)\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"18px\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path id=\"stackdiorama-midjourneyicon-hull\" d=\"M25.4,638.2,2.5,594.4l590-38c-46.4,42.2-106,76.4-166.3,104.4\" transform=\"translate(52 -106.5)\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"18px\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path id=\"stackdiorama-midjourneyicon-front_sail\" d=\"M237.4,186.4c100.4,30.7,240.8,179,288.6,338.4-26.2-10.3-45.8-20.8-82.6-11.4C407.8,383.9,344.1,260.2,237.4,186.4Z\" transform=\"translate(52 -106.5)\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"18px\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path id=\"stackdiorama-midjourneyicon-rear_sail\" d=\"M50.7,115.5c128.6,55,305,208.1,337.4,412-148.3-59.8-261.2-27.9-339.8,20.6C168.2,395.7,114.4,222.4,50.7,115.5Z\" transform=\"translate(52 -106.5)\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"18px\" stroke-linecap=\"round\" stroke-linejoin=\"round\" />";

export function MidjourneyIcon({ size = 24, width, height, variant = "mono", ...props }: MidjourneyIconProps) {
  return (
    <svg viewBox="0.0 0.0 698.0 582.5" width={width ?? size} height={height ?? size}
      preserveAspectRatio="xMidYMid meet" aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: variant === "original" ? originalArtwork : monoArtwork }}
      {...safeIconProps(props)} />
  );
}
export default MidjourneyIcon;
