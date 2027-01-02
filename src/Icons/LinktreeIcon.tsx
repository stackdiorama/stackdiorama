import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface LinktreeIconProps extends IconProps {
  variant?: "mono" | "original";
}

const artwork = "<path fill=\"currentColor\" stroke=\"none\" d=\"m13.73635 5.85251 4.00467-4.11665 2.3248 2.3808-4.20064 4.00466h5.9085v3.30473h-5.9365l4.22865 4.10766-2.3248 2.3338L12.0005 12.099l-5.74052 5.76852-2.3248-2.3248 4.22864-4.10766h-5.9375V8.12132h5.9085L3.93417 4.11666l2.3248-2.3808 4.00468 4.11665V0h3.4727zm-3.4727 10.30614h3.4727V24h-3.4727z\"/>";

export function LinktreeIcon({ size = 24, width, height, variant = "mono", style, ...props }: LinktreeIconProps) {
  const html = variant === "original" ? artwork : artwork
    .replace(/fill="(?!none)[^"]*"/g, 'fill="currentColor"')
    .replace(/fill:(?!none)[^;}]+/g, "fill:currentColor")
    .replace(/stroke="(?!none)[^"]*"/g, 'stroke="currentColor"');
  return (
    <svg viewBox="0 0 24 24" width={width ?? size} height={height ?? size}
      preserveAspectRatio="xMidYMid meet" aria-hidden="true" style={variant === "original" ? { color: "#43E660", ...style } : style}
      dangerouslySetInnerHTML={{ __html: html }} {...safeIconProps(props)} />
  );
}
export default LinktreeIcon;
