import { paymentMono } from "./PaymentMono";
import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface GoogleNewsIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Redrawn from the official google.com News mark reference. The mark is a
   trademark of its owner; original keeps the real brand colors and
   mono is one currentColor with readable gaps. */
const artwork = `<path fill="#4285F4" d="M4 4.5A1.5 1.5 0 0 1 5.5 3H18l2.5 2.5v13A1.5 1.5 0 0 1 19 20H5.5A1.5 1.5 0 0 1 4 18.5Z"/><path fill="#FFFFFF" d="M6.8 7h7v4.6h-7Zm0 6.2h10.4v1.7H6.8Zm0 3.2h7v1.7h-7Z"/><path fill="#EA4335" d="M18 3l2.5 2.5H18Z"/>`;

export function GoogleNewsIcon({ size = 24, width, height, variant = "mono", ...props }: GoogleNewsIconProps) {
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
export default GoogleNewsIcon;
