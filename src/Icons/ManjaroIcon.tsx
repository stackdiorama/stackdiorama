import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface ManjaroIconProps extends IconProps {
  variant?: "mono" | "original";
}

export const ManjaroIconAliases: readonly string[] = ["manjaro", "manjaro linux"];

/* Manjaro official artwork: https://commons.wikimedia.org/wiki/File:Manjaro-logo.svg
   License/trademark: Public domain file; Manjaro trademark of its owner. Tight viewBox 3.78 -0.21 6.44 14.42; wide aspect kept.
   Original keeps real brand colors; mono is currentColor with surface knockouts. */
const artwork = "<svg x=\"0\" y=\"0\" width=\"24\" height=\"24\" viewBox=\"3.78 -0.21 6.44 14.42\" preserveAspectRatio=\"xMidYMid meet\" stroke=\"#35bf5c\" stroke-width=\"4\" fill=\"none\"><path d=\"M9 2 H2 V14 2 M7 5 v9 M12 0 V14\"/></svg>";
const monoArtwork = "<svg x=\"0\" y=\"0\" width=\"24\" height=\"24\" viewBox=\"3.78 -0.21 6.44 14.42\" preserveAspectRatio=\"xMidYMid meet\" stroke=\"currentColor\" stroke-width=\"4\" fill=\"none\"><path d=\"M9 2 H2 V14 2 M7 5 v9 M12 0 V14\"/></svg>";

export function ManjaroIcon({ size = 24, width, height, variant = "mono", style, ...props }: ManjaroIconProps) {
  const html = variant === "original" ? artwork : monoArtwork;
  return (
    <svg
      viewBox="0 0 24 24"
      width={width ?? size}
      height={height ?? size}
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      style={variant === "original" ? { color: "#35bf5c", ...style } : style}
      dangerouslySetInnerHTML={{ __html: html }}
      {...safeIconProps(props)}
    />
  );
}
export default ManjaroIcon;
