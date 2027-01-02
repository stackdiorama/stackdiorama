import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface MessageIconProps extends IconProps {
  variant?: "mono" | "original";
}

const artwork = "<path d=\"M21 12a8 8 0 0 1-8 8H4l2.3-2.9A8 8 0 1 1 21 12Z\"/>";

export function MessageIcon({ size = 24, width, height, variant = "mono", style, ...props }: MessageIconProps) {
  const html = variant === "original" ? artwork : artwork
    .replace(/fill="(?!none)[^"]*"/g, 'fill="currentColor"')
    .replace(/fill:(?!none)[^;}]+/g, "fill:currentColor")
    .replace(/stroke="(?!none)[^"]*"/g, 'stroke="currentColor"');
  return (
    <svg viewBox="0 0 24 24" width={width ?? size} height={height ?? size}
      preserveAspectRatio="xMidYMid meet" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={style}
      dangerouslySetInnerHTML={{ __html: html }} {...safeIconProps(props)} />
  );
}
export default MessageIcon;
