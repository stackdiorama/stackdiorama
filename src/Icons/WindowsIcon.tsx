import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface WindowsIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Official Windows logo artwork (Wikimedia Commons, Windows logo - 2021), scaled to viewBox 0 0 24 24.
   Mono renders one currentColor; Original Logo uses the brand color. */
const artwork = "<path fill=\"currentColor\" stroke=\"none\" d=\"M0 0h11.378v11.374H0zM12.623 0H24v11.374H12.623zM0 12.623h11.378V24H0zM12.623 12.623H24V24H12.623z\"/>";

export function WindowsIcon({ size = 24, width, height, variant = "mono", style, ...props }: WindowsIconProps) {
  return (
    <svg viewBox="0 0 24 24" width={width ?? size} height={height ?? size}
      preserveAspectRatio="xMidYMid meet" aria-hidden="true" style={variant === "original" ? { color: "#0078D4", ...style } : style}
      dangerouslySetInnerHTML={{ __html: artwork }} {...safeIconProps(props)} />
  );
}
export default WindowsIcon;
