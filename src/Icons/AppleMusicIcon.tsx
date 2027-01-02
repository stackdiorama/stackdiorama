import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface AppleMusicIconProps extends IconProps {
  variant?: "mono" | "original";
}

const artwork = "<path fill=\"currentColor\" stroke=\"none\" d=\"M23.99 6.12a9.23 9.23 0 0 0-.24-2.19c-.32-1.31-1.06-2.31-2.18-3.04a5.02 5.02 0 0 0-1.88-.73 10.5 10.5 0 0 0-1.56-.15c-.04 0-.08-.01-.12-.01H5.99c-.15 .01-.3 .02-.46 .03-.75 .04-1.49 .12-2.19 .4-1.34 .53-2.3 1.45-2.87 2.78-.19 .45-.29 .93-.36 1.41-.06 .39-.09 .79-.1 1.18 0 .03-.01 .06-.01 .09v12.22c.01 .14 .02 .28 .03 .42 .05 .81 .15 1.62 .5 2.37 .65 1.42 1.74 2.35 3.23 2.8 .42 .13 .86 .19 1.29 .23 .56 .05 1.11 .06 1.67 .06h11.03a12.5 12.5 0 0 0 1.57-.1c.82-.11 1.6-.35 2.29-.81a5.05 5.05 0 0 0 1.88-2.21c.19-.42 .29-.87 .37-1.32 .11-.68 .14-1.36 .14-2.04 0-3.8 0-7.59 0-11.39zm-6.42 3.99v5.71c0 .42-.06 .83-.24 1.21-.29 .59-.76 .96-1.39 1.14-.35 .1-.71 .16-1.07 .17-.95 .04-1.77-.6-1.94-1.54a1.88 1.88 0 0 1 1.04-2.02c.32-.16 .67-.25 1.02-.32 .38-.08 .76-.15 1.13-.24 .27-.06 .46-.23 .51-.52a.9 .9 0 0 0 .02-.19c0-1.81 0-3.63 0-5.44a.72 .72 0 0 0-.03-.18c-.04-.15-.15-.24-.3-.23-.16 .01-.32 .04-.47 .07-.76 .15-1.52 .3-2.28 .46l-2.33 .47-1.37 .28c-.02 0-.03 .01-.05 .01-.28 .08-.38 .2-.39 .49 0 .04 0 .09 0 .13 0 2.6 0 5.2 0 7.8 0 .42-.05 .84-.21 1.23-.28 .64-.77 1.04-1.43 1.23-.35 .1-.71 .16-1.07 .17-.96 .04-1.75-.6-1.92-1.54-.14-.81 .23-1.69 1.15-2.08 .36-.15 .73-.23 1.11-.31 .29-.06 .57-.12 .86-.18 .38-.08 .58-.32 .6-.71v-.15c0-2.96 0-5.92 0-8.88 0-.12 .01-.25 .04-.37 .07-.28 .27-.45 .55-.52 .26-.07 .52-.11 .77-.17 .73-.15 1.47-.3 2.2-.44l2.27-.46c.67-.13 1.34-.27 2.01-.4 .22-.04 .44-.09 .66-.11 .31-.03 .52 .17 .55 .48 .01 .07 .01 .15 .01 .22 0 1.91 0 3.82 0 5.73z\"/>";

export function AppleMusicIcon({ size = 24, width, height, variant = "mono", style, ...props }: AppleMusicIconProps) {
  const html = variant === "original" ? artwork : artwork
    .replace(/fill="(?!none)[^"]*"/g, 'fill="currentColor"')
    .replace(/fill:(?!none)[^;}]+/g, "fill:currentColor")
    .replace(/stroke="(?!none)[^"]*"/g, 'stroke="currentColor"');
  return (
    <svg viewBox="0 0 24 24" width={width ?? size} height={height ?? size}
      preserveAspectRatio="xMidYMid meet" aria-hidden="true" style={variant === "original" ? { color: "#FA243C", ...style } : style}
      dangerouslySetInnerHTML={{ __html: html }} {...safeIconProps(props)} />
  );
}
export default AppleMusicIcon;
