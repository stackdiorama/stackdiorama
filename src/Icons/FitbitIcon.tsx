import { paymentMono } from "./PaymentMono";
import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface FitbitIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Redrawn from the official fitbit.com dot mark reference. The mark is a
   trademark of its owner; original keeps the real brand colors and
   mono is one currentColor with readable gaps. */
const artwork = `<g fill="#00B0B9"><circle cx="12" cy="4" r="2"/><circle cx="12" cy="9.3" r="2"/><circle cx="12" cy="14.6" r="2"/><circle cx="12" cy="19.9" r="2"/><circle cx="6.7" cy="9.3" r="2"/><circle cx="6.7" cy="14.6" r="2"/><circle cx="17.3" cy="9.3" r="2"/><circle cx="17.3" cy="14.6" r="2"/><circle cx="3.4" cy="14.6" r="1.5"/><circle cx="20.6" cy="14.6" r="1.5"/></g>`;

export function FitbitIcon({ size = 24, width, height, variant = "mono", ...props }: FitbitIconProps) {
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
export default FitbitIcon;
