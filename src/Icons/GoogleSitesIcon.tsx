import { paymentMono } from "./PaymentMono";
import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface GoogleSitesIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Redrawn from the official google.com Sites mark reference. The mark is a
   trademark of its owner; original keeps the real brand colors and
   mono is one currentColor with readable gaps. */
const artwork = `<path fill="#7B1FA2" d="M12 2.8 21 7v10l-9 4.2L3 17V7Z"/><path fill="#FFFFFF" d="M8 9h8v1.9H8Zm0 3.6h5.5v1.9H8Z"/>`;

export function GoogleSitesIcon({ size = 24, width, height, variant = "mono", ...props }: GoogleSitesIconProps) {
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
export default GoogleSitesIcon;
