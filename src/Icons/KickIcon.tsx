import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface KickIconProps extends IconProps {
  variant?: "mono" | "original";
}

const artwork = "<path fill=\"currentColor\" stroke=\"none\" d=\"M1.333 0h8v5.333H12V2.667h2.667V0h8v8H20v2.667h-2.667v2.666H20V16h2.667v8h-8v-2.667H12v-2.666H9.333V24h-8Z\"/>";

export function KickIcon({ size = 24, width, height, variant = "mono", style, ...props }: KickIconProps) {
  const html = variant === "original" ? artwork : artwork
    .replace(/fill="(?!none)[^"]*"/g, 'fill="currentColor"')
    .replace(/fill:(?!none)[^;}]+/g, "fill:currentColor")
    .replace(/stroke="(?!none)[^"]*"/g, 'stroke="currentColor"');
  return (
    <svg viewBox="0 0 24 24" width={width ?? size} height={height ?? size}
      preserveAspectRatio="xMidYMid meet" aria-hidden="true" style={variant === "original" ? { color: "#53FC18", ...style } : style}
      dangerouslySetInnerHTML={{ __html: html }} {...safeIconProps(props)} />
  );
}
export default KickIcon;
