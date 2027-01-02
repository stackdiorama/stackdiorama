import { paymentMono } from "./PaymentMono";
import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface GoogleSearchConsoleIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Redrawn from the official google.com Search Console mark reference. The mark is a
   trademark of its owner; original keeps the real brand colors and
   mono is one currentColor with readable gaps. */
const artwork = `<circle cx="10.5" cy="10.5" r="7" fill="none" stroke="#4285F4" stroke-width="2.6"/><path stroke="#EA4335" stroke-width="3" stroke-linecap="round" d="m15.8 15.8 5 5"/><path fill="#34A853" d="M7.5 13.5v-3h2v3Zm3 0V8.5h2v5Z"/>`;

export function GoogleSearchConsoleIcon({ size = 24, width, height, variant = "mono", ...props }: GoogleSearchConsoleIconProps) {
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
export default GoogleSearchConsoleIcon;
