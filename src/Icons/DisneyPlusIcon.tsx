import { paymentMono } from "./PaymentMono";
import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface DisneyPlusIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Redrawn from the official disneyplus.com streaming mark reference. The mark is a
   trademark of its owner; original keeps the real brand colors and
   mono is one currentColor with readable gaps. */
const artwork = `<rect x="1.5" y="3" width="21" height="18" rx="4" fill="#0C1B4D"/><path fill="none" stroke="#FFFFFF" stroke-width="1.7" stroke-linecap="round" d="M4.5 10.5c3.2-3.4 8.2-4.6 12.4-3"/><path fill="#FFFFFF" d="M6.2 11.2c2.6-.5 4.4 1 4.4 3.1 0 2.4-1.9 3.9-4.4 3.9H4.8v-7Zm.2 5.5c1.4 0 2.3-.9 2.3-2.4s-.9-2.4-2.3-2.4h-.2v4.8Z"/><path fill="#FFFFFF" d="M15.6 12.2h1.9v2.1h2.1v1.9h-2.1v2.1h-1.9v-2.1h-2.1v-1.9h2.1Z"/>`;

export function DisneyPlusIcon({ size = 24, width, height, variant = "mono", ...props }: DisneyPlusIconProps) {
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
export default DisneyPlusIcon;
