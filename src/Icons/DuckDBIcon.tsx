import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface DuckDBIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Official brand artwork path (Simple Icons, viewBox 0 0 24 24).
   Source: https://duckdb.org
   Mono renders one currentColor; Original Logo uses the brand color. */
const artwork = "<path fill=\"currentColor\" stroke=\"none\" d=\"M12 0C5.363 0 0 5.363 0 12s5.363 12 12 12 12-5.363 12-12S18.637 0 12 0zM9.502 7.03a4.974 4.974 0 0 1 4.97 4.97 4.974 4.974 0 0 1-4.97 4.97A4.974 4.974 0 0 1 4.532 12a4.974 4.974 0 0 1 4.97-4.97zm6.563 3.183h2.351c.98 0 1.787.782 1.787 1.762s-.807 1.789-1.787 1.789h-2.351v-3.551z\"/>";

export function DuckDBIcon({ size = 24, width, height, variant = "mono", style, ...props }: DuckDBIconProps) {
  return (
    <svg viewBox="0 0 24 24" width={width ?? size} height={height ?? size}
      preserveAspectRatio="xMidYMid meet" aria-hidden="true" style={variant === "original" ? { color: "#FFF000", ...style } : style}
      dangerouslySetInnerHTML={{ __html: artwork }} {...safeIconProps(props)} />
  );
}
export default DuckDBIcon;
