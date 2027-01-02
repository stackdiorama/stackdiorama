import { paymentMono } from "./PaymentMono";
import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface GoogleHomeIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Redrawn from the official google.com Home mark reference. The mark is a
   trademark of its owner; original keeps the real brand colors and
   mono is one currentColor with readable gaps. */
const artwork = `<path fill="#4285F4" d="M12 3 22 12h-3v9h-5v-6H10v6H5v-9H2Z"/><path fill="#EA4335" d="M12 3 22 12h-3.4L12 5.6 5.4 12H2Z"/>`;

export function GoogleHomeIcon({ size = 24, width, height, variant = "mono", ...props }: GoogleHomeIconProps) {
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
export default GoogleHomeIcon;
