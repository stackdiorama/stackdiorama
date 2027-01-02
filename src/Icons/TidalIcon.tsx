import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface TidalIconProps extends IconProps {
  variant?: "mono" | "original";
}

const artwork = "<path fill=\"currentColor\" stroke=\"none\" d=\"M12.01 3.99L8.01 8 4 3.99 0 8 4 12l4-4L12.01 12l-4 4 4 4 4-4L12.01 12l4-4-4-4zM16.04 8l3.98-3.98L24 8l-3.98 3.98z\"/>";

export function TidalIcon({ size = 24, width, height, variant = "mono", style, ...props }: TidalIconProps) {
  const html = variant === "original" ? artwork : artwork
    .replace(/fill="(?!none)[^"]*"/g, 'fill="currentColor"')
    .replace(/fill:(?!none)[^;}]+/g, "fill:currentColor")
    .replace(/stroke="(?!none)[^"]*"/g, 'stroke="currentColor"');
  return (
    <svg viewBox="0 0 24 24" width={width ?? size} height={height ?? size}
      preserveAspectRatio="xMidYMid meet" aria-hidden="true" style={variant === "original" ? { color: "#000000", ...style } : style}
      dangerouslySetInnerHTML={{ __html: html }} {...safeIconProps(props)} />
  );
}
export default TidalIcon;
