import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface AccentureIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Official Accenture brand artwork path (Simple Icons, viewBox 0 0 24 24).
   Mono renders one currentColor; Original Logo uses the brand color. */
const artwork = "<path fill=\"currentColor\" stroke=\"none\" d=\"m.66 16.95 13.242-4.926L.66 6.852V0l22.68 9.132v5.682L.66 24Z\"/>";

export function AccentureIcon({ size = 24, width, height, variant = "mono", style, ...props }: AccentureIconProps) {
  return (
    <svg viewBox="0 0 24 24" width={width ?? size} height={height ?? size}
      preserveAspectRatio="xMidYMid meet" aria-hidden="true" style={variant === "original" ? { color: "#A100FF", ...style } : style}
      dangerouslySetInnerHTML={{ __html: artwork }} {...safeIconProps(props)} />
  );
}
export default AccentureIcon;
