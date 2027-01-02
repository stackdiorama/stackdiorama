import { paymentMono } from "./PaymentMono";
import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface GooglePlayIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Redrawn from the official google.com Play triangle mark reference. The mark is a
   trademark of its owner; original keeps the real brand colors and
   mono is one currentColor with readable gaps. */
const artwork = `<path fill="#4285F4" d="M4.5 3.2v17.6L13 12Z"/><path fill="#34A853" d="M4.5 3.2 16.8 9.2 13 12Z"/><path fill="#FBBC05" d="m13 12 3.8-2.8 2.9 1.7a1.8 1.8 0 0 1 0 3.1l-2.9 1.6Z"/><path fill="#EA4335" d="M4.5 20.8 13 12l3.8 2.8Z"/>`;

export function GooglePlayIcon({ size = 24, width, height, variant = "mono", ...props }: GooglePlayIconProps) {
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
export default GooglePlayIcon;
