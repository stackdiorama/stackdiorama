import { paymentMono } from "./PaymentMono";
import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface GoogleDocsIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Redrawn from the official google.com Docs mark reference. The mark is a
   trademark of its owner; original keeps the real brand colors and
   mono is one currentColor with readable gaps. */
const artwork = `<path fill="#4285F4" d="M6 2.5h8.5L19 7v13a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 5 20V4A1.5 1.5 0 0 1 6 2.5Z"/><path fill="#FFFFFF" fill-opacity=".45" d="M14.5 2.5V7H19Z"/><g fill="#FFFFFF"><rect x="8" y="10" width="8" height="1.8" rx=".9"/><rect x="8" y="13.4" width="8" height="1.8" rx=".9"/><rect x="8" y="16.8" width="5.4" height="1.8" rx=".9"/></g>`;

export function GoogleDocsIcon({ size = 24, width, height, variant = "mono", ...props }: GoogleDocsIconProps) {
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
export default GoogleDocsIcon;
