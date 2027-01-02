import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface GoProIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Official GoPro artwork: Wikimedia Commons file "GoPro logo light.svg"
   (public domain text logo; the GoPro trademark remains with
   its owner). Source: https://commons.wikimedia.org/wiki/File:GoPro_logo_light.svg
   Original keeps the real brand colors and the wide aspect ratio with a
   tight viewBox. Mono keeps the same geometry in one currentColor, with
   white details knocked out to the surface. */
const artwork = "<g><defs><rect id=\"stackdio-gopro-SVGID_1_\" y=\"0\" width=\"77.1\" height=\"23.6\"/></defs><clipPath id=\"stackdio-gopro-SVGID_2_\"><use href=\"#stackdio-gopro-SVGID_1_\"/></clipPath><path d=\"M28,8.9h-4.1c-1.9,0-2.8-0.3-2.8-1V4.7c0-0.6,0.9-1,2.8-1H28c1.9,0,2.8,0.3,2.8,1v3.2 C30.8,8.6,29.9,8.9,28,8.9 M28,10.4c3.4,0,5.1-0.9,5.1-2.6v-3c0-1.8-1.7-2.6-5.1-2.6h-4.1c-3.4,0-5.1,0.9-5.1,2.6v3 c0,1.8,1.7,2.6,5.1,2.6H28z\" clip-path=\"url(#stackdio-gopro-SVGID_2_)\"/><path d=\"M72,8.9h-4.1c-1.9,0-2.8-0.3-2.8-1V4.7c0-0.6,0.9-1,2.8-1H72c1.9,0,2.8,0.3,2.8,1v3.2 C74.8,8.6,73.9,8.9,72,8.9 M72,10.4c3.4,0,5.1-0.9,5.1-2.6v-3c0-1.8-1.7-2.6-5.1-2.6h-4.1c-3.4,0-5.1,0.9-5.1,2.6v3 c0,1.8,1.7,2.6,5.1,2.6H72z\" clip-path=\"url(#stackdio-gopro-SVGID_2_)\"/><path d=\"M16.5,7.8V5.7c0-0.4-0.3-0.6-0.9-0.6h-5c-0.5,0-0.8,0.4-0.8,0.8s0.4,0.8,0.8,0.8H14v1.1c0,0.3-0.4,0.7-1.2,0.8 c-0.6,0.2-1.1,0.2-1.6,0.2H5.7c-2.2,0-3.3-0.4-3.3-1.1V2.6c0-0.7,1.3-1,3.9-1h1.5c0.6,0,0.9-0.3,0.9-0.8C8.8,0.3,8.5,0,7.9,0H5.7 C4.4,0,3.2,0.1,2.1,0.5C0.8,0.9,0,1.6,0,2.6v5.2c0,1,0.7,1.7,2,2.1c1,0.3,2.2,0.5,3.7,0.5h5.5c1.3,0,2.5-0.2,3.4-0.5 C15.8,9.4,16.5,8.7,16.5,7.8\" clip-path=\"url(#stackdio-gopro-SVGID_2_)\"/><path d=\"M49.8,4.1c0,0.8-1.1,1.1-3.2,1.1H38V1.5h8.6c2.1,0,3.2,0.2,3.2,1.1V4.1z M50.1,0.4C49.1,0.2,48,0,46.6,0H36.3 c-0.4,0-0.7,0.3-0.7,0.7v9.1c0,0.5,0.3,0.7,0.9,0.7h0.7c0.6,0,0.9-0.2,0.9-0.7V6.7h8.6c1.5,0,2.6-0.2,3.6-0.5c1.3-0.5,2-1.2,2-2.3 V2.3C52.2,1.5,51.5,0.9,50.1,0.4\" clip-path=\"url(#stackdio-gopro-SVGID_2_)\"/><path d=\"M60.3,2.2c-2.1,0-3,0-4.3,0.5c-1.2,0.5-1.7,1.3-1.7,2.1v5c0,0.4,0.3,0.7,0.8,0.7h0.7c0.5,0,0.8-0.2,0.8-0.7v-5 c0-0.7,0.9-1,2.7-1h1c0.6,0,0.9-0.3,0.9-0.8C61.1,2.5,60.8,2.2,60.3,2.2\" clip-path=\"url(#stackdio-gopro-SVGID_2_)\"/></g><rect y=\"13\" width=\"16.7\" height=\"10.6\" fill=\"#109DD9\"/><rect x=\"20.1\" y=\"13\" width=\"16.7\" height=\"10.6\" fill=\"#109DD9\"/><rect x=\"40.2\" y=\"13\" width=\"16.7\" height=\"10.6\" fill=\"#075DAA\"/><rect x=\"60.3\" y=\"13\" width=\"16.7\" height=\"10.6\" fill=\"#E8E8EA\"/>";

/* Mono: same official geometry recolored by luminance, so gradient
   shading and light details stay readable in one currentColor. */
const monoArtwork = "<g><defs><rect id=\"stackdio-gopro-SVGID_1_\" y=\"0\" width=\"77.1\" height=\"23.6\"/></defs><clipPath id=\"stackdio-gopro-SVGID_2_\"><use href=\"#stackdio-gopro-SVGID_1_\"/></clipPath><path d=\"M28,8.9h-4.1c-1.9,0-2.8-0.3-2.8-1V4.7c0-0.6,0.9-1,2.8-1H28c1.9,0,2.8,0.3,2.8,1v3.2 C30.8,8.6,29.9,8.9,28,8.9 M28,10.4c3.4,0,5.1-0.9,5.1-2.6v-3c0-1.8-1.7-2.6-5.1-2.6h-4.1c-3.4,0-5.1,0.9-5.1,2.6v3 c0,1.8,1.7,2.6,5.1,2.6H28z\" clip-path=\"url(#stackdio-gopro-SVGID_2_)\"/><path d=\"M72,8.9h-4.1c-1.9,0-2.8-0.3-2.8-1V4.7c0-0.6,0.9-1,2.8-1H72c1.9,0,2.8,0.3,2.8,1v3.2 C74.8,8.6,73.9,8.9,72,8.9 M72,10.4c3.4,0,5.1-0.9,5.1-2.6v-3c0-1.8-1.7-2.6-5.1-2.6h-4.1c-3.4,0-5.1,0.9-5.1,2.6v3 c0,1.8,1.7,2.6,5.1,2.6H72z\" clip-path=\"url(#stackdio-gopro-SVGID_2_)\"/><path d=\"M16.5,7.8V5.7c0-0.4-0.3-0.6-0.9-0.6h-5c-0.5,0-0.8,0.4-0.8,0.8s0.4,0.8,0.8,0.8H14v1.1c0,0.3-0.4,0.7-1.2,0.8 c-0.6,0.2-1.1,0.2-1.6,0.2H5.7c-2.2,0-3.3-0.4-3.3-1.1V2.6c0-0.7,1.3-1,3.9-1h1.5c0.6,0,0.9-0.3,0.9-0.8C8.8,0.3,8.5,0,7.9,0H5.7 C4.4,0,3.2,0.1,2.1,0.5C0.8,0.9,0,1.6,0,2.6v5.2c0,1,0.7,1.7,2,2.1c1,0.3,2.2,0.5,3.7,0.5h5.5c1.3,0,2.5-0.2,3.4-0.5 C15.8,9.4,16.5,8.7,16.5,7.8\" clip-path=\"url(#stackdio-gopro-SVGID_2_)\"/><path d=\"M49.8,4.1c0,0.8-1.1,1.1-3.2,1.1H38V1.5h8.6c2.1,0,3.2,0.2,3.2,1.1V4.1z M50.1,0.4C49.1,0.2,48,0,46.6,0H36.3 c-0.4,0-0.7,0.3-0.7,0.7v9.1c0,0.5,0.3,0.7,0.9,0.7h0.7c0.6,0,0.9-0.2,0.9-0.7V6.7h8.6c1.5,0,2.6-0.2,3.6-0.5c1.3-0.5,2-1.2,2-2.3 V2.3C52.2,1.5,51.5,0.9,50.1,0.4\" clip-path=\"url(#stackdio-gopro-SVGID_2_)\"/><path d=\"M60.3,2.2c-2.1,0-3,0-4.3,0.5c-1.2,0.5-1.7,1.3-1.7,2.1v5c0,0.4,0.3,0.7,0.8,0.7h0.7c0.5,0,0.8-0.2,0.8-0.7v-5 c0-0.7,0.9-1,2.7-1h1c0.6,0,0.9-0.3,0.9-0.8C61.1,2.5,60.8,2.2,60.3,2.2\" clip-path=\"url(#stackdio-gopro-SVGID_2_)\"/></g><rect y=\"13\" width=\"16.7\" height=\"10.6\" fill=\"currentColor\" fill-opacity=\"0.71\"/><rect x=\"20.1\" y=\"13\" width=\"16.7\" height=\"10.6\" fill=\"currentColor\" fill-opacity=\"0.71\"/><rect x=\"40.2\" y=\"13\" width=\"16.7\" height=\"10.6\" fill=\"currentColor\" fill-opacity=\"0.83\"/><rect x=\"60.3\" y=\"13\" width=\"16.7\" height=\"10.6\" fill=\"currentColor\" fill-opacity=\"0.66\"/>";

export function GoProIcon({ size = 24, width, height, variant = "mono", style, ...props }: GoProIconProps) {
  const html = variant === "original" ? artwork : monoArtwork;
  return (
    <svg viewBox="-0.463 -0.491 78.025 24.839" width={width ?? (typeof size === "number" ? size * 3.141 : size)} height={height ?? size}
      preserveAspectRatio="xMidYMid meet" aria-hidden="true" fill="currentColor"
      style={{ color: variant === "original" ? "#000000" : undefined, ...style }}
      dangerouslySetInnerHTML={{ __html: html }} {...safeIconProps(props)} />
  );
}
export default GoProIcon;
