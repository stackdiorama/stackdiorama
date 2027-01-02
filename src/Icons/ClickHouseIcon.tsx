import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface ClickHouseIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Official brand artwork path (Simple Icons, viewBox 0 0 24 24).
   Mono renders one currentColor; Original Logo uses the brand color. */
const artwork = "<path fill=\"currentColor\" stroke=\"none\" d=\"M21.333 10H24v4h-2.667ZM16 1.335h2.667v21.33H16Zm-5.333 0h2.666v21.33h-2.666ZM0 22.665V1.335h2.667v21.33zm5.333-21.33H8v21.33H5.333Z\"/>";

export function ClickHouseIcon({ size = 24, width, height, variant = "mono", style, ...props }: ClickHouseIconProps) {
  return (
    <svg viewBox="0 0 24 24" width={width ?? size} height={height ?? size}
      preserveAspectRatio="xMidYMid meet" aria-hidden="true" style={variant === "original" ? { color: "#FFCC01", ...style } : style}
      dangerouslySetInnerHTML={{ __html: artwork }} {...safeIconProps(props)} />
  );
}
export default ClickHouseIcon;
