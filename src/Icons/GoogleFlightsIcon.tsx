import { paymentMono } from "./PaymentMono";
import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface GoogleFlightsIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Redrawn from the official google.com Flights mark reference. The mark is a
   trademark of its owner; original keeps the real brand colors and
   mono is one currentColor with readable gaps. */
const artwork = `<path fill="#4285F4" d="M21.5 12.8 13 8V4.2a2 2 0 0 0-4 0V8L2.5 12.8v2.4L9 13.4v4.2l-2.2 1.6v1.9L11 19.8l4.2 1.3v-1.9L13 17.6v-4.2l6.5 1.8Z"/>`;

export function GoogleFlightsIcon({ size = 24, width, height, variant = "mono", ...props }: GoogleFlightsIconProps) {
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
export default GoogleFlightsIcon;
