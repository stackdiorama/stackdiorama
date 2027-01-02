import { paymentMono } from "./PaymentMono";
import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface GoogleAdsIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Redrawn from the official google.com Ads mark reference. The mark is a
   trademark of its owner; original keeps the real brand colors and
   mono is one currentColor with readable gaps. */
const artwork = `<circle cx="7" cy="17" r="4.2" fill="#FBBC05"/><path fill="#4285F4" d="m10.4 13.6 8.2-8.2a2.4 2.4 0 0 1 3.4 3.4l-8.2 8.2Z"/><path fill="#34A853" d="M14.6 19.8a2.4 2.4 0 0 1-3.4-3.4l2.6-2.6 3.4 3.4Z"/>`;

export function GoogleAdsIcon({ size = 24, width, height, variant = "mono", ...props }: GoogleAdsIconProps) {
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
export default GoogleAdsIcon;
