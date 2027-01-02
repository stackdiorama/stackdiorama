import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";
import { paymentMono } from "./PaymentMono";

export interface XenditIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Simple Icons xendit (CC0 path, Xendit trademark), checked against xendit.co. Trademark of its owner; artwork redrawn
   only as the official mark, tight viewBox, wide aspect kept.
   Original keeps the real brand colors with no inner border
   or pill; Mono renders one currentColor with readable
   knockouts through paymentMono. */
const artwork = "<g fill=\"#4573FF\"><path d=\"M11.781 2.743H7.965l-5.341 9.264 5.341 9.263-1.312 2.266L0 12.007 6.653.464h6.454l-1.326 2.279Zm-5.128 2.28 1.312-2.28L9.873 6.03 8.561 8.296 6.653 5.023Zm9.382-2.28 1.312 2.28L7.965 21.27l-1.312-2.279 9.382-16.248Zm-5.128 20.793 1.298-2.279h3.83L14.1 17.931l1.312-2.267 1.926 3.337 4.038-6.994-5.341-9.264L17.347.464 24 12.007l-6.653 11.529h-6.44Z\"/></g>";

export function XenditIcon({ size = 24, width, height, variant = "mono", style, ...props }: XenditIconProps) {
  const html = variant === "original" ? artwork : paymentMono(artwork);
  return (
    <svg viewBox="-0.12 0.34 24.24 23.32" width={width ?? (typeof size === "number" ? size * 1.039 : size)} height={height ?? size}
      preserveAspectRatio="xMidYMid meet" aria-hidden="true" fill="currentColor"
      style={{ color: variant === "original" ? "#282D35" : undefined, ...style }}
      dangerouslySetInnerHTML={{ __html: html }} {...safeIconProps(props)} />
  );
}

export default XenditIcon;
