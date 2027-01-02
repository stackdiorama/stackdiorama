import { paymentMono } from "./PaymentMono";
import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface GoogleFontsIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Redrawn from the official google.com Fonts mark reference. The mark is a
   trademark of its owner; original keeps the real brand colors and
   mono is one currentColor with readable gaps. */
const artwork = `<path fill="#4285F4" d="M5 20 12 3.5 19 20h-3.4l-1.5-3.8H9.9L8.4 20Zm6-6.6h2l-1-2.6Z" fill-rule="evenodd"/>`;

export function GoogleFontsIcon({ size = 24, width, height, variant = "mono", ...props }: GoogleFontsIconProps) {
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
export default GoogleFontsIcon;
