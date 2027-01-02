import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface VueIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Official Vue two-tone logo (green outer V, dark inner V); mono is the single-color glyph.
   Mono renders one currentColor; Original Logo uses the brand artwork. */
const monoArtwork = "<path fill=\"currentColor\" stroke=\"none\" d=\"M24,1.61H14.06L12,5.16,9.94,1.61H0L12,22.39ZM12,14.08,5.16,2.23H9.59L12,6.41l2.41-4.18h4.43Z\"/>";
const originalArtwork = "<path fill=\"#41B883\" stroke=\"none\" d=\"M24 1.61H14.06L12 5.16 9.94 1.61H0L12 22.39Z\"/><path fill=\"#34495E\" stroke=\"none\" d=\"M12 14.08 5.16 2.23h4.43L12 6.41l2.41-4.18h4.43Z\"/>";

export function VueIcon({ size = 24, width, height, variant = "mono", style, ...props }: VueIconProps) {
  return (
    <svg viewBox="0 0 24 24" width={width ?? size} height={height ?? size}
      preserveAspectRatio="xMidYMid meet" aria-hidden="true" style={style}
      dangerouslySetInnerHTML={{ __html: variant === "original" ? originalArtwork : monoArtwork }} {...safeIconProps(props)} />
  );
}
export default VueIcon;
