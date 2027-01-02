import { paymentMono } from "./PaymentMono";
import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface GoogleClassroomIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Redrawn from the official google.com Classroom mark reference. The mark is a
   trademark of its owner; original keeps the real brand colors and
   mono is one currentColor with readable gaps. */
const artwork = `<path fill="#34A853" d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v9a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 14.5Z"/><circle cx="9" cy="9.2" r="2.2" fill="#FFFFFF"/><path fill="#FFFFFF" d="M5.6 15c.6-1.8 1.9-2.7 3.4-2.7s2.8.9 3.4 2.7Z"/><path fill="#FBBC05" d="M14.8 17h2.7l1.8 4h-6.3Z"/>`;

export function GoogleClassroomIcon({ size = 24, width, height, variant = "mono", ...props }: GoogleClassroomIconProps) {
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
export default GoogleClassroomIcon;
