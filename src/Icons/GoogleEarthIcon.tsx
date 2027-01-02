import { paymentMono } from "./PaymentMono";
import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface GoogleEarthIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Redrawn from the official google.com Earth mark reference. The mark is a
   trademark of its owner; original keeps the real brand colors and
   mono is one currentColor with readable gaps. */
const artwork = `<circle cx="12" cy="12" r="9.5" fill="#4285F4"/><path fill="#34A853" d="M6.5 6.8c2-1.8 5-2.4 7.6-1.4-.6 1.7-2 2.7-3.8 2.8-1.5.1-2.7-.5-3.8-1.4Zm10.8 1.4c1.7 1.3 2.8 3.2 3 5.3-1.8.2-3.3-.8-4-2.4-.5-1.1-.2-2.1 1-2.9ZM7 14.6c1.6-.4 3.1.3 4 1.7.8 1.3.7 2.9-.2 4.2-2-.9-3.5-2.7-4.1-4.9.1-.4.2-.7.3-1Z"/>`;

export function GoogleEarthIcon({ size = 24, width, height, variant = "mono", ...props }: GoogleEarthIconProps) {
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
export default GoogleEarthIcon;
