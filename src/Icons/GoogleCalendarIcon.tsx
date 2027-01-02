import { paymentMono } from "./PaymentMono";
import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface GoogleCalendarIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Redrawn from the official google.com Calendar mark reference. The mark is a
   trademark of its owner; original keeps the real brand colors and
   mono is one currentColor with readable gaps. */
const artwork = `<rect x="3" y="4" width="18" height="17" rx="2.5" fill="#FFFFFF" stroke="#4285F4" stroke-width="2"/><path fill="#EA4335" d="M3 6.5A2.5 2.5 0 0 1 5.5 4h13A2.5 2.5 0 0 1 21 6.5V9H3Z"/><text x="12" y="18.6" font-family="Arial, sans-serif" font-size="10" font-weight="700" text-anchor="middle" fill="#4285F4">31</text>`;

export function GoogleCalendarIcon({ size = 24, width, height, variant = "mono", ...props }: GoogleCalendarIconProps) {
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
export default GoogleCalendarIcon;
