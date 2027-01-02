import { paymentMono } from "./PaymentMono";
import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface GooglePhotosIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Redrawn from the official google.com Photos pinwheel mark reference. The mark is a
   trademark of its owner; original keeps the real brand colors and
   mono is one currentColor with readable gaps. */
const artwork = `<path fill="#EA4335" d="M12 12c0-5.5 3-8.8 8.5-8.5.3 5.5-3 8.5-8.5 8.5Z"/><path fill="#FBBC05" d="M12 12c5.5 0 8.8 3 8.5 8.5-5.5.3-8.5-3-8.5-8.5Z"/><path fill="#34A853" d="M12 12c0 5.5-3 8.8-8.5 8.5-.3-5.5 3-8.5 8.5-8.5Z"/><path fill="#4285F4" d="M12 12c-5.5 0-8.8-3-8.5-8.5 5.5-.3 8.5 3 8.5 8.5Z"/>`;

export function GooglePhotosIcon({ size = 24, width, height, variant = "mono", ...props }: GooglePhotosIconProps) {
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
export default GooglePhotosIcon;
