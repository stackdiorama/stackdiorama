import { paymentMono } from "./PaymentMono";
import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface GoogleDriveIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Redrawn from the official google.com Drive triangle mark reference. The mark is a
   trademark of its owner; original keeps the real brand colors and
   mono is one currentColor with readable gaps. */
const artwork = `<path fill="#4285F4" d="M4.3 16.5h15.4L22 20.5H2Z"/><path fill="#34A853" d="M12 2.8 4.3 16.5h4.6L12 10.6Z"/><path fill="#FBBC05" d="M12 2.8v7.8l3.1 5.9h4.6Z"/>`;

export function GoogleDriveIcon({ size = 24, width, height, variant = "mono", ...props }: GoogleDriveIconProps) {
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
export default GoogleDriveIcon;
