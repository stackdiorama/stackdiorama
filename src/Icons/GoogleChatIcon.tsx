import { paymentMono } from "./PaymentMono";
import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface GoogleChatIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Redrawn from the official google.com Chat bubble mark reference. The mark is a
   trademark of its owner; original keeps the real brand colors and
   mono is one currentColor with readable gaps. */
const artwork = `<path fill="#34A853" d="M12 3a8 8 0 0 1 8 8 8 8 0 0 1-8 8c-1.2 0-2.4-.3-3.4-.8L4 20l1.1-3.6A8 8 0 0 1 12 3Z"/><path fill="#FFFFFF" d="M8 9.2h8v1.9H8Zm0 3.4h5.4v1.9H8Z"/>`;

export function GoogleChatIcon({ size = 24, width, height, variant = "mono", ...props }: GoogleChatIconProps) {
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
export default GoogleChatIcon;
