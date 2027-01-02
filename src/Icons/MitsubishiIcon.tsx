import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";
import { paymentMono } from "./PaymentMono";

export interface MitsubishiIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Official Mitsubishi artwork: Wikimedia Commons file "Mitsubishi logo.svg"
   (public domain text logo; the Mitsubishi trademark remains with
   its owner). Source: https://commons.wikimedia.org/wiki/File:Mitsubishi_logo.svg
   Original keeps the real brand colors and the wide aspect ratio with a
   tight viewBox. Mono keeps the same geometry in one currentColor, with
   white details knocked out to the surface. */
const artwork = "<path fill=\"#e60012\" d=\"m112.45 0 38.42 65.13-38.42 65.12L74.03 65.6Zm0 130.25h74.96l37.49 63.72h-74.97zm0 0H37.48L0 193.97h74.97z\"/>";

export function MitsubishiIcon({ size = 24, width, height, variant = "mono", style, ...props }: MitsubishiIconProps) {
  const html = variant === "original" ? artwork : paymentMono(artwork);
  return (
    <svg viewBox="-1.349 -1.433 227.599 196.835" width={width ?? (typeof size === "number" ? size * 1.156 : size)} height={height ?? size}
      preserveAspectRatio="xMidYMid meet" aria-hidden="true" fill="currentColor"
      style={{ color: variant === "original" ? "#000000" : undefined, ...style }}
      dangerouslySetInnerHTML={{ __html: html }} {...safeIconProps(props)} />
  );
}
export default MitsubishiIcon;
