import { paymentMono } from "./PaymentMono";
import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface YouTubeKidsIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Redrawn from the official youtube.com/kids app mark reference. The mark is a
   trademark of its owner; original keeps the real brand colors and
   mono is one currentColor with readable gaps. */
const artwork = `<rect x="1.5" y="4.5" width="21" height="15" rx="4" fill="#FF0000"/><path fill="#FFFFFF" d="M10 8.8v6.4L15.6 12Z"/>`;

export function YouTubeKidsIcon({ size = 24, width, height, variant = "mono", ...props }: YouTubeKidsIconProps) {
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
export default YouTubeKidsIcon;
