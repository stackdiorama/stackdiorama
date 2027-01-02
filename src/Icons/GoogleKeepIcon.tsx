import { paymentMono } from "./PaymentMono";
import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface GoogleKeepIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Redrawn from the official google.com Keep bulb mark reference. The mark is a
   trademark of its owner; original keeps the real brand colors and
   mono is one currentColor with readable gaps. */
const artwork = `<path fill="#FBBC05" d="M5 2.5h14A2.5 2.5 0 0 1 21.5 5v11l-5.5 5.5H5A2.5 2.5 0 0 1 2.5 19V5A2.5 2.5 0 0 1 5 2.5Z"/><path fill="#F9AB00" d="M21.5 16H16v5.5Z"/><path fill="#FFFFFF" d="M12 6a4.2 4.2 0 0 1 2.4 7.6c-.5.4-.8.9-.8 1.4h-3.2c0-.5-.3-1-.8-1.4A4.2 4.2 0 0 1 12 6Zm-1.6 10.4h3.2v1.8h-3.2Z"/>`;

export function GoogleKeepIcon({ size = 24, width, height, variant = "mono", ...props }: GoogleKeepIconProps) {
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
export default GoogleKeepIcon;
