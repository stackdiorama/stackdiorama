import { paymentMono } from "./PaymentMono";
import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface MicrosoftTeamsIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Redrawn from the official microsoft.com Teams app mark reference. The mark is a
   trademark of its owner; original keeps the real brand colors and
   mono is one currentColor with readable gaps. */
const artwork = `<circle cx="17.6" cy="6.4" r="3.1" fill="#7B83EB"/><path fill="#7B83EB" d="M14.2 11.2c2.9-1 6.4.4 7.3 3.2.5 1.6.4 3.6.4 5.6h-6.2c.6-3.1.2-6.1-1.5-8.8Z"/><rect x="2.2" y="6.2" width="13.4" height="13.4" rx="2.6" fill="#5059C9"/><path fill="#FFFFFF" d="M5.2 9.4h7.4v2.5H10v6.4H7.8v-6.4H5.2Z"/>`;

export function MicrosoftTeamsIcon({ size = 24, width, height, variant = "mono", ...props }: MicrosoftTeamsIconProps) {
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
export default MicrosoftTeamsIcon;
