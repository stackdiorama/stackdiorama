import { paymentMono } from "./PaymentMono";
import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface GoogleTrendsIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Redrawn from the official google.com Trends mark reference. The mark is a
   trademark of its owner; original keeps the real brand colors and
   mono is one currentColor with readable gaps. */
const artwork = `<path fill="none" stroke="#4285F4" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" d="M3 17.5 8.5 11l4 3.5L19 7"/><path fill="#EA4335" d="M14.8 5.2h6v6h-2.6V8.9l-2.5 2.5-1.8-1.8 2.5-2.5h-1.6Z"/>`;

export function GoogleTrendsIcon({ size = 24, width, height, variant = "mono", ...props }: GoogleTrendsIconProps) {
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
export default GoogleTrendsIcon;
