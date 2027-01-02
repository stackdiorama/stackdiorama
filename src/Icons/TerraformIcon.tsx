import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface TerraformIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Official Terraform brand artwork path (Simple Icons, viewBox 0 0 24 24).
   Mono renders one currentColor; Original Logo uses the brand color. */
const artwork = "<path fill=\"currentColor\" stroke=\"none\" d=\"M1.44 0v7.575l6.561 3.79V3.787zm21.12 4.227l-6.561 3.791v7.574l6.56-3.787zM8.72 4.23v7.575l6.561 3.787V8.018zm0 8.405v7.575L15.28 24v-7.578z\"/>";

export function TerraformIcon({ size = 24, width, height, variant = "mono", style, ...props }: TerraformIconProps) {
  return (
    <svg viewBox="0 0 24 24" width={width ?? size} height={height ?? size}
      preserveAspectRatio="xMidYMid meet" aria-hidden="true" style={variant === "original" ? { color: "#844FBA", ...style } : style}
      dangerouslySetInnerHTML={{ __html: artwork }} {...safeIconProps(props)} />
  );
}
export default TerraformIcon;
