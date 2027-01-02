import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";
import { paymentMono } from "./PaymentMono";

export interface AmdIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Official AMD artwork: Wikimedia Commons file "AMD Logo.svg"
   (public domain text logo; the AMD trademark remains with
   its owner). Source: https://commons.wikimedia.org/wiki/File:AMD_Logo.svg
   Original keeps the real brand colors and the wide aspect ratio with a
   tight viewBox. Mono keeps the same geometry in one currentColor, with
   white details knocked out to the surface. */
const artwork = "<path d=\"M187.888 178.122H143.52l-13.573-32.738H56.003l-12.366 32.738H0L66.667 12.776h47.761zM91.155 52.286L66.912 116.53h50.913zm257.901-39.51h35.88v165.346h-41.219V74.842l-44.608 51.877h-6.301l-44.605-51.877V178.12h-41.219V12.776h35.88l53.092 61.336zm140.319 0c60.364 0 91.391 37.573 91.391 82.909 0 47.517-30.058 82.437-96 82.437h-68.369V12.776zm-31.762 135.041h26.906c41.457 0 53.823-28.129 53.823-52.377 0-28.368-15.276-52.363-54.308-52.363h-26.422v104.74zm205.156-95.836L610.797 0H800v189.21l-51.972-51.975V51.981zm-.061 10.416L609.2 115.903v74.899h74.889l53.505-53.506h-74.886z\"/>";

export function AmdIcon({ size = 24, width, height, variant = "mono", style, ...props }: AmdIconProps) {
  const html = variant === "original" ? artwork : paymentMono(artwork);
  return (
    <svg viewBox="-4.8 -5.393 809.6 201.588" width={width ?? (typeof size === "number" ? size * 4.0 : size)} height={height ?? size}
      preserveAspectRatio="xMidYMid meet" aria-hidden="true" fill="currentColor"
      style={{ color: variant === "original" ? "#000000" : undefined, ...style }}
      dangerouslySetInnerHTML={{ __html: html }} {...safeIconProps(props)} />
  );
}
export default AmdIcon;
