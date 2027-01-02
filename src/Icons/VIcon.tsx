import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface VIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Official V brand artwork path (Simple Icons, viewBox 0 0 24 24).
   Mono renders one currentColor; Original Logo uses the brand color. */
const artwork = "<path fill=\"currentColor\" stroke=\"none\" d=\"M15.583 23.4965c.0673.1924-.0435.3484-.2472.3484h-6.262c-.4075 0-.8502-.3113-.9881-.6947L.0426.7837C-.105.3925.149.1152.5276.1599l6.393.6158c.4056.0391.8441.383.9787.7675l7.6837 21.9533zM23.4736.1599l-6.393.6159c-.4055.0391-.8436.3832-.9775.7678l-3.8275 10.9895 3.6784 10.5098L23.9586.7837c.1378-.3834-.0795-.663-.485-.6238z\"/>";

export function VIcon({ size = 24, width, height, variant = "mono", style, ...props }: VIconProps) {
  return (
    <svg viewBox="0 0 24 24" width={width ?? size} height={height ?? size}
      preserveAspectRatio="xMidYMid meet" aria-hidden="true" style={variant === "original" ? { color: "#5D87BF", ...style } : style}
      dangerouslySetInnerHTML={{ __html: artwork }} {...safeIconProps(props)} />
  );
}
export default VIcon;
