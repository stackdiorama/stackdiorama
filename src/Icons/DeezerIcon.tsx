import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface DeezerIconProps extends IconProps {
  variant?: "mono" | "original";
}

const artwork = "<path fill=\"currentColor\" stroke=\"none\" d=\"M.69 10.02c.38 0 .69-1.26 .69-2.81 0-1.55-.31-2.81-.69-2.81C.31 4.41 0 5.67 0 7.22s.31 2.81 .69 2.81ZM21.04 1.56c-.36 0-.68 .81-.91 2.1C19.77 1.45 19.18 0 18.53 0c-.78 0-1.46 2.04-1.78 5-.31-2.16-.79-3.54-1.32-3.54-.74 0-1.39 2.7-1.62 6.47-.44-1.93-1.08-3.15-1.79-3.15s-1.35 1.21-1.79 3.15c-.24-3.76-.87-6.46-1.63-6.46-.54 0-1.01 1.38-1.32 3.54C6.94 2.04 6.26 0 5.47 0c-.66 0-1.25 1.45-1.6 3.67-.22-1.29-.55-2.1-.91-2.1-.68 0-1.22 2.81-1.22 6.27 0 3.47 .55 6.27 1.22 6.27 .28 0 .54-.48 .74-1.27 .32 2.93 1 4.94 1.78 4.94 .61 0 1.14-1.2 1.51-3.11 .25 3.62 .88 6.2 1.6 6.2 .46 0 .88-1.02 1.19-2.68C10.14 21.6 11 24 12 24c1 0 1.86-2.4 2.23-5.82 .31 1.65 .73 2.68 1.19 2.68 .73 0 1.35-2.57 1.6-6.2 .36 1.91 .9 3.11 1.51 3.11 .78 0 1.46-2.01 1.77-4.94 .21 .8 .46 1.27 .74 1.27 .68 0 1.22-2.81 1.22-6.27-.01-3.46-.55-6.27-1.23-6.27ZM23.31 10.02c.38 0 .69-1.26 .69-2.81 0-1.55-.31-2.81-.69-2.81-.38 0-.69 1.26-.69 2.81s.31 2.81 .69 2.81Z\"/>";

export function DeezerIcon({ size = 24, width, height, variant = "mono", style, ...props }: DeezerIconProps) {
  const html = variant === "original" ? artwork : artwork
    .replace(/fill="(?!none)[^"]*"/g, 'fill="currentColor"')
    .replace(/fill:(?!none)[^;}]+/g, "fill:currentColor")
    .replace(/stroke="(?!none)[^"]*"/g, 'stroke="currentColor"');
  return (
    <svg viewBox="0 0 24 24" width={width ?? size} height={height ?? size}
      preserveAspectRatio="xMidYMid meet" aria-hidden="true" style={variant === "original" ? { color: "#A238FF", ...style } : style}
      dangerouslySetInnerHTML={{ __html: html }} {...safeIconProps(props)} />
  );
}
export default DeezerIcon;
