import { paymentMono } from "./PaymentMono";
import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface LibreWolfIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Official artwork: Wikimedia Commons / Wikipedia file
   "LibreWolf icon.svg" (inspected SVG paths, SVGO-optimized only). */
const artwork = "<svg x=\"0\" y=\"0\" width=\"24\" height=\"24\" viewBox=\"0 0 67.73 67.73\" preserveAspectRatio=\"xMidYMid meet\"><g fill=\"#000\" stroke=\"none\"><g transform=\"translate(-42.1 -153.9)\"><circle cx=\"75.97\" cy=\"187.76\" r=\"33.87\" style=\"fill:#00acff;fill-opacity:1;stroke:none;stroke-width:.53545821;stroke-miterlimit:4;stroke-dasharray:none\"/><path d=\"M72.54 214.68c-4.74-.61-9.28-2.5-13.24-5.52a35 35 0 0 1-4.77-4.8 27 27 0 0 1-5.41-12.9 36 36 0 0 1 0-7.44 27.2 27.2 0 0 1 15.2-20.73 26 26 0 0 1 11.74-2.57c7.17 0 13.53 2.57 18.68 7.54a26 26 0 0 1 5.57 7.6 25.5 25.5 0 0 1 2.71 12c0 6-1.73 11.25-5.33 16.12a33 33 0 0 1-4.55 4.79 27.3 27.3 0 0 1-13.48 5.86c-1.66.22-5.59.24-7.12.05m10.04-4.87c2.9-.91 5.27-2.14 7.55-3.92 1.2-.94 3.3-3.06 4.18-4.23 2.39-3.16 4-7.12 4.48-10.94.23-1.84.1-5.74-.25-7.43a22.6 22.6 0 0 0-6.09-11.5 21 21 0 0 0-6.06-4.5 21.6 21.6 0 0 0-10.42-2.47c-4.16 0-7.81.95-11.43 2.98a24.4 24.4 0 0 0-8.55 8.57 24 24 0 0 0-2.77 7.96 31 31 0 0 0-.01 6.82c.5 3.31 1.76 6.59 3.58 9.34 1 1.5.97 1.48 1.85.98 1.57-.9 1.98-1.34 2.83-3.01 1-1.96 2.07-3.68 3.04-4.86a9 9 0 0 0 1.83-2.92c.28-.65.79-1.61 1.12-2.13l.61-.94-.79-.78c-1.05-1.03-1.92-2.2-2.08-2.8s.03-.94.81-1.4c.8-.46 1.37-.59 3.5-.8 1.04-.12 2.17-.31 2.52-.45.36-.13 1.41-.7 2.35-1.27 2.7-1.64 2.93-1.73 4.55-1.69 1.37.03 1.37.03 2.18-.46a66 66 0 0 0 7.36-5.59 5 5 0 0 1 1.32-.9c.45.08 1.29 2.13 1.41 3.47.08.81-.08 1.62-.56 2.87-.13.35-.19.67-.13.73.13.14.6-.45.6-.76 0-.4.27-.44.62-.1.26.24.48.3 1 .3.57 0 .71.06.93.35.38.5.47 1.87.18 2.73a4.2 4.2 0 0 1-1.9 2.18 10 10 0 0 0-2.72 2.66c-.25.38-.71 1.16-1.04 1.74a29 29 0 0 1-1.2 1.96c-.66.97-1.23 2.32-1.78 4.23-.32 1.13-.35 1.42-.36 3.93-.02 3.03-.17 3.78-1 4.71a10 10 0 0 0-1.93 4.86c-.05.93-.2 1.83-.4 2.5-.09.3.08.3 1.07-.02\" style=\"fill:#fff;stroke-width:.13229167\"/><path d=\"m18.85 174.6-1.6-1.61 1.6-1.6 1.6 1.6z\" style=\"fill:#00acff;fill-opacity:1;stroke:none;stroke-width:1.5;stroke-miterlimit:4;stroke-dasharray:none\" transform=\"rotate(60 59.12 250.18)scale(.46406 1.1477)\"/></g></g></svg>";

export function LibreWolfIcon({ size = 24, width, height, variant = "mono", ...props }: LibreWolfIconProps) {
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
export default LibreWolfIcon;
