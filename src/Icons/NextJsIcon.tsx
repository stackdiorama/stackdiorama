import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface NextJsIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Official brand artwork path (Simple Icons, viewBox 0 0 24 24).
   Mono renders one currentColor; Original Logo uses the brand artwork. */
const artwork = "<path fill=\"currentColor\" stroke=\"none\" d=\"M18.665 21.978C16.758 23.255 14.465 24 12 24 5.377 24 0 18.623 0 12S5.377 0 12 0s12 5.377 12 12c0 3.583-1.574 6.801-4.067 9.001L9.219 7.2H7.2v9.596h1.615V9.251l9.85 12.727Zm-3.332-8.533 1.6 2.061V7.2h-1.6v6.245Z\"/>";

export function NextJsIcon({ size = 24, width, height, variant = "mono", style, ...props }: NextJsIconProps) {
  return (
    <svg viewBox="0 0 24 24" width={width ?? size} height={height ?? size}
      preserveAspectRatio="xMidYMid meet" aria-hidden="true" style={variant === "original" ? { color: "#000000", ...style } : style}
      dangerouslySetInnerHTML={{ __html: artwork }} {...safeIconProps(props)} />
  );
}
export default NextJsIcon;
