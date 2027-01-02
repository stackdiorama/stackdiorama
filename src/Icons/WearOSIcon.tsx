import { paymentMono } from "./PaymentMono";
import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface WearOSIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Redrawn from the official google.com Wear OS mark reference. The mark is a
   trademark of its owner; original keeps the real brand colors and
   mono is one currentColor with readable gaps. */
const artwork = `<path fill="#5F6368" d="M9.3 2.5h5.4l.9 4.2H8.4ZM8.4 17.3h7.2l-.9 4.2H9.3Z"/><circle cx="12" cy="12" r="6.8" fill="#202124"/><circle cx="12" cy="12" r="5.2" fill="#FFFFFF"/><path fill="none" stroke="#4285F4" stroke-width="1.8" stroke-linecap="round" d="M12 9v3l2.2 1.4"/>`;

export function WearOSIcon({ size = 24, width, height, variant = "mono", ...props }: WearOSIconProps) {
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
export default WearOSIcon;
