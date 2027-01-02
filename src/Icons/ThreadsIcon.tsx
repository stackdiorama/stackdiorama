import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface ThreadsIconProps extends IconProps {
  variant?: "mono" | "original";
}

const artwork = "<path fill=\"currentColor\" stroke=\"none\" d=\"M18.26 11.1c-.03-3.49-1.92-5.59-5.11-5.59-2.13 0-3.92 .96-4.86 2.5l2.06 1.44c.54-.84 1.27-1.54 2.63-1.54 1.53 0 2.32 .85 2.54 2.43a15 15 0 0 0-2.24-.17c-4.12 0-6.07 1.87-6.07 4.34s1.94 3.99 4.8 3.99c3.14 0 5.01-2.12 5.78-4.74 .8 .36 1.35 1.2 1.35 2.47 0 3.39-3.91 5.23-7.22 5.23-4.88 0-8.08-3.21-8.08-8.42 0-6.39 4.22-10.49 9.9-10.49 3.81 0 5.69 1.67 6.97 3.91l2.11-1.48C21.44 2.08 18.33 0 13.66 0 6.23 0 1.17 5.28 1.17 12.93c0 7 4.95 11.07 10.86 11.07 4.88 0 9.81-2.85 9.81-7.72 0-2.54-1.46-4.23-3.57-5.19m-6.33 4.86c-1.08 0-2.03-.51-2.03-1.45 0-1.48 1.82-1.93 3.61-1.93 .68 0 1.34 .04 1.93 .17-.42 1.93-1.67 3.21-3.51 3.21Z\"/>";

export function ThreadsIcon({ size = 24, width, height, variant = "mono", style, ...props }: ThreadsIconProps) {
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
export default ThreadsIcon;
