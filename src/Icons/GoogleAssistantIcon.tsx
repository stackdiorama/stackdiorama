import { paymentMono } from "./PaymentMono";
import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface GoogleAssistantIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Redrawn from the official google.com Assistant dots mark reference. The mark is a
   trademark of its owner; original keeps the real brand colors and
   mono is one currentColor with readable gaps. */
const artwork = `<circle cx="4.4" cy="12" r="2.4" fill="#4285F4"/><circle cx="9.5" cy="12" r="2.4" fill="#EA4335"/><circle cx="14.6" cy="12" r="2.4" fill="#FBBC05"/><circle cx="19.7" cy="12" r="2.4" fill="#34A853"/>`;

export function GoogleAssistantIcon({ size = 24, width, height, variant = "mono", ...props }: GoogleAssistantIconProps) {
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
export default GoogleAssistantIcon;
