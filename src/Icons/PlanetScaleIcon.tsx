import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface PlanetScaleIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Official brand artwork path (Simple Icons, viewBox 0 0 24 24).
   Source: https://planetscale.com
   Mono renders one currentColor; Original Logo uses the brand color. */
const artwork = "<path fill=\"currentColor\" stroke=\"none\" d=\"M0 12C0 5.373 5.373 0 12 0c4.873 0 9.067 2.904 10.947 7.077l-15.87 15.87a11.981 11.981 0 0 1-1.935-1.099L14.99 12H12l-8.485 8.485A11.962 11.962 0 0 1 0 12Zm12.004 12L24 12.004C23.998 18.628 18.628 23.998 12.004 24Z\"/>";

export function PlanetScaleIcon({ size = 24, width, height, variant = "mono", style, ...props }: PlanetScaleIconProps) {
  return (
    <svg viewBox="0 0 24 24" width={width ?? size} height={height ?? size}
      preserveAspectRatio="xMidYMid meet" aria-hidden="true" style={variant === "original" ? { color: "#000000", ...style } : style}
      dangerouslySetInnerHTML={{ __html: artwork }} {...safeIconProps(props)} />
  );
}
export default PlanetScaleIcon;
