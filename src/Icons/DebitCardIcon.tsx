import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";
import { paymentMono } from "./PaymentMono";

export interface DebitCardIconProps extends IconProps {
  variant?: "mono" | "original";
}

const artwork = "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"5.5\" width=\"18\" height=\"13\" rx=\"2\"/><path d=\"M3 10h18\"/><rect x=\"6.5\" y=\"13\" width=\"4\" height=\"3\" rx=\".8\"/><path d=\"M14.5 15h3.5\"/></g>";

export function DebitCardIcon({ size = 24, width, height, variant = "mono", style, ...props }: DebitCardIconProps) {
  const html = variant === "original" ? artwork : paymentMono(artwork);
  return (
    <svg viewBox="0 0 24 24" width={width ?? size} height={height ?? size}
      preserveAspectRatio="xMidYMid meet" aria-hidden="true" fill="currentColor"
      style={{ color: variant === "original" ? "#147A6B" : undefined, ...style }}
      dangerouslySetInnerHTML={{ __html: html }} {...safeIconProps(props)} />
  );
}
export default DebitCardIcon;
