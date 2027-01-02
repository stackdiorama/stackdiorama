import { paymentMono } from "./PaymentMono";
import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface ZenIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Official artwork: Wikimedia Commons / Wikipedia file
   "Zen Browser logo (red circles).svg" (inspected SVG paths, SVGO-optimized only). */
const artwork = "<svg x=\"0\" y=\"0\" width=\"24\" height=\"24\" viewBox=\"0 0 64 64\" preserveAspectRatio=\"xMidYMid meet\"><g fill=\"#000\" stroke=\"none\"><path fill=\"#f2f0e3\" fill-rule=\"evenodd\" d=\"M32 44.3a12.3 12.3 0 1 0 0-24.6 12.3 12.3 0 0 0 0 24.6M41.85 32a9.85 9.85 0 1 1-19.7 0 9.85 9.85 0 0 1 19.7 0\" clip-rule=\"evenodd\" style=\"fill:#f47152;fill-opacity:1\"/><path fill=\"#f2f0e3\" fill-rule=\"evenodd\" d=\"M53.33 32a21.33 21.33 0 1 1-42.66 0 21.33 21.33 0 0 1 42.66 0M32 49.23a17.23 17.23 0 1 0 0-34.46 17.23 17.23 0 0 0 0 34.46\" clip-rule=\"evenodd\" style=\"fill:#f47152;fill-opacity:1\"/><path fill=\"#f2f0e3\" fill-rule=\"evenodd\" d=\"M64 32a32 32 0 1 1-64 0 32 32 0 0 1 64 0M32 58.26a26.26 26.26 0 1 0 0-52.52 26.26 26.26 0 0 0 0 52.52\" clip-rule=\"evenodd\" style=\"fill:#f47152;fill-opacity:1\"/></g></svg>";

export function ZenIcon({ size = 24, width, height, variant = "mono", ...props }: ZenIconProps) {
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
export default ZenIcon;
