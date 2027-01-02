import { paymentMono } from "./PaymentMono";
import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface GoogleMeetIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Redrawn from the official google.com Meet camera mark reference. The mark is a
   trademark of its owner; original keeps the real brand colors and
   mono is one currentColor with readable gaps. */
const artwork = `<path fill="#FBBC05" d="M3 7.5A2.5 2.5 0 0 1 5.5 5h7A2.5 2.5 0 0 1 15 7.5v9a2.5 2.5 0 0 1-2.5 2.5h-7A2.5 2.5 0 0 1 3 16.5Z"/><path fill="#34A853" d="M15 10.2 21 6v12l-6-4.2Z"/><path fill="#EA4335" d="M5.5 5h7A2.5 2.5 0 0 1 15 7.5V9H3V7.5A2.5 2.5 0 0 1 5.5 5Z"/><path fill="#4285F4" d="M3 15h12v1.5A2.5 2.5 0 0 1 12.5 19h-7A2.5 2.5 0 0 1 3 16.5Z"/>`;

export function GoogleMeetIcon({ size = 24, width, height, variant = "mono", ...props }: GoogleMeetIconProps) {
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
export default GoogleMeetIcon;
