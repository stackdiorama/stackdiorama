import { paymentMono } from "./PaymentMono";
import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface TwitterIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Redrawn from the official twitter.com brand bird (pre-X mark) reference. The mark is a
   trademark of its owner; original keeps the real brand colors and
   mono is one currentColor with readable gaps. */
const artwork = `<path fill="#1DA1F2" d="M22.5 5.9c-.8.4-1.7.6-2.6.8a4.5 4.5 0 0 0 2-2.5c-.9.5-1.9.9-2.9 1.1a4.52 4.52 0 0 0-7.7 4.1A12.8 12.8 0 0 1 2 4.6a4.52 4.52 0 0 0 1.4 6 4.4 4.4 0 0 1-2-.6v.1a4.52 4.52 0 0 0 3.6 4.4c-.6.2-1.3.2-2 .1a4.52 4.52 0 0 0 4.2 3.1A9.06 9.06 0 0 1 1.5 19.6a12.78 12.78 0 0 0 6.9 2c8.3 0 12.8-6.9 12.8-12.8v-.6c.9-.6 1.6-1.4 2.3-2.3Z"/>`;

export function TwitterIcon({ size = 24, width, height, variant = "mono", ...props }: TwitterIconProps) {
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
export default TwitterIcon;
