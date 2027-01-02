import { paymentMono } from "./PaymentMono";
import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface GoogleAnalyticsIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Redrawn from the official google.com Analytics mark reference. The mark is a
   trademark of its owner; original keeps the real brand colors and
   mono is one currentColor with readable gaps. */
const artwork = `<rect x="4" y="13" width="4.4" height="8" rx="2.2" fill="#FBBC05"/><rect x="9.8" y="8.5" width="4.4" height="12.5" rx="2.2" fill="#F9AB00"/><rect x="15.6" y="3.5" width="4.4" height="17.5" rx="2.2" fill="#E37400"/>`;

export function GoogleAnalyticsIcon({ size = 24, width, height, variant = "mono", ...props }: GoogleAnalyticsIconProps) {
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
export default GoogleAnalyticsIcon;
