import { paymentMono } from "./PaymentMono";
import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface GoogleTVIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Redrawn from the official google.com TV mark reference. The mark is a
   trademark of its owner; original keeps the real brand colors and
   mono is one currentColor with readable gaps. */
const artwork = `<rect x="2.5" y="5" width="19" height="13" rx="2.5" fill="#202124"/><path fill="#FFFFFF" d="M10 8.8v6.4L15.6 12Z"/><path fill="#4285F4" d="M8 20.5h8v1.8H8Z"/>`;

export function GoogleTVIcon({ size = 24, width, height, variant = "mono", ...props }: GoogleTVIconProps) {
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
export default GoogleTVIcon;
