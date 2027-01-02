import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface LeasewebIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Official Leaseweb symbol artwork (Wikimedia Commons Leaseweb logo.svg, fair use logo; trademark of Leaseweb). Symbol cropped from the lockup.
   Mono renders one currentColor with artwork segments kept apart by
   opacity or surface gaps; Original Logo uses the brand colors.
   Per-file tree-shakeable. */
const monoArtwork = "<path fill=\"currentColor\" d=\"M31.4,8.6c0,0-0.1,0-0.1,0L19.5,6.9c-0.6-0.1-1.1-0.7-1.1-1.3V0.8c0-0.5,0.3-0.8,0.7-0.8c0.1,0,0.2,0,0.3,0 	l11.8,3.8c0.5,0.2,0.9,0.8,0.9,1.4v2.4C32.2,8.2,31.8,8.6,31.4,8.6 M19.4,16.2c-0.5,0-0.9-0.4-0.9-1v-4.7c0-0.6,0.4-1.1,1-1.1 	c0,0,0.1,0,0.1,0l11.7,1c0.5,0,0.9,0.6,0.9,1.2V14c0,0.6-0.4,1.1-0.9,1.2L19.4,16.2C19.4,16.2,19.4,16.2,19.4,16.2 M19.2,25.6 	c-0.4,0-0.7-0.3-0.7-0.8V20c0-0.7,0.5-1.3,1.1-1.3L31.3,17c0,0,0.1,0,0.1,0c0.4,0,0.8,0.4,0.8,0.9v2.4c0,0.6-0.4,1.2-0.9,1.4 	l-11.8,3.8C19.4,25.5,19.3,25.6,19.2,25.6\"/> <path fill=\"currentColor\" fill-opacity=\"0.55\" d=\"M0.8,10.2C0.3,10.2,0,9.8,0,9.2V8.9c0-0.7,0.5-1.4,1-1.7l14.8-7.1C15.9,0,16,0,16.2,0c0.3,0,0.6,0.3,0.6,0.8 	v4.7c0,0.7-0.5,1.3-1,1.4L1,10.2C0.9,10.2,0.9,10.2,0.8,10.2 M15.8,16.2c0,0-0.1,0-0.1,0L1,14.3c-0.6-0.1-1-0.7-1-1.3v-0.4 	c0-0.6,0.5-1.2,1-1.3l14.7-1.9c0,0,0.1,0,0.1,0c0.5,0,0.9,0.4,0.9,1v4.7c0,0.3-0.1,0.5-0.3,0.7C16.3,16.1,16.1,16.2,15.8,16.2 	 M16.2,25.6c-0.1,0-0.2,0-0.3-0.1L1,18.4c-0.5-0.3-1-1-1-1.7v-0.4c0-0.5,0.3-0.9,0.8-0.9c0.1,0,0.1,0,0.2,0l14.7,3.3 	c0.6,0.1,1,0.8,1,1.4v4.7c0,0.2-0.1,0.4-0.2,0.6C16.5,25.5,16.3,25.6,16.2,25.6\"/> ";
const originalArtwork = "<path fill=\"#F08821\" d=\"M31.4,8.6c0,0-0.1,0-0.1,0L19.5,6.9c-0.6-0.1-1.1-0.7-1.1-1.3V0.8c0-0.5,0.3-0.8,0.7-0.8c0.1,0,0.2,0,0.3,0 	l11.8,3.8c0.5,0.2,0.9,0.8,0.9,1.4v2.4C32.2,8.2,31.8,8.6,31.4,8.6 M19.4,16.2c-0.5,0-0.9-0.4-0.9-1v-4.7c0-0.6,0.4-1.1,1-1.1 	c0,0,0.1,0,0.1,0l11.7,1c0.5,0,0.9,0.6,0.9,1.2V14c0,0.6-0.4,1.1-0.9,1.2L19.4,16.2C19.4,16.2,19.4,16.2,19.4,16.2 M19.2,25.6 	c-0.4,0-0.7-0.3-0.7-0.8V20c0-0.7,0.5-1.3,1.1-1.3L31.3,17c0,0,0.1,0,0.1,0c0.4,0,0.8,0.4,0.8,0.9v2.4c0,0.6-0.4,1.2-0.9,1.4 	l-11.8,3.8C19.4,25.5,19.3,25.6,19.2,25.6\"/> <path fill=\"#2B388A\" d=\"M0.8,10.2C0.3,10.2,0,9.8,0,9.2V8.9c0-0.7,0.5-1.4,1-1.7l14.8-7.1C15.9,0,16,0,16.2,0c0.3,0,0.6,0.3,0.6,0.8 	v4.7c0,0.7-0.5,1.3-1,1.4L1,10.2C0.9,10.2,0.9,10.2,0.8,10.2 M15.8,16.2c0,0-0.1,0-0.1,0L1,14.3c-0.6-0.1-1-0.7-1-1.3v-0.4 	c0-0.6,0.5-1.2,1-1.3l14.7-1.9c0,0,0.1,0,0.1,0c0.5,0,0.9,0.4,0.9,1v4.7c0,0.3-0.1,0.5-0.3,0.7C16.3,16.1,16.1,16.2,15.8,16.2 	 M16.2,25.6c-0.1,0-0.2,0-0.3-0.1L1,18.4c-0.5-0.3-1-1-1-1.7v-0.4c0-0.5,0.3-0.9,0.8-0.9c0.1,0,0.1,0,0.2,0l14.7,3.3 	c0.6,0.1,1,0.8,1,1.4v4.7c0,0.2-0.1,0.4-0.2,0.6C16.5,25.5,16.3,25.6,16.2,25.6\"/> ";

export function LeasewebIcon({ size = 24, width, height, variant = "mono", style, ...props }: LeasewebIconProps) {
  return (
    <svg viewBox="0 0 36.5 25.6" width={width ?? (typeof size === "number" ? size * 1.4258 : size)} height={height ?? size}
      preserveAspectRatio="xMidYMid meet" aria-hidden="true" style={style}
      dangerouslySetInnerHTML={{ __html: variant === "original" ? originalArtwork : monoArtwork }} {...safeIconProps(props)} />
  );
}

export default LeasewebIcon;
