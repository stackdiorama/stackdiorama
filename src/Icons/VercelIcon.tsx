import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface VercelIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Official Vercel logo artwork (Devicon vercel-original.svg, scaled
   from the 128 box to the 24 box); Mono renders one currentColor with the
   artwork segments kept apart by opacity, Original Logo uses the brand
   colors. Square 1:1, per-file tree-shakeable. */
const monoArtwork = "<g transform=\"scale(0.1875)\"><path fill=\"currentColor\" d=\"M64.002 8.576 128 119.424H0Zm0 0\"/></g>";
const originalArtwork = "<g transform=\"scale(0.1875)\"><path fill=\"#000\" d=\"M64.002 8.576 128 119.424H0Zm0 0\"/></g>";

export function VercelIcon({ size = 24, width, height, variant = "mono", style, ...props }: VercelIconProps) {
  return (
    <svg viewBox="0 0 24 24" width={width ?? size} height={height ?? size}
      preserveAspectRatio="xMidYMid meet" aria-hidden="true" style={style}
      dangerouslySetInnerHTML={{ __html: variant === "original" ? originalArtwork : monoArtwork }} {...safeIconProps(props)} />
  );
}
export default VercelIcon;
