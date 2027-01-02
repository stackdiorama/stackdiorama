import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface SupabaseIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Official Supabase logo artwork (Devicon supabase-original.svg; trademark of Supabase).
   Mono renders one currentColor with artwork segments kept apart by
   opacity or surface gaps; Original Logo uses the brand colors.
   Per-file tree-shakeable. */
const monoArtwork = "<path fill=\"currentColor\" d=\"M53.484 2.128c3.267-4.117 9.905-1.862 9.977 3.396l.508 76.907H12.902c-9.365 0-14.587-10.817-8.764-18.149z\"/>";
const originalArtwork = "<defs><linearGradient id=\"stackdiorama-supabase\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#249361\"/><stop offset=\"1\" stop-color=\"#3ecf8e\"/></linearGradient></defs><path fill=\"url(#stackdiorama-supabase)\" d=\"M53.484 2.128c3.267-4.117 9.905-1.862 9.977 3.396l.508 76.907H12.902c-9.365 0-14.587-10.817-8.764-18.149z\"/>";

export function SupabaseIcon({ size = 24, width, height, variant = "mono", style, ...props }: SupabaseIconProps) {
  return (
    <svg viewBox="0 0 128 128" width={width ?? size} height={height ?? size}
      preserveAspectRatio="xMidYMid meet" aria-hidden="true" style={style}
      dangerouslySetInnerHTML={{ __html: variant === "original" ? originalArtwork : monoArtwork }} {...safeIconProps(props)} />
  );
}

export default SupabaseIcon;
