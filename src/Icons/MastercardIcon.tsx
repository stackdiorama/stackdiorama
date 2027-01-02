import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";
import { paymentMono } from "./PaymentMono";

export interface MastercardIconProps extends IconProps {
  variant?: "mono" | "original";
}

const artwork = "<path fill=\"#EB001B\" d=\"m308,0a309,309 0 1,0 2,0z\"/> <path fill=\"#F79E1B\" d=\"m690,0a309,309 0 1,0 2,0z\"/> <path fill=\"#FF5F00\" d=\"m500,66a309,309 0 0,0 0,486 309,309 0 0,0 0-486\"/>";

export function MastercardIcon({ size = 24, width, height, variant = "mono", style, ...props }: MastercardIconProps) {
  const html = variant === "original" ? artwork : paymentMono(artwork);
  return (
    <svg viewBox="0 0 1000 618" width={width ?? (typeof size === "number" ? size * 1.618 : size)} height={height ?? size}
      preserveAspectRatio="xMidYMid meet" aria-hidden="true" fill="currentColor"
      style={{ color: variant === "original" ? "#282D35" : undefined, ...style }}
      dangerouslySetInnerHTML={{ __html: html }} {...safeIconProps(props)} />
  );
}
export default MastercardIcon;
