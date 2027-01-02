import { paymentMono } from "./PaymentMono";
import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface GoogleTranslateIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Redrawn from the official google.com Translate mark reference. The mark is a
   trademark of its owner; original keeps the real brand colors and
   mono is one currentColor with readable gaps. */
const artwork = `<rect x="2.5" y="2.5" width="19" height="19" rx="4" fill="#4285F4"/><path fill="#FFFFFF" d="M6 7h7v1.8H10.4c-.3 2.2-1.6 4.3-3.5 5.6l-1.2-1.3c1.4-1 2.4-2.5 2.8-4.3H6Zm3.2 1.8h1.9c.2 1.9 1.2 3.6 2.8 4.8l-1.2 1.3c-1-.8-1.8-1.8-2.3-3-.5 1.2-1.3 2.2-2.3 3l-1.2-1.3c1.6-1.2 2.6-2.9 2.8-4.8h-.5Z"/><path fill="#FFFFFF" d="m14.2 18.6 3.4-7.4 3.4 7.4h-2l-.7-1.7h-1.4l-.7 1.7Zm2.2-3.2h.9l-.4-1.1Z"/>`;

export function GoogleTranslateIcon({ size = 24, width, height, variant = "mono", ...props }: GoogleTranslateIconProps) {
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
export default GoogleTranslateIcon;
