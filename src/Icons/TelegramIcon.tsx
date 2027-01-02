import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface TelegramIconProps extends IconProps {
  variant?: "mono" | "original";
}

const artwork = "<path fill=\"currentColor\" stroke=\"none\" d=\"M11.94 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.06 0zm4.96 7.22c.1 0 .32 .02 .47 .14a.51 .51 0 0 1 .17 .33c.02 .09 .04 .31 .02 .47-.18 1.9-.96 6.5-1.36 8.63-.17 .9-.5 1.2-.82 1.23-.7 .07-1.23-.46-1.9-.9-1.06-.69-1.65-1.12-2.68-1.8-1.19-.78-.42-1.21 .26-1.91 .18-.18 3.25-2.98 3.31-3.23 .01-.03 .01-.15-.06-.21s-.17-.04-.25-.02c-.11 .02-1.79 1.14-5.06 3.35-.48 .33-.91 .49-1.3 .48-.43-.01-1.25-.24-1.86-.44-.75-.24-1.35-.37-1.3-.79 .03-.22 .33-.44 .89-.66 3.5-1.52 5.83-2.53 7-3.01 3.33-1.39 4.03-1.63 4.48-1.64z\"/>";

export function TelegramIcon({ size = 24, width, height, variant = "mono", style, ...props }: TelegramIconProps) {
  const html = variant === "original" ? artwork : artwork
    .replace(/fill="(?!none)[^"]*"/g, 'fill="currentColor"')
    .replace(/fill:(?!none)[^;}]+/g, "fill:currentColor")
    .replace(/stroke="(?!none)[^"]*"/g, 'stroke="currentColor"');
  return (
    <svg viewBox="0 0 24 24" width={width ?? size} height={height ?? size}
      preserveAspectRatio="xMidYMid meet" aria-hidden="true" style={variant === "original" ? { color: "#26A5E4", ...style } : style}
      dangerouslySetInnerHTML={{ __html: html }} {...safeIconProps(props)} />
  );
}
export default TelegramIcon;
