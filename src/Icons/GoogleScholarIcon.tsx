import { paymentMono } from "./PaymentMono";
import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface GoogleScholarIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Redrawn from the official google.com Scholar mark reference. The mark is a
   trademark of its owner; original keeps the real brand colors and
   mono is one currentColor with readable gaps. */
const artwork = `<path fill="#4285F4" d="M12 4 23 9.5 12 15 1 9.5Z"/><path fill="#EA4335" d="M6 12.2v4.3c0 1.7 2.7 3 6 3s6-1.3 6-3v-4.3l-6 3Z"/><path fill="#FBBC05" d="M21 11v5.5h-2V12Z"/>`;

export function GoogleScholarIcon({ size = 24, width, height, variant = "mono", ...props }: GoogleScholarIconProps) {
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
export default GoogleScholarIcon;
