import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";
import { paymentMono } from "./PaymentMono";

export interface AdyenIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Wikimedia Commons File:Adyen Logo 2025.svg. Trademark of its owner; artwork redrawn
   only as the official mark, tight viewBox, wide aspect kept.
   Original keeps the real brand colors with no inner border
   or pill; Mono renders one currentColor with readable
   knockouts through paymentMono. */
const artwork = "<defs><style> .st0 { fill: #00d16a; } </style></defs><path class=\"st0\" d=\"M36,36h20c2.21,0,4,1.79,4,4v20h-20c-2.21,0-4-1.79-4-4v-10h10v8h4v-12h-14v-6Z\"/><path class=\"st0\" d=\"M148,36v24h10v-18h4v18h10v-20c0-2.21-1.79-4-4-4h-20Z\"/><path class=\"st0\" d=\"M92,70h20c2.21,0,4-1.79,4-4v-30h-10v18h-4v-18h-10v20c0,2.21,1.79,4,4,4h10v4h-14v6Z\"/><path class=\"st0\" d=\"M144,60h-20c-2.21,0-4-1.79-4-4v-20h20c2.21,0,4,1.79,4,4v10h-10v-8h-4v12h14v6Z\"/><path class=\"st0\" d=\"M88,26v34h-20c-2.21,0-4-1.79-4-4v-16c0-2.21,1.79-4,4-4h6v18h4v-28h10Z\"/>";

export function AdyenIcon({ size = 24, width, height, variant = "mono", style, ...props }: AdyenIconProps) {
  const html = variant === "original" ? artwork : paymentMono(artwork);
  return (
    <svg viewBox="35.199 25.312 137.602 45.377" width={width ?? (typeof size === "number" ? size * 3.032 : size)} height={height ?? size}
      preserveAspectRatio="xMidYMid meet" aria-hidden="true" fill="currentColor"
      style={{ color: variant === "original" ? "#282D35" : undefined, ...style }}
      dangerouslySetInnerHTML={{ __html: html }} {...safeIconProps(props)} />
  );
}

export default AdyenIcon;
