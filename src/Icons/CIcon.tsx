import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface CIconProps extends IconProps {
  variant?: "mono" | "original";
}

const originalArtwork = "<g transform=\"scale(0.1875)\" fill=\"#000\"><path fill=\"#a9bacd\" d=\"M125 50c-4-32-24-50-62-50C29 0 3 24 3 64c0 39 24 64 64 64 32 0 55-19 58-50H87c-2 11-8 20-20 20-21 0-24-16-24-33 0-23 8-35 22-35 13 0 20 7 22 20z\" /></g>";
const monoArtwork = "<g transform=\"scale(0.1875)\" fill=\"currentColor\"><path fill=\"currentColor\" fill-opacity=\"0.75\" d=\"M125 50c-4-32-24-50-62-50C29 0 3 24 3 64c0 39 24 64 64 64 32 0 55-19 58-50H87c-2 11-8 20-20 20-21 0-24-16-24-33 0-23 8-35 22-35 13 0 20 7 22 20z\" /></g>";

export function CIcon({ size = 24, width, height, variant = "mono", ...props }: CIconProps) {
  return (
    <svg viewBox="0 0 24 24" width={width ?? size} height={height ?? size}
      preserveAspectRatio="xMidYMid meet" aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: variant === "original" ? originalArtwork : monoArtwork }} {...safeIconProps(props)} />
  );
}
export default CIcon;
