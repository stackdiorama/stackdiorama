import { paymentMono } from "./PaymentMono";
import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface GoogleMapsIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Redrawn from the official google.com Maps pin mark reference. The mark is a
   trademark of its owner; original keeps the real brand colors and
   mono is one currentColor with readable gaps. */
const artwork = `<path fill="#EA4335" d="M12 22s7.5-6.6 7.5-12A7.5 7.5 0 1 0 4.5 10c0 5.4 7.5 12 7.5 12Z"/><circle cx="12" cy="10" r="3.4" fill="#FFFFFF"/><circle cx="12" cy="10" r="1.7" fill="#4285F4"/><path fill="#FBBC05" d="M12 22s7.5-6.6 7.5-12c0-1-.2-2-.6-2.9L12 14Z" fill-opacity=".0"/>`;

export function GoogleMapsIcon({ size = 24, width, height, variant = "mono", ...props }: GoogleMapsIconProps) {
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
export default GoogleMapsIcon;
