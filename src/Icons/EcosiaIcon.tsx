import { paymentMono } from "./PaymentMono";
import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface EcosiaIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Official artwork: Wikimedia Commons / Wikipedia file
   "Logo Ecosia 2022.svg" (inspected SVG paths, SVGO-optimized only). */
const artwork = "<svg x=\"0\" y=\"0\" width=\"24\" height=\"24\" viewBox=\"0 0 11.18 19\" preserveAspectRatio=\"xMidYMid meet\"><g fill=\"#000\" stroke=\"none\"><path fill=\"#008009\" d=\"M0 6.92v11.75h11.18v-6.25H4.63v-1.99h4.1V8.65h-4.1V6.8h6.55V.42H0z\"/></g></svg>";

export function EcosiaIcon({ size = 24, width, height, variant = "mono", ...props }: EcosiaIconProps) {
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
export default EcosiaIcon;
