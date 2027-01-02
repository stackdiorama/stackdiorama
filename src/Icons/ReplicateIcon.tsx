import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface ReplicateIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Replicate glyph from the official site header, in black.
   Source: https://replicate.com
   Trademark of its owner; included for identification only, with no
   endorsement implied. Original keeps the real brand colors; Mono
   renders the mark in one currentColor with its gaps preserved. */
const originalArtwork = "<g><polygon points=\"1000,427.6 1000,540.6 603.4,540.6 603.4,1000 477,1000 477,427.6\" fill=\"#000000\" /><polygon points=\"1000,213.8 1000,327 364.8,327 364.8,1000 238.4,1000 238.4,213.8\" fill=\"#000000\" /><polygon points=\"1000,0 1000,113.2 126.4,113.2 126.4,1000 0,1000 0,0\" fill=\"#000000\" /></g>";
const monoArtwork = "<g><polygon points=\"1000,427.6 1000,540.6 603.4,540.6 603.4,1000 477,1000 477,427.6\" fill=\"currentColor\" /><polygon points=\"1000,213.8 1000,327 364.8,327 364.8,1000 238.4,1000 238.4,213.8\" fill=\"currentColor\" /><polygon points=\"1000,0 1000,113.2 126.4,113.2 126.4,1000 0,1000 0,0\" fill=\"currentColor\" /></g>";

export function ReplicateIcon({ size = 24, width, height, variant = "mono", ...props }: ReplicateIconProps) {
  return (
    <svg viewBox="0 0 1000 1000" width={width ?? size} height={height ?? size}
      preserveAspectRatio="xMidYMid meet" aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: variant === "original" ? originalArtwork : monoArtwork }}
      {...safeIconProps(props)} />
  );
}
export default ReplicateIcon;
