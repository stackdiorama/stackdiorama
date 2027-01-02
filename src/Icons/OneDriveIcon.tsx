import { paymentMono } from "./PaymentMono";
import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface OneDriveIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Redrawn from the official microsoft.com OneDrive cloud mark reference. The mark is a
   trademark of its owner; original keeps the real brand colors and
   mono is one currentColor with readable gaps. */
const artwork = `<path fill="#28A8EA" d="M7.6 19.5a5.2 5.2 0 0 1-.7-10.3 7.4 7.4 0 0 1 14 1.6A4.6 4.6 0 0 1 20 19.5Z"/><path fill="#0364B8" d="M7.6 19.5h12.1a4.6 4.6 0 0 0 .9-9.1c-.4 3-2.5 5.1-5.6 5.7-3.4.7-6.2 1.8-7.4 3.4Z"/>`;

export function OneDriveIcon({ size = 24, width, height, variant = "mono", ...props }: OneDriveIconProps) {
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
export default OneDriveIcon;
