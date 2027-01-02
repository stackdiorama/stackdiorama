import { paymentMono } from "./PaymentMono";
import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface GoogleLensIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Redrawn from the official google.com Lens mark reference. The mark is a
   trademark of its owner; original keeps the real brand colors and
   mono is one currentColor with readable gaps. */
const artwork = `<circle cx="12" cy="12" r="9" fill="none" stroke="#4285F4" stroke-width="2.4"/><circle cx="12" cy="12" r="3.6" fill="#EA4335"/><circle cx="17.8" cy="6.2" r="1.7" fill="#FBBC05"/><path fill="#34A853" d="M5.5 18.5a9 9 0 0 0 13 0l-2-2a6.4 6.4 0 0 1-9 0Z"/>`;

export function GoogleLensIcon({ size = 24, width, height, variant = "mono", ...props }: GoogleLensIconProps) {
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
export default GoogleLensIcon;
