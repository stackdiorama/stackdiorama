import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";
import { paymentMono } from "./PaymentMono";

export interface RazorpayIconProps extends IconProps {
  variant?: "mono" | "original";
}

const artwork = "<path fill=\"currentColor\" stroke=\"none\" d=\"M22.436 0l-11.91 7.773-1.174 4.276 6.625-4.297L11.65 24h4.391l6.395-24zM14.26 10.098L3.389 17.166 1.564 24h9.008l3.688-13.902Z\"/>";

export function RazorpayIcon({ size = 24, width, height, variant = "mono", style, ...props }: RazorpayIconProps) {
  const html = variant === "original" ? artwork : paymentMono(artwork);
  return (
    <svg viewBox="0 0 24 24" width={width ?? (typeof size === "number" ? size * 1.0 : size)} height={height ?? size}
      preserveAspectRatio="xMidYMid meet" aria-hidden="true" fill="currentColor"
      style={{ color: variant === "original" ? "#0C2451" : undefined, ...style }}
      dangerouslySetInnerHTML={{ __html: html }} {...safeIconProps(props)} />
  );
}
export default RazorpayIcon;
