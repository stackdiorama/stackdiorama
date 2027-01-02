import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface MedianovaIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Official Medianova symbol artwork from medianova.com (favicon.svg; trademark of Medianova).
   Mono renders one currentColor with artwork segments kept apart by
   opacity or surface gaps; Original Logo uses the brand colors.
   Per-file tree-shakeable. */
const monoArtwork = "<path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M5.78742 5.53935L5.76577 5.56101L0 2.19231V0H2.55162L5.78742 5.53935ZM3.00347 10.6997L4.17002 9.53315L0 4.36099V3.70537L6.28259 7.42058L7.60368 6.10047L3.99577 0H4.77051L9.71625 3.98691L10.9261 2.77607L7.32411 0H15.5007L13.2858 17H7.18727C2.36852 17.001 0 15.5814 0 11.7737V6.80433L3.00347 10.6997Z\" fill=\"currentColor\"/>";
const originalArtwork = "<path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M5.78742 5.53935L5.76577 5.56101L0 2.19231V0H2.55162L5.78742 5.53935ZM3.00347 10.6997L4.17002 9.53315L0 4.36099V3.70537L6.28259 7.42058L7.60368 6.10047L3.99577 0H4.77051L9.71625 3.98691L10.9261 2.77607L7.32411 0H15.5007L13.2858 17H7.18727C2.36852 17.001 0 15.5814 0 11.7737V6.80433L3.00347 10.6997Z\" fill=\"#EC2027\"/>";

export function MedianovaIcon({ size = 24, width, height, variant = "mono", style, ...props }: MedianovaIconProps) {
  return (
    <svg viewBox="0 0 15.5 17" width={width ?? size} height={height ?? size}
      preserveAspectRatio="xMidYMid meet" aria-hidden="true" style={style}
      dangerouslySetInnerHTML={{ __html: variant === "original" ? originalArtwork : monoArtwork }} {...safeIconProps(props)} />
  );
}

export default MedianovaIcon;
