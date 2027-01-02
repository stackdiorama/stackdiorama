import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface MistralIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Mistral pixel mark from the official site header.
   Source: https://mistral.ai
   Trademark of its owner; included for identification only, with no
   endorsement implied. Original keeps the real brand colors; Mono
   renders the mark in one currentColor with its gaps preserved. */
const originalArtwork = "<path d=\"M6 0H3V3H6V0Z\" fill=\"#FFAF01\" /><path d=\"M6 9H3V12H6V9Z\" fill=\"#E61300\" /><path d=\"M9 12H0V15H9V12Z\" fill=\"#C4001D\" /><path d=\"M9 3H3V6H9V3Z\" fill=\"#FF8204\" /><path d=\"M12 9H9V12H12V9Z\" fill=\"#E61300\" /><path d=\"M18 6H3V9H18V6Z\" fill=\"#FA500F\" /><path d=\"M18 3H12V6H18V3Z\" fill=\"#FF8204\" /><path d=\"M18 0H15V3H18V0Z\" fill=\"#FFAF01\" /><path d=\"M18 9H15V12H18V9Z\" fill=\"#E61300\" /><path d=\"M21 12H12V15H21V12Z\" fill=\"#C4001D\" />";
const monoArtwork = "<path d=\"M6 0H3V3H6V0Z\" fill=\"currentColor\" /><path d=\"M6 9H3V12H6V9Z\" fill=\"currentColor\" /><path d=\"M9 12H0V15H9V12Z\" fill=\"currentColor\" /><path d=\"M9 3H3V6H9V3Z\" fill=\"currentColor\" /><path d=\"M12 9H9V12H12V9Z\" fill=\"currentColor\" /><path d=\"M18 6H3V9H18V6Z\" fill=\"currentColor\" /><path d=\"M18 3H12V6H18V3Z\" fill=\"currentColor\" /><path d=\"M18 0H15V3H18V0Z\" fill=\"currentColor\" /><path d=\"M18 9H15V12H18V9Z\" fill=\"currentColor\" /><path d=\"M21 12H12V15H21V12Z\" fill=\"currentColor\" />";

export function MistralIcon({ size = 24, width, height, variant = "mono", ...props }: MistralIconProps) {
  return (
    <svg viewBox="0 0 21 15" width={width ?? size} height={height ?? size}
      preserveAspectRatio="xMidYMid meet" aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: variant === "original" ? originalArtwork : monoArtwork }}
      {...safeIconProps(props)} />
  );
}
export default MistralIcon;
