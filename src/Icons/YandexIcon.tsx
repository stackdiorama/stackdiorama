import { paymentMono } from "./PaymentMono";
import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface YandexIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Official artwork: Wikimedia Commons / Wikipedia file
   "Yandex Browser logo.svg" (inspected SVG paths, SVGO-optimized only). */
const artwork = "<svg x=\"0\" y=\"0\" width=\"24\" height=\"24\" viewBox=\"0 0 48 48\" preserveAspectRatio=\"xMidYMid meet\"><g fill=\"#000\" stroke=\"none\"><defs><linearGradient id=\"stackdiorama-yandex-a\" x2=\"0\" y1=\"546.93\" y2=\"516.48\" gradientTransform=\"matrix(2.65716 0 0 2.66062 -1654.27 -2219.2)\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#d3d3d3\"/><stop offset=\"1\" stop-color=\"#fcf9f9\"/></linearGradient></defs><ellipse cx=\"23.98\" cy=\"24\" rx=\"22.82\" ry=\"22.84\" style=\"fill:#fff;fill-opacity:1;stroke:url(#stackdiorama-yandex-a);stroke-width:2.32688046\"/><path d=\"m12.85 9.5-4.24 4.25L21 26.15V40.9h6V26.14l12.38-12.39-4.24-4.24L24 20.66z\" style=\"fill:#FC3F1D;fill-opacity:1\"/></g></svg>";

export function YandexIcon({ size = 24, width, height, variant = "mono", ...props }: YandexIconProps) {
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
export default YandexIcon;
