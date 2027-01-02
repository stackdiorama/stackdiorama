import { paymentMono } from "./PaymentMono";
import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface MullvadIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Official artwork: Wikimedia Commons / Wikipedia file
   "Mullvad Browser logo.svg" (inspected SVG paths, SVGO-optimized only). */
const artwork = "<svg x=\"0\" y=\"0\" width=\"24\" height=\"24\" viewBox=\"0 0 48 48\" preserveAspectRatio=\"xMidYMid meet\"><g fill=\"#000\" stroke=\"none\"><g clip-path=\"url(#stackdiorama-mullvad-a)\"><path fill=\"url(#stackdiorama-mullvad-b)\" d=\"M0 0h48v48H0z\"/><path fill=\"url(#stackdiorama-mullvad-c)\" d=\"M14.25 6.33H7.13v35.15h7.12V23.11l4.88 9.28h9.75l4.87-9.28v18.37h7.13V6.33h-7.13L24 24.8z\"/><path fill=\"url(#stackdiorama-mullvad-d)\" d=\"M14.25 10.08H7.13v31.4h7.12V23.11l4.88 9.28h9.75l4.87-9.28v18.37h7.13v-31.4h-7.13L24 28.55z\"/><path fill=\"url(#stackdiorama-mullvad-e)\" d=\"M14.25 13.36H7.13v28.12h7.12V23.11l4.88 9.28h9.75l4.87-9.28v18.37h7.13V13.36h-7.13L24 31.73z\"/></g><defs><linearGradient id=\"stackdiorama-mullvad-b\" x1=\"24\" x2=\"24\" y1=\"-1.73\" y2=\"48\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#205c9d\"/><stop offset=\".66\" stop-color=\"#05101b\"/></linearGradient><linearGradient id=\"stackdiorama-mullvad-d\" x1=\"48.15\" x2=\"7.3\" y1=\"13.94\" y2=\"34.28\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#d59c14\"/><stop offset=\".29\" stop-color=\"#f8a912\"/><stop offset=\"1\" stop-color=\"#fddf00\"/></linearGradient><linearGradient id=\"stackdiorama-mullvad-e\" x1=\"66.25\" x2=\"4.67\" y1=\"9.46\" y2=\"36.25\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#d59c14\"/><stop offset=\".07\" stop-color=\"#f8a912\"/><stop offset=\"1\" stop-color=\"#fddf00\"/></linearGradient><radialGradient id=\"stackdiorama-mullvad-c\" cx=\"0\" cy=\"0\" r=\"1\" gradientTransform=\"matrix(0 -23.1562 23.1322 0 24 28.64)\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#88608c\"/><stop offset=\".69\" stop-color=\"#8f7664\"/><stop offset=\"1\" stop-color=\"#907029\"/></radialGradient><clipPath id=\"stackdiorama-mullvad-a\"><rect width=\"48\" height=\"48\" fill=\"#fff\" rx=\"4.69\"/></clipPath></defs></g></svg>";

export function MullvadIcon({ size = 24, width, height, variant = "mono", ...props }: MullvadIconProps) {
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
export default MullvadIcon;
