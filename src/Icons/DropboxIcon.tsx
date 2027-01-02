import { paymentMono } from "./PaymentMono";
import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface DropboxIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Redrawn from the official dropbox.com box mark reference. The mark is a
   trademark of its owner; original keeps the real brand colors and
   mono is one currentColor with readable gaps. */
const artwork = `<path fill="#0061FF" d="M7.2 2.6 2.4 6.7l4.8 4.1 4.8-4.1ZM16.8 2.6 12 6.7l4.8 4.1 4.8-4.1ZM2.4 12.9l4.8 4.1 4.8-4.1-4.8-4.1ZM16.8 8.8 12 12.9l4.8 4.1 4.8-4.1ZM7.2 17.9l4.8 3.5 4.8-3.5-4.8-3.4Z"/>`;

export function DropboxIcon({ size = 24, width, height, variant = "mono", ...props }: DropboxIconProps) {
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
export default DropboxIcon;
