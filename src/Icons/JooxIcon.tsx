import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface JooxIconProps extends IconProps {
  variant?: "mono" | "original";
}

const artwork = "<path fill=\"currentColor\" stroke=\"none\" fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M11.44 2.01c-8.2 .77-9.26 8.12-9.26 8.12a10.02 10.02 0 0 0 15.6 10.05l2.92 .52-.52-2.9c2.25-3.04 1.78-6.79 1.78-6.79a10 10 0 0 0-10.52-9Zm1.21 4.83c2 .27 3.74 1.7 4.33 3.65a5.26 5.26 0 0 1-3.33 6.45 5.17 5.17 0 0 1-6.82-4.95c0-3.2 2.77-5.54 5.82-5.15Zm-1 3.78a1.43 1.43 0 0 0 .7 2.77 1.46 1.46 0 0 0 1.07-1.58 1.44 1.44 0 0 0-1.78-1.2Z\"/>";

export function JooxIcon({ size = 24, width, height, variant = "mono", style, ...props }: JooxIconProps) {
  const html = variant === "original" ? artwork : artwork
    .replace(/fill="(?!none)[^"]*"/g, 'fill="currentColor"')
    .replace(/fill:(?!none)[^;}]+/g, "fill:currentColor")
    .replace(/stroke="(?!none)[^"]*"/g, 'stroke="currentColor"');
  return (
    <svg viewBox="0 0 24 24" width={width ?? size} height={height ?? size}
      preserveAspectRatio="xMidYMid meet" aria-hidden="true" style={variant === "original" ? { color: "#00B14F", ...style } : style}
      dangerouslySetInnerHTML={{ __html: html }} {...safeIconProps(props)} />
  );
}
export default JooxIcon;
