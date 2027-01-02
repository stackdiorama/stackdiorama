import { paymentMono } from "./PaymentMono";
import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface GoogleFormsIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Redrawn from the official google.com Forms mark reference. The mark is a
   trademark of its owner; original keeps the real brand colors and
   mono is one currentColor with readable gaps. */
const artwork = `<path fill="#7248B9" d="M6 2.5h8.5L19 7v13a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 5 20V4A1.5 1.5 0 0 1 6 2.5Z"/><path fill="#FFFFFF" fill-opacity=".45" d="M14.5 2.5V7H19Z"/><g fill="#FFFFFF"><rect x="8" y="9.8" width="8" height="1.7" rx=".85"/><rect x="8" y="13" width="8" height="1.7" rx=".85"/><path d="m8.2 17.2 1.5 1.5 2.8-3 1.1 1.1-3.9 4.1-2.6-2.6Z" transform="translate(0 -1.6)"/></g>`;

export function GoogleFormsIcon({ size = 24, width, height, variant = "mono", ...props }: GoogleFormsIconProps) {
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
export default GoogleFormsIcon;
