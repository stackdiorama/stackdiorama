import { paymentMono } from "./PaymentMono";
import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface GoogleBooksIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Redrawn from the official google.com Books mark reference. The mark is a
   trademark of its owner; original keeps the real brand colors and
   mono is one currentColor with readable gaps. */
const artwork = `<path fill="#4285F4" d="M12 6.2C10.6 4.7 8.3 4 5.5 4H4v14.5h1.5c2.8 0 5.1.7 6.5 2.2Z"/><path fill="#EA4335" d="M12 6.2c1.4-1.5 3.7-2.2 6.5-2.2H20v14.5h-1.5c-2.8 0-5.1.7-6.5 2.2Z"/><path fill="#FBBC05" d="M12 6.2v14.5c-1.4-1.5-3.7-2.2-6.5-2.2V6.2c2.8 0 5.1.7 6.5 2.2Z" fill-opacity="0"/>`;

export function GoogleBooksIcon({ size = 24, width, height, variant = "mono", ...props }: GoogleBooksIconProps) {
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
export default GoogleBooksIcon;
