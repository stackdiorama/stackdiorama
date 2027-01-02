import { paymentMono } from "./PaymentMono";
import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface YahooIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Redrawn from the official yahoo.com Y mark reference. The mark is a
   trademark of its owner; original keeps the real brand colors and
   mono is one currentColor with readable gaps. */
const artwork = `<rect x="2" y="2" width="20" height="20" rx="4.5" fill="#6001D2"/><path fill="#FFFFFF" d="M4.8 6.2h3.1l3 4.6 3-4.6h3.1l-4.6 6.6v4.9H9.4v-4.9ZM18.3 6.2h1.9l-.5 8h-1.1ZM17.9 15.6h1.7v2.1h-1.7Z"/>`;

export function YahooIcon({ size = 24, width, height, variant = "mono", ...props }: YahooIconProps) {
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
export default YahooIcon;
