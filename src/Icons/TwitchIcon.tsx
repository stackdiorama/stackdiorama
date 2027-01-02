import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface TwitchIconProps extends IconProps {
  variant?: "mono" | "original";
}

const artwork = "<path fill=\"currentColor\" stroke=\"none\" d=\"M11.57 4.71h1.72v5.14H11.57zm4.71 0H18v5.14h-1.71zM6 0L1.71 4.29v15.43h5.14V24l4.29-4.29h3.43L22.29 12V0zm14.57 11.14l-3.43 3.43h-3.43l-3 3v-3H6.86V1.71h13.71Z\"/>";

export function TwitchIcon({ size = 24, width, height, variant = "mono", style, ...props }: TwitchIconProps) {
  const html = variant === "original" ? artwork : artwork
    .replace(/fill="(?!none)[^"]*"/g, 'fill="currentColor"')
    .replace(/fill:(?!none)[^;}]+/g, "fill:currentColor")
    .replace(/stroke="(?!none)[^"]*"/g, 'stroke="currentColor"');
  return (
    <svg viewBox="0 0 24 24" width={width ?? size} height={height ?? size}
      preserveAspectRatio="xMidYMid meet" aria-hidden="true" style={variant === "original" ? { color: "#9146FF", ...style } : style}
      dangerouslySetInnerHTML={{ __html: html }} {...safeIconProps(props)} />
  );
}
export default TwitchIcon;
