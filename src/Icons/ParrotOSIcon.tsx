import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface ParrotOSIconProps extends IconProps {
  variant?: "mono" | "original";
}

export const ParrotOSIconAliases: readonly string[] = ["parrot", "parrot os", "parrot security"];

/* Parrot OS official artwork: https://commons.wikimedia.org/wiki/File:Parrot_OS_logo,_2023.svg
   License/trademark: GPL file; Parrot OS trademark of its owner. Tight viewBox -2.62 -2.62 180.25 180.25; wide aspect kept.
   Original keeps real brand colors; mono is currentColor with surface knockouts. */
const artwork = "<svg x=\"0\" y=\"0\" width=\"24\" height=\"24\" viewBox=\"-2.62 -2.62 180.25 180.25\" preserveAspectRatio=\"xMidYMid meet\"><style type=\"text/css\"> .parrotosicon-st0{fill:#15E0ED;} .parrotosicon-st1{fill:url(#parrotosicon-SVGID_1_);} </style><circle class=\"parrotosicon-st0\" cx=\"87.5\" cy=\"87.5\" r=\"87.5\"/><linearGradient id=\"parrotosicon-SVGID_1_\" gradientUnits=\"userSpaceOnUse\" x1=\"61.33\" y1=\"97.57\" x2=\"167.61\" y2=\"91.57\"><stop offset=\"0\" style=\"stop-color:#000000;stop-opacity:0.9\"/><stop offset=\"8.563758e-02\" style=\"stop-color:#000909;stop-opacity:0.8229\"/><stop offset=\"0.2278\" style=\"stop-color:#002023;stop-opacity:0.695\"/><stop offset=\"0.4089\" style=\"stop-color:#00464C;stop-opacity:0.532\"/><stop offset=\"0.6218\" style=\"stop-color:#007A85;stop-opacity:0.3404\"/><stop offset=\"0.8587\" style=\"stop-color:#00BCCD;stop-opacity:0.1271\"/><stop offset=\"1\" style=\"stop-color:#00E7FC;stop-opacity:0\"/></linearGradient><polygon class=\"parrotosicon-st1\" points=\"60.6 31.7 141.9 19 146.8 23.2 149.4 25.6 153.4 30 156.3 33.5 159.3 37.5 162 41.6 164.4 45.8 166.2 49.3 168.2 53.7 169.9 58.1 171.5 62.8 172.9 68.6 174 73.9 174.5 78.4 175 83.7 175 89.9 174.7 94.3 174.1 100 173.4 104.4 171.9 110.6 170 116.7 168.5 120.8 166.7 124.7 164.9 128.3 162.7 132.2 160.3 136.1 156.8 141 154.4 143.9 150.4 148.3 146.2 152.4 141.1 156.7 135.8 160.4 132.8 162.4 128.3 164.9 121.7 168.2 116.6 162.4 80.6 122.1 54.6 61.3\"/><g><g><path d=\"M80.6 122.1 l36 40.3 l-12 -25.2 l11.2 11.7 L79.3 83 L95 63.4 l58.7 -24.3 L95 40.4 l38.2 -20.1 L60.6 31.7 l-6 29.6 l-29.3 1.9 l-5.1 25.1 l14.7 -12\"/></g></g></svg>";
const monoArtwork = "<svg x=\"0\" y=\"0\" width=\"24\" height=\"24\" viewBox=\"-2.62 -2.62 180.25 180.25\" preserveAspectRatio=\"xMidYMid meet\" fill=\"currentColor\"><style type=\"text/css\"> .parrotosicon-st0{fill:currentColor;fill-opacity:0.45;} .parrotosicon-st1{fill:url(#parrotosicon-SVGID_1_);} </style><circle class=\"parrotosicon-st0\" cx=\"87.5\" cy=\"87.5\" r=\"87.5\"/><linearGradient id=\"parrotosicon-SVGID_1_\" gradientUnits=\"userSpaceOnUse\" x1=\"61.33\" y1=\"97.57\" x2=\"167.61\" y2=\"91.57\"><stop offset=\"0\" style=\"stop-color:currentColor;stop-opacity:1.00;\"/><stop offset=\"8.563758e-02\" style=\"stop-color:currentColor;stop-opacity:0.98;\"/><stop offset=\"0.2278\" style=\"stop-color:currentColor;stop-opacity:0.92;\"/><stop offset=\"0.4089\" style=\"stop-color:currentColor;stop-opacity:0.83;\"/><stop offset=\"0.6218\" style=\"stop-color:currentColor;stop-opacity:0.71;\"/><stop offset=\"0.8587\" style=\"stop-color:currentColor;stop-opacity:0.55;\"/><stop offset=\"1\" style=\"stop-color:currentColor;stop-opacity:0.45;\"/></linearGradient><polygon class=\"parrotosicon-st1\" points=\"60.6 31.7 141.9 19 146.8 23.2 149.4 25.6 153.4 30 156.3 33.5 159.3 37.5 162 41.6 164.4 45.8 166.2 49.3 168.2 53.7 169.9 58.1 171.5 62.8 172.9 68.6 174 73.9 174.5 78.4 175 83.7 175 89.9 174.7 94.3 174.1 100 173.4 104.4 171.9 110.6 170 116.7 168.5 120.8 166.7 124.7 164.9 128.3 162.7 132.2 160.3 136.1 156.8 141 154.4 143.9 150.4 148.3 146.2 152.4 141.1 156.7 135.8 160.4 132.8 162.4 128.3 164.9 121.7 168.2 116.6 162.4 80.6 122.1 54.6 61.3\"/><g><g><path d=\"M80.6 122.1 l36 40.3 l-12 -25.2 l11.2 11.7 L79.3 83 L95 63.4 l58.7 -24.3 L95 40.4 l38.2 -20.1 L60.6 31.7 l-6 29.6 l-29.3 1.9 l-5.1 25.1 l14.7 -12\"/></g></g></svg>";

export function ParrotOSIcon({ size = 24, width, height, variant = "mono", style, ...props }: ParrotOSIconProps) {
  const html = variant === "original" ? artwork : monoArtwork;
  return (
    <svg
      viewBox="0 0 24 24"
      width={width ?? size}
      height={height ?? size}
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      style={variant === "original" ? { color: "#15E0ED", ...style } : style}
      dangerouslySetInnerHTML={{ __html: html }}
      {...safeIconProps(props)}
    />
  );
}
export default ParrotOSIcon;
