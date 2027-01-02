import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface CloudflareWorkersIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Official Cloudflare Workers brand artwork path (Simple Icons, viewBox 0 0 24 24).
   Mono renders one currentColor; Original Logo uses the brand color. */
const artwork = "<path fill=\"currentColor\" stroke=\"none\" d=\"m8.213.063 8.879 12.136-8.67 11.739h2.476l8.665-11.735-8.89-12.14Zm4.728 0 9.02 11.992-9.018 11.883h2.496L24 12.656v-1.199L15.434.063ZM7.178 2.02.01 11.398l-.01 1.2 7.203 9.644 1.238-1.676-6.396-8.556 6.361-8.313Z\"/>";

export function CloudflareWorkersIcon({ size = 24, width, height, variant = "mono", style, ...props }: CloudflareWorkersIconProps) {
  return (
    <svg viewBox="0 0 24 24" width={width ?? size} height={height ?? size}
      preserveAspectRatio="xMidYMid meet" aria-hidden="true" style={variant === "original" ? { color: "#F38020", ...style } : style}
      dangerouslySetInnerHTML={{ __html: artwork }} {...safeIconProps(props)} />
  );
}
export default CloudflareWorkersIcon;
