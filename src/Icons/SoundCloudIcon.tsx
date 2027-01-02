import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface SoundCloudIconProps extends IconProps {
  variant?: "mono" | "original";
}

const artwork = "<path fill=\"currentColor\" stroke=\"none\" d=\"M24 14.16c-.05 1.8-1.61 3.17-3.4 3.17h-8.18a.68 .68 0 0 1-.68-.68V7.86a.75 .75 0 0 1 .45-.72s.75-.51 2.33-.51a5.36 5.36 0 0 1 2.76 .76 5.43 5.43 0 0 1 2.57 3.54c.28-.08 .57-.12 .87-.12 .88 0 1.73 .36 2.35 .99s.95 1.49 .92 2.37ZM10.72 8.42c.25 2.98 .43 5.7 0 8.67a.26 .26 0 0 1-.53 0c-.4-2.95-.22-5.72 0-8.67a.26 .26 0 0 1 .53 0ZM9.07 9.45c.28 2.66 .37 4.99-.01 7.66a.28 .28 0 0 1-.55 0c-.33-2.63-.26-5.02 0-7.66a.28 .28 0 0 1 .56 0Zm-1.66-.26c.27 2.73 .39 5.17 0 7.9a.27 .27 0 0 1-.53 0c-.38-2.69-.26-5.21 0-7.9a.27 .27 0 0 1 .53 0Zm-1.65 .77a26.11 26.11 0 0 1-.01 7.15 .27 .27 0 0 1-.54 0 27.95 27.95 0 0 1 0-7.15 .28 .28 0 0 1 .55 0Zm-1.67 1.77c.42 1.86 .23 3.5-.03 5.39a.26 .26 0 0 1-.51 0c-.21-1.86-.4-3.55 0-5.39a.27 .27 0 0 1 .54 0Zm-1.66-.27c.39 1.9 .26 3.51-.01 5.41-.03 .28-.51 .28-.54 0-.24-1.88-.35-3.54-.01-5.41a.28 .28 0 0 1 .56 0Zm-1.67 .91c.4 1.27 .26 2.29-.03 3.57a.26 .26 0 0 1-.51 0c-.24-1.26-.35-2.31-.02-3.57a.28 .28 0 0 1 .56 0Z\"/>";

export function SoundCloudIcon({ size = 24, width, height, variant = "mono", style, ...props }: SoundCloudIconProps) {
  const html = variant === "original" ? artwork : artwork
    .replace(/fill="(?!none)[^"]*"/g, 'fill="currentColor"')
    .replace(/fill:(?!none)[^;}]+/g, "fill:currentColor")
    .replace(/stroke="(?!none)[^"]*"/g, 'stroke="currentColor"');
  return (
    <svg viewBox="0 0 24 24" width={width ?? size} height={height ?? size}
      preserveAspectRatio="xMidYMid meet" aria-hidden="true" style={variant === "original" ? { color: "#FF5500", ...style } : style}
      dangerouslySetInnerHTML={{ __html: html }} {...safeIconProps(props)} />
  );
}
export default SoundCloudIcon;
