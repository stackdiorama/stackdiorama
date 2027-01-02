import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface VirtualBoxIconProps extends IconProps {
  variant?: "mono" | "original";
}

export const VirtualBoxIconAliases: readonly string[] = ["virtualbox", "oracle vm"];

/* VirtualBox official artwork: https://commons.wikimedia.org/wiki/File:VirtualBox_2024_Logo.svg
   License/trademark: Public domain file; VirtualBox trademark of its owner. Tight viewBox -7.68 -7.68 527.36 453.16; wide aspect kept.
   Original keeps real brand colors; mono is currentColor with surface knockouts. */
const artwork = "<svg x=\"0\" y=\"0\" width=\"24\" height=\"24\" viewBox=\"-7.68 -7.68 527.36 453.16\" preserveAspectRatio=\"xMidYMid meet\"><style type=\"text/css\"> .virtualboxicon-st0{fill:#F29111;} .virtualboxicon-st1{fill:#00758A;} </style><g><path class=\"virtualboxicon-st0\" d=\"M330.6 0 l-51.2 176.3 H512 v-113 c0 -18.7 -8 -35.6 -20.8 -47.1 c-5.4 -4.9 -11.5 -8.8 -18.1 -11.5 C465.7 1.6 457 0 449 0 H330.6 z M375.6 60 h74.2 c1.3 0 2.4 1.1 2.4 2.4 c0 0 0 0 0 0 v54 h-92.9 L375.6 60 z\"/><path class=\"virtualboxicon-st1\" d=\"M0 0 l110.6 389.9 c2.8 9.7 5.3 14.8 9 20.2 c1.3 2 2.8 3.8 4.3 5.6 c3.7 4.4 7.9 8.1 12.6 11.2 c5.2 3.5 10.4 6.1 16.3 8 c6.9 2.2 13 2.9 21.2 2.9 h92.3 l40.9 -141.4 h145 v79 c0 1.3 -1.1 2.4 -2.4 2.4 l0 0 H345.7 l-17.4 60 h120.6 c16.4 0 30.6 -5.8 41.6 -15.5 c13.2 -11.6 21.5 -28 21.5 -47.7 V236.4 H262 l-40.9 141.4 h-51.7 L79.3 60 h62.3 l33 116.3 h62.2 L186.8 0 H0 z\"/></g></svg>";
const monoArtwork = "<svg x=\"0\" y=\"0\" width=\"24\" height=\"24\" viewBox=\"-7.68 -7.68 527.36 453.16\" preserveAspectRatio=\"xMidYMid meet\" fill=\"currentColor\"><style type=\"text/css\"> .virtualboxicon-st0{fill:currentColor;fill-opacity:0.45;} .virtualboxicon-st1{fill:currentColor;fill-opacity:1.00;} </style><g><path class=\"virtualboxicon-st0\" d=\"M330.6 0 l-51.2 176.3 H512 v-113 c0 -18.7 -8 -35.6 -20.8 -47.1 c-5.4 -4.9 -11.5 -8.8 -18.1 -11.5 C465.7 1.6 457 0 449 0 H330.6 z M375.6 60 h74.2 c1.3 0 2.4 1.1 2.4 2.4 c0 0 0 0 0 0 v54 h-92.9 L375.6 60 z\"/><path class=\"virtualboxicon-st1\" d=\"M0 0 l110.6 389.9 c2.8 9.7 5.3 14.8 9 20.2 c1.3 2 2.8 3.8 4.3 5.6 c3.7 4.4 7.9 8.1 12.6 11.2 c5.2 3.5 10.4 6.1 16.3 8 c6.9 2.2 13 2.9 21.2 2.9 h92.3 l40.9 -141.4 h145 v79 c0 1.3 -1.1 2.4 -2.4 2.4 l0 0 H345.7 l-17.4 60 h120.6 c16.4 0 30.6 -5.8 41.6 -15.5 c13.2 -11.6 21.5 -28 21.5 -47.7 V236.4 H262 l-40.9 141.4 h-51.7 L79.3 60 h62.3 l33 116.3 h62.2 L186.8 0 H0 z\"/></g></svg>";

export function VirtualBoxIcon({ size = 24, width, height, variant = "mono", style, ...props }: VirtualBoxIconProps) {
  const html = variant === "original" ? artwork : monoArtwork;
  return (
    <svg
      viewBox="0 0 24 24"
      width={width ?? size}
      height={height ?? size}
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      style={variant === "original" ? { color: "#F29111", ...style } : style}
      dangerouslySetInnerHTML={{ __html: html }}
      {...safeIconProps(props)}
    />
  );
}
export default VirtualBoxIcon;
