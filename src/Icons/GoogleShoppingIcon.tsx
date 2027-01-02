import { paymentMono } from "./PaymentMono";
import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface GoogleShoppingIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Redrawn from the official google.com Shopping mark reference. The mark is a
   trademark of its owner; original keeps the real brand colors and
   mono is one currentColor with readable gaps. */
const artwork = `<path fill="#4285F4" d="M6.5 8h13l-1.2 11a2 2 0 0 1-2 1.8H9.7a2 2 0 0 1-2-1.8Z"/><path fill="none" stroke="#EA4335" stroke-width="2.2" d="M9 10V6.5a3 3 0 0 1 6 0V10"/><circle cx="9.6" cy="12.4" r="1.3" fill="#FFFFFF"/><circle cx="14.4" cy="12.4" r="1.3" fill="#FFFFFF"/>`;

export function GoogleShoppingIcon({ size = 24, width, height, variant = "mono", ...props }: GoogleShoppingIconProps) {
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
export default GoogleShoppingIcon;
