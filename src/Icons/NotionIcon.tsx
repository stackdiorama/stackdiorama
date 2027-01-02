import { paymentMono } from "./PaymentMono";
import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface NotionIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Redrawn from the official notion.so N block mark reference. The mark is a
   trademark of its owner; original keeps the real brand colors and
   mono is one currentColor with readable gaps. */
const artwork = `<path fill="#FFFFFF" stroke="#000000" stroke-width="1.4" d="M5.8 3.4 18.4 2.6l1.4 1.5-.9 15.6-1.6 1.2-11.6-.8-1.5-1.6.7-13.7Z"/><path fill="#000000" d="M8.4 18.2V6.4l2.6-.3 4.7 7.8V6l2.7-.3v12.2l-2.6.3-4.7-7.9v7.7Z"/>`;

export function NotionIcon({ size = 24, width, height, variant = "mono", ...props }: NotionIconProps) {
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
export default NotionIcon;
