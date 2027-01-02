import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface InstagramIconProps extends IconProps {
  variant?: "mono" | "original";
}

const artwork = "<defs><linearGradient id=\"stackdiorama-instagram-a\" x1=\"2\" y1=\"22\" x2=\"22\" y2=\"2\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#FEDA75\"/><stop offset=\".35\" stop-color=\"#FA7E1E\"/><stop offset=\".6\" stop-color=\"#D62976\"/><stop offset=\".85\" stop-color=\"#962FBF\"/><stop offset=\"1\" stop-color=\"#4F5BD5\"/></linearGradient></defs><path fill=\"url(#stackdiorama-instagram-a)\" stroke=\"none\" d=\"M7.03 .08c-1.28 .06-2.15 .26-2.91 .56-.79 .31-1.46 .72-2.12 1.39-.67 .67-1.07 1.34-1.38 2.13-.3 .76-.5 1.64-.55 2.91-.06 1.28-.07 1.69-.06 4.95 .01 3.26 .02 3.67 .08 4.95 .06 1.28 .26 2.15 .56 2.91 .31 .79 .72 1.46 1.39 2.12 .67 .67 1.34 1.07 2.13 1.38 .76 .29 1.64 .5 2.91 .55 1.28 .06 1.69 .07 4.95 .06 3.26-.01 3.67-.02 4.95-.08 1.28-.06 2.15-.27 2.91-.56 .79-.31 1.46-.72 2.12-1.39 .67-.67 1.07-1.34 1.38-2.13 .3-.76 .5-1.64 .55-2.91 .06-1.28 .07-1.69 .06-4.95-.01-3.26-.02-3.67-.08-4.95-.06-1.28-.26-2.15-.56-2.91-.31-.79-.72-1.46-1.39-2.12C21.3 1.33 20.63 .92 19.84 .62 19.07 .32 18.2 .12 16.92 .06 15.65 .01 15.24-.01 11.98 0 8.72 .01 8.31 .02 7.03 .08m.14 21.69c-1.17-.05-1.81-.25-2.23-.41-.56-.22-.96-.48-1.38-.9-.42-.42-.68-.82-.9-1.38-.16-.42-.36-1.06-.42-2.23-.06-1.26-.07-1.64-.08-4.85-.01-3.2 .01-3.58 .06-4.85 .05-1.17 .25-1.8 .41-2.23 .22-.56 .48-.96 .9-1.38 .42-.42 .82-.68 1.38-.9 .42-.17 1.06-.36 2.23-.42 1.27-.06 1.64-.07 4.85-.08 3.2-.01 3.58 .01 4.85 .06 1.17 .05 1.81 .24 2.23 .41 .56 .22 .96 .48 1.38 .9 .42 .42 .68 .82 .9 1.38 .17 .42 .36 1.06 .42 2.23 .06 1.27 .07 1.65 .08 4.85 .01 3.2-.01 3.58-.06 4.85-.05 1.17-.24 1.81-.41 2.23-.22 .56-.48 .96-.9 1.38-.42 .42-.82 .68-1.38 .9-.42 .16-1.06 .36-2.23 .42-1.27 .06-1.64 .07-4.85 .08-3.2 .01-3.58-.01-4.85-.06M16.95 5.59A1.44 1.44 0 1 0 18.39 4.14a1.44 1.44 0 0 0-1.44 1.44M5.84 12.01c.01 3.4 2.77 6.16 6.17 6.15 3.4-.01 6.16-2.77 6.15-6.17-.01-3.4-2.77-6.16-6.17-6.15-3.4 .01-6.16 2.77-6.15 6.17M8 12.01a4 4 0 1 1 4.01 3.99A4 4 0 0 1 8 12.01\"/>";

export function InstagramIcon({ size = 24, width, height, variant = "mono", style, ...props }: InstagramIconProps) {
  const html = variant === "original" ? artwork : artwork.replace(/<defs>[\s\S]*?<\/defs>/, "")
    .replace(/fill="(?!none)[^"]*"/g, 'fill="currentColor"')
    .replace(/fill:(?!none)[^;}]+/g, "fill:currentColor")
    .replace(/stroke="(?!none)[^"]*"/g, 'stroke="currentColor"');
  return (
    <svg viewBox="0 0 24 24" width={width ?? size} height={height ?? size}
      preserveAspectRatio="xMidYMid meet" aria-hidden="true" style={style}
      dangerouslySetInnerHTML={{ __html: html }} {...safeIconProps(props)} />
  );
}
export default InstagramIcon;
