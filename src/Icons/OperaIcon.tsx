import { paymentMono } from "./PaymentMono";
import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface OperaIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Official artwork: Wikimedia Commons / Wikipedia file
   "Opera 2026 icon.svg" (inspected SVG paths, SVGO-optimized only). */
const artwork = "<svg x=\"0\" y=\"0\" width=\"24\" height=\"24\" viewBox=\"0 0 160 160\" preserveAspectRatio=\"xMidYMid meet\"><g fill=\"#000\" stroke=\"none\"><path d=\"M133.32 139.63A79.8 79.8 0 0 0 160 80c0-23.7-10.3-44.99-26.68-59.64-20.52-10-39.65-3-45.97 1.37 20.16 4.43 35.38 28.79 35.38 58.27 0 29.47-15.23 53.84-35.38 58.27 6.33 4.36 25.45 11.36 45.97 1.36M38.7 78.12c.4-17.33 6.12-32.76 14.97-43.2 11.47-14.9 28.54-24.35 47.59-24.35a57.8 57.8 0 0 1 32.06 9.8A79.7 79.7 0 0 0 80.3 0H80a80 80 0 1 0 53.32 139.64 57.7 57.7 0 0 1-32.06 9.8c-19.05 0-36.12-9.45-47.6-24.36-8.84-10.44-14.57-25.87-14.96-43.2z\" style=\"fill:#f20c1f;fill-rule:evenodd\"/></g></svg>";

export function OperaIcon({ size = 24, width, height, variant = "mono", ...props }: OperaIconProps) {
  const html = variant === "original" ? artwork : paymentMono(artwork);
  return (
    <svg
      viewBox="0 0 24 24"
      width={width ?? size}
      height={height ?? size}
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true" fill="currentColor"
      dangerouslySetInnerHTML={{ __html: html }}
      {...safeIconProps(props)}
    />
  );
}
export default OperaIcon;
