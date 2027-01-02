import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface ViteIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Real Vite logo artwork (Simple Icons, viewBox 0 0 24 24). */
const artwork = "<path fill=\"currentColor\" stroke=\"none\" d=\"M13.056 23.238a.57.57 0 0 1-1.02-.355v-5.202c0-.63-.512-1.143-1.144-1.143H5.148a.57.57 0 0 1-.464-.903l3.777-5.29c.54-.753 0-1.804-.93-1.804H.57a.574.574 0 0 1-.543-.746.6.6 0 0 1 .08-.157L5.008.78a.57.57 0 0 1 .467-.24h14.589a.57.57 0 0 1 .466.903l-3.778 5.29c-.54.755 0 1.806.93 1.806h5.745c.238 0 .424.138.513.322a.56.56 0 0 1-.063.603z\"/>";

export function ViteIcon({ size = 24, width, height, variant = "mono", style, ...props }: ViteIconProps) {
  return (
    <svg viewBox="0 0 24 24" width={width ?? size} height={height ?? size}
      preserveAspectRatio="xMidYMid meet" aria-hidden="true" style={variant === "original" ? { color: "#9135FF", ...style } : style}
      dangerouslySetInnerHTML={{ __html: artwork }} {...safeIconProps(props)} />
  );
}
export default ViteIcon;
