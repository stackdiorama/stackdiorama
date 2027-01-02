import { paymentMono } from "./PaymentMono";
import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface AdobeCreativeCloudIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Redrawn from the official adobe.com Creative Cloud mark reference. The mark is a
   trademark of its owner; original keeps the real brand colors and
   mono is one currentColor with readable gaps. */
const artwork = `<rect x="2.5" y="2.5" width="19" height="19" rx="4" fill="#DA1F26"/><path fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" d="M16.8 9a3.6 3.6 0 1 0 0 6M7.2 15a3.6 3.6 0 1 1 0-6"/>`;

export function AdobeCreativeCloudIcon({ size = 24, width, height, variant = "mono", ...props }: AdobeCreativeCloudIconProps) {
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
export default AdobeCreativeCloudIcon;
