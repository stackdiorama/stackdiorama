import { paymentMono } from "./PaymentMono";
import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface GoogleTasksIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Redrawn from the official google.com Tasks mark reference. The mark is a
   trademark of its owner; original keeps the real brand colors and
   mono is one currentColor with readable gaps. */
const artwork = `<circle cx="8" cy="12" r="5.5" fill="#4285F4"/><path fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="m5.4 12.2 1.9 1.9 3.4-3.8"/><g fill="#4285F4"><rect x="15.5" y="6.4" width="6" height="2" rx="1"/><rect x="15.5" y="11" width="6" height="2" rx="1"/><rect x="15.5" y="15.6" width="6" height="2" rx="1"/></g>`;

export function GoogleTasksIcon({ size = 24, width, height, variant = "mono", ...props }: GoogleTasksIconProps) {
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
export default GoogleTasksIcon;
