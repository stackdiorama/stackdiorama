import { paymentMono } from "./PaymentMono";
import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface GoogleHotelsIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Redrawn from the official google.com Hotels mark reference. The mark is a
   trademark of its owner; original keeps the real brand colors and
   mono is one currentColor with readable gaps. */
const artwork = `<path fill="#4285F4" d="M5 3h14a2 2 0 0 1 2 2v16h-3v-3H6v3H3V5a2 2 0 0 1 2-2Zm3 4v4h3V7Zm5 0v4h3V7ZM8 13v2h3v-2Zm5 0v2h3v-2Z" fill-rule="evenodd"/>`;

export function GoogleHotelsIcon({ size = 24, width, height, variant = "mono", ...props }: GoogleHotelsIconProps) {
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
export default GoogleHotelsIcon;
