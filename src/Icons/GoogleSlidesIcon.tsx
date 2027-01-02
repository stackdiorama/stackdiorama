import { paymentMono } from "./PaymentMono";
import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface GoogleSlidesIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Redrawn from the official google.com Slides mark reference. The mark is a
   trademark of its owner; original keeps the real brand colors and
   mono is one currentColor with readable gaps. */
const artwork = `<path fill="#FBBC05" d="M6 2.5h8.5L19 7v13a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 5 20V4A1.5 1.5 0 0 1 6 2.5Z"/><path fill="#FFFFFF" fill-opacity=".45" d="M14.5 2.5V7H19Z"/><rect x="7.6" y="9.8" width="8.8" height="6" rx="1" fill="#FFFFFF"/><path fill="#FFFFFF" d="M11 15.8h2l1.4 2.6h-4.8Z"/>`;

export function GoogleSlidesIcon({ size = 24, width, height, variant = "mono", ...props }: GoogleSlidesIconProps) {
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
export default GoogleSlidesIcon;
