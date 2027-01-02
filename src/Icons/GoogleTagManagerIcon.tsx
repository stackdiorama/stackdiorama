import { paymentMono } from "./PaymentMono";
import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface GoogleTagManagerIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Redrawn from the official google.com Tag Manager mark reference. The mark is a
   trademark of its owner; original keeps the real brand colors and
   mono is one currentColor with readable gaps. */
const artwork = `<path fill="#4285F4" d="M3.5 3.5h8.6L21 12.4a2 2 0 0 1 0 2.8l-5.8 5.8a2 2 0 0 1-2.8 0L3.5 12.1Z"/><circle cx="8" cy="8" r="2.2" fill="#FFFFFF"/>`;

export function GoogleTagManagerIcon({ size = 24, width, height, variant = "mono", ...props }: GoogleTagManagerIconProps) {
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
export default GoogleTagManagerIcon;
