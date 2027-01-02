import { paymentMono } from "./PaymentMono";
import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface TorIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Official artwork: Wikimedia Commons / Wikipedia file
   "Tor Browser icon.svg" (inspected SVG paths, SVGO-optimized only). */
const artwork = "<svg x=\"0\" y=\"0\" width=\"24\" height=\"24\" viewBox=\"0 0 512 512\" preserveAspectRatio=\"xMidYMid meet\"><g fill=\"#000\" stroke=\"none\"><defs><linearGradient id=\"stackdiorama-tor-a\" x1=\"50%\" x2=\"50%\" y1=\"100%\" y2=\"0%\"><stop offset=\"0%\" stop-color=\"#420c5d\"/><stop offset=\"100%\" stop-color=\"#951ad1\"/></linearGradient><filter id=\"stackdiorama-tor-b\" width=\"129.4%\" height=\"114.8%\" x=\"-18.2%\" y=\"-7.4%\" filterUnits=\"objectBoundingBox\"><feOffset dx=\"-8\" in=\"SourceAlpha\" result=\"shadowOffsetOuter1\"/><feGaussianBlur in=\"shadowOffsetOuter1\" result=\"shadowBlurOuter1\" stdDeviation=\"10\"/><feColorMatrix in=\"shadowBlurOuter1\" values=\"0 0 0 0 0.250980392 0 0 0 0 0.250980392 0 0 0 0 0.250980392 0 0 0 0.2 0\"/></filter><path id=\"stackdiorama-tor-c\" d=\"M25 29c127.58 0 231 102.97 231 230S152.58 489 25 489z\"/></defs><g fill=\"none\" fill-rule=\"evenodd\"><circle cx=\"256\" cy=\"256\" r=\"246\" fill=\"#f2e4ff\" fill-rule=\"nonzero\"/><path fill=\"url(#stackdiorama-tor-a)\" d=\"M256.53 465.44v-31.03c98.3-.29 177.9-80.05 177.9-178.42s-79.6-178.12-177.9-178.4V46.55c115.43.3 208.92 93.94 208.92 209.44 0 115.51-93.49 209.17-208.92 209.45m0-108.62c55.44-.3 100.32-45.3 100.32-100.83 0-55.51-44.88-100.53-100.32-100.82v-31.02c72.59.28 131.35 59.19 131.35 131.84s-58.76 131.57-131.35 131.86zm0-155.1a54.29 54.29 0 0 1 0 108.55zM0 255.99C0 397.4 114.6 512 256 512c141.38 0 256-114.62 256-256C512 114.6 397.38 0 256 0 114.6 0 0 114.6 0 256\"/><g transform=\"matrix(-1 0 0 1 281 0)\"><use href=\"#stackdiorama-tor-c\" fill=\"#000\" filter=\"url(#stackdiorama-tor-b)\"/><use href=\"#stackdiorama-tor-c\" fill=\"url(#stackdiorama-tor-a)\"/></g></g></g></svg>";

export function TorIcon({ size = 24, width, height, variant = "mono", ...props }: TorIconProps) {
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
export default TorIcon;
