import { paymentMono } from "./PaymentMono";
import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface GoogleSheetsIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Redrawn from the official google.com Sheets mark reference. The mark is a
   trademark of its owner; original keeps the real brand colors and
   mono is one currentColor with readable gaps. */
const artwork = `<path fill="#34A853" d="M6 2.5h8.5L19 7v13a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 5 20V4A1.5 1.5 0 0 1 6 2.5Z"/><path fill="#FFFFFF" fill-opacity=".45" d="M14.5 2.5V7H19Z"/><g fill="#FFFFFF"><path d="M8 9.5h8v8H8Zm1.7 1.7v1.6h1.6v-1.6Zm3.3 0v1.6h1.6v-1.6Zm-3.3 3.3v1.6h1.6v-1.6Zm3.3 0v1.6h1.6v-1.6Z" fill-rule="evenodd"/></g>`;

export function GoogleSheetsIcon({ size = 24, width, height, variant = "mono", ...props }: GoogleSheetsIconProps) {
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
export default GoogleSheetsIcon;
