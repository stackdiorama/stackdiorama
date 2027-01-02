import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface OvhIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Official OVHcloud brand artwork path (Simple Icons, viewBox 0 0 24 24).
   Mono renders one currentColor; Original Logo uses the brand color. */
const artwork = "<path fill=\"currentColor\" stroke=\"none\" d=\"M19.881 10.095l2.563-4.45C23.434 7.389 24 9.404 24 11.555c0 2.88-1.017 5.523-2.71 7.594h-6.62l2.04-3.541h-2.696l3.176-5.513h2.691zm-2.32-5.243L9.333 19.14l.003.009H2.709C1.014 17.077 0 14.435 0 11.555c0-2.152.57-4.17 1.561-5.918L5.855 13.1 10.6 4.852h6.961z\"/>";

export function OvhIcon({ size = 24, width, height, variant = "mono", style, ...props }: OvhIconProps) {
  return (
    <svg viewBox="0 0 24 24" width={width ?? size} height={height ?? size}
      preserveAspectRatio="xMidYMid meet" aria-hidden="true" style={variant === "original" ? { color: "#123F6D", ...style } : style}
      dangerouslySetInnerHTML={{ __html: artwork }} {...safeIconProps(props)} />
  );
}
export const OVHcloudIcon = OvhIcon;
export type OVHcloudIconProps = OvhIconProps;
export default OvhIcon;
