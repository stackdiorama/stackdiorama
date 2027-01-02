import { paymentMono } from "./PaymentMono";
import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface NestIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Redrawn from the official google.com Nest mark reference. The mark is a
   trademark of its owner; original keeps the real brand colors and
   mono is one currentColor with readable gaps. */
const artwork = `<circle cx="12" cy="12" r="9.5" fill="#202124"/><path fill="none" stroke="#FFFFFF" stroke-width="2" d="M12 17.5a5.5 5.5 0 1 1 5.5-5.5"/><circle cx="12" cy="12" r="1.8" fill="#4285F4"/>`;

export function NestIcon({ size = 24, width, height, variant = "mono", ...props }: NestIconProps) {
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
export default NestIcon;
