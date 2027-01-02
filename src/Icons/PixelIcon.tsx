import { paymentMono } from "./PaymentMono";
import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface PixelIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Redrawn from the official google.com Pixel phone mark reference. The mark is a
   trademark of its owner; original keeps the real brand colors and
   mono is one currentColor with readable gaps. */
const artwork = `<rect x="7" y="2.5" width="10" height="19" rx="2.6" fill="#202124"/><rect x="8.6" y="5" width="6.8" height="13" rx="1" fill="#FFFFFF"/><circle cx="10.2" cy="7.2" r="1" fill="#4285F4"/><rect x="11" y="18.9" width="2" height="1" rx=".5" fill="#FFFFFF"/>`;

export function PixelIcon({ size = 24, width, height, variant = "mono", ...props }: PixelIconProps) {
  const html = variant === "original" ? artwork : paymentMono(artwork);
  return (
    <svg
      viewBox="0 0 24 24"
      width={width ?? size}
      height={height ?? size}
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: html }}
      {...safeIconProps(props)}
    />
  );
}
export default PixelIcon;
