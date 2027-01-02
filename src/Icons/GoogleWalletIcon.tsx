import { paymentMono } from "./PaymentMono";
import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface GoogleWalletIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Redrawn from the official google.com Wallet mark reference. The mark is a
   trademark of its owner; original keeps the real brand colors and
   mono is one currentColor with readable gaps. */
const artwork = `<path fill="#4285F4" d="M3.5 6A2.5 2.5 0 0 1 6 3.5h12A2.5 2.5 0 0 1 20.5 6v12a2.5 2.5 0 0 1-2.5 2.5H6A2.5 2.5 0 0 1 3.5 18Z"/><path fill="#EA4335" d="M20.5 6v4h-4V3.5H18A2.5 2.5 0 0 1 20.5 6Z"/><path fill="#FBBC05" d="M16.5 10h4v4h-4Z"/><path fill="#34A853" d="M16.5 14h4v4a2.5 2.5 0 0 1-2.5 2.5h-1.5Z"/><circle cx="9" cy="12" r="2.4" fill="#FFFFFF"/>`;

export function GoogleWalletIcon({ size = 24, width, height, variant = "mono", ...props }: GoogleWalletIconProps) {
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
export default GoogleWalletIcon;
