import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface GroqIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Groq bolt on the official orange tile.
   Source: https://groq.com/favicon.svg
   Trademark of its owner; included for identification only, with no
   endorsement implied. Original keeps the real brand colors; Mono
   renders the mark in one currentColor with its gaps preserved. */
const originalArtwork = "<defs><clipPath id=\"stackdiorama-groqicon-a\"><path fill=\"#fff\" d=\"M.54.39h32v32h-32z\" /></clipPath></defs><g clip-path=\"url(#stackdiorama-groqicon-a)\"><path fill=\"#F43E01\" d=\"M.54.39h32v32h-32z\" /><path fill=\"#fff\" d=\"m18.445 4.406-9.468 13.74 7.341.665-1.69 9.578 9.469-13.74-7.342-.664 1.69-9.579Z\" /></g>";
const monoArtwork = "<defs><clipPath id=\"stackdiorama-groqicon-a\"><path fill=\"#fff\" d=\"M.54.39h32v32h-32z\" /></clipPath></defs><defs><mask id=\"stackdiorama-groqicon-mono-mask\" maskUnits=\"userSpaceOnUse\" x=\"0.0\" y=\"0.0\" width=\"33.0\" height=\"33.0\"><rect x=\"0.0\" y=\"0.0\" width=\"33.0\" height=\"33.0\" fill=\"#ffffff\"/><path fill=\"#000000\" d=\"m18.445 4.406-9.468 13.74 7.341.665-1.69 9.578 9.469-13.74-7.342-.664 1.69-9.579Z\" /></mask></defs><g mask=\"url(#stackdiorama-groqicon-mono-mask)\"><g clip-path=\"url(#stackdiorama-groqicon-a)\"><path fill=\"currentColor\" d=\"M.54.39h32v32h-32z\" /></g></g>";

export function GroqIcon({ size = 24, width, height, variant = "mono", ...props }: GroqIconProps) {
  return (
    <svg viewBox="0 0 33 33" width={width ?? size} height={height ?? size}
      preserveAspectRatio="xMidYMid meet" aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: variant === "original" ? originalArtwork : monoArtwork }}
      {...safeIconProps(props)} />
  );
}
export default GroqIcon;
