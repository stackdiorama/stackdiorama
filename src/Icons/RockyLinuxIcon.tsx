import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface RockyLinuxIconProps extends IconProps {
  variant?: "mono" | "original";
}

export const RockyLinuxIconAliases: readonly string[] = ["rocky linux", "rocky"];

/* Rocky Linux official artwork: https://commons.wikimedia.org/wiki/File:Rocky_Linux_logo.svg
   License/trademark: CC BY-SA 4.0 file; Rocky Linux trademark of its owner. Tight viewBox -2.88 -2.88 197.76 197.76; wide aspect kept.
   Original keeps real brand colors; mono is currentColor with surface knockouts. */
const artwork = "<svg x=\"0\" y=\"0\" width=\"24\" height=\"24\" viewBox=\"-2.88 -2.88 197.76 197.76\" preserveAspectRatio=\"xMidYMid meet\"><path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M186.66 127.66 C190.12 117.75 192 107.09 192 96 C192 42.98 149.02 0 96 0 C42.98 0 0 42.98 0 96 C0 122.23 10.52 146.01 27.58 163.34 L124.96 65.96 L149 90 L186.66 127.66 ZM169.12 158.21 L124.96 114.04 L55.8 183.2 C68.03 188.85 81.65 192 96 192 C125.29 192 151.51 178.88 169.12 158.21 Z\" fill=\"#10B981\"/></svg>";
const monoArtwork = "<svg x=\"0\" y=\"0\" width=\"24\" height=\"24\" viewBox=\"-2.88 -2.88 197.76 197.76\" preserveAspectRatio=\"xMidYMid meet\" fill=\"currentColor\"><path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M186.66 127.66 C190.12 117.75 192 107.09 192 96 C192 42.98 149.02 0 96 0 C42.98 0 0 42.98 0 96 C0 122.23 10.52 146.01 27.58 163.34 L124.96 65.96 L149 90 L186.66 127.66 ZM169.12 158.21 L124.96 114.04 L55.8 183.2 C68.03 188.85 81.65 192 96 192 C125.29 192 151.51 178.88 169.12 158.21 Z\" fill=\"currentColor\"/></svg>";

export function RockyLinuxIcon({ size = 24, width, height, variant = "mono", style, ...props }: RockyLinuxIconProps) {
  const html = variant === "original" ? artwork : monoArtwork;
  return (
    <svg
      viewBox="0 0 24 24"
      width={width ?? size}
      height={height ?? size}
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      style={variant === "original" ? { color: "#10B981", ...style } : style}
      dangerouslySetInnerHTML={{ __html: html }}
      {...safeIconProps(props)}
    />
  );
}
export default RockyLinuxIcon;
