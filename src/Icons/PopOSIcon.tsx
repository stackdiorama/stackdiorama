import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface PopOSIconProps extends IconProps {
  variant?: "mono" | "original";
}

export const PopOSIconAliases: readonly string[] = ["pop os", "pop!_os", "system76"];

/* Pop!_OS official artwork: https://commons.wikimedia.org/wiki/File:Pop!_OS_Icon.svg
   License/trademark: Public domain file; Pop!_OS trademark of its owner. Tight viewBox -3 -3 206 206; wide aspect kept.
   Original keeps real brand colors; mono is currentColor with surface knockouts. */
const artwork = "<svg x=\"0\" y=\"0\" width=\"24\" height=\"24\" viewBox=\"-3 -3 206 206\" preserveAspectRatio=\"xMidYMid meet\"><style type=\"text/css\"> .poposicon-st0{fill:#48B9C7;} .poposicon-st1{fill:#FFFFFF;} </style><g transform=\"matrix(0.2114,0,0,0.2114,5,4.7886)\"><g><circle class=\"poposicon-st0\" cx=\"449.4\" cy=\"450.4\" r=\"473\"/><path class=\"poposicon-st1\" d=\"M236.4 702.4 h426 c20.4 0 37 16.6 37 37 v3 c0 20.4 -16.6 37 -37 37 h-426 c-20.4 0 -37 -16.6 -37 -37 v-3 C199.4 718.9 215.9 702.4 236.4 702.4 z\"/></g><path class=\"poposicon-st1\" d=\"M512.4 333.4 c-24 51 -64 92 -120 112 l48 125 c9 23 17 47 10 69 c-7 22 -39 29 -62 5 c-44 -47 -192 -343 -203 -365 c-11 -22 -23 -40 -23 -62 c1 -33 52 -67 77 -84 c25 -17 74 -40 117 -41 s61 9 86 25 c38 25 65 64 75 109 c10 45 7 80 -5 105 M399.4 277.4 c-9 -31 -28 -61 -53 -81 c-5 -4 -11 -9 -18 -11 c-46 -15 -26 62 -19 82 c7 20 26 62 47 83 c5 5 10 9 16 10 c6 1 18 -5 23 -13 c5 -8 6 -14 6 -22 C403.7 309.4 403 293.1 399.4 277.4 z\"/><g><path class=\"poposicon-st1\" d=\"M601.4 640.4 c-2 9 -7 17 -15 22 c-8 5 -27 5 -38 -4 c-11 -9 -13 -24 -10 -36 c3 -12 13 -25 27 -29 C594.4 584.4 607.4 616.4 601.4 640.4 z\"/><path class=\"poposicon-st1\" d=\"M583.4 549.4 c-18 -7 -12 -103 5 -220 c5 -32 13 -48 22 -56 c9 -8 36 -12 52 -9 c18.4 2.7 35.5 11.1 49 24 c12 11 13 23 9 38 s-18 47 -29 70 l-28 53 C609.4 545.4 598.4 555.4 583.4 549.4 z\"/></g></g></svg>";
const monoArtwork = "<svg x=\"0\" y=\"0\" width=\"24\" height=\"24\" viewBox=\"-3 -3 206 206\" preserveAspectRatio=\"xMidYMid meet\" fill=\"currentColor\"><style type=\"text/css\"> .poposicon-st0{fill:currentColor;} .poposicon-st1{fill:var(--stackdiorama-surface, #ffffff);} </style><g transform=\"matrix(0.2114,0,0,0.2114,5,4.7886)\"><g><circle class=\"poposicon-st0\" cx=\"449.4\" cy=\"450.4\" r=\"473\"/><path class=\"poposicon-st1\" d=\"M236.4 702.4 h426 c20.4 0 37 16.6 37 37 v3 c0 20.4 -16.6 37 -37 37 h-426 c-20.4 0 -37 -16.6 -37 -37 v-3 C199.4 718.9 215.9 702.4 236.4 702.4 z\"/></g><path class=\"poposicon-st1\" d=\"M512.4 333.4 c-24 51 -64 92 -120 112 l48 125 c9 23 17 47 10 69 c-7 22 -39 29 -62 5 c-44 -47 -192 -343 -203 -365 c-11 -22 -23 -40 -23 -62 c1 -33 52 -67 77 -84 c25 -17 74 -40 117 -41 s61 9 86 25 c38 25 65 64 75 109 c10 45 7 80 -5 105 M399.4 277.4 c-9 -31 -28 -61 -53 -81 c-5 -4 -11 -9 -18 -11 c-46 -15 -26 62 -19 82 c7 20 26 62 47 83 c5 5 10 9 16 10 c6 1 18 -5 23 -13 c5 -8 6 -14 6 -22 C403.7 309.4 403 293.1 399.4 277.4 z\"/><g><path class=\"poposicon-st1\" d=\"M601.4 640.4 c-2 9 -7 17 -15 22 c-8 5 -27 5 -38 -4 c-11 -9 -13 -24 -10 -36 c3 -12 13 -25 27 -29 C594.4 584.4 607.4 616.4 601.4 640.4 z\"/><path class=\"poposicon-st1\" d=\"M583.4 549.4 c-18 -7 -12 -103 5 -220 c5 -32 13 -48 22 -56 c9 -8 36 -12 52 -9 c18.4 2.7 35.5 11.1 49 24 c12 11 13 23 9 38 s-18 47 -29 70 l-28 53 C609.4 545.4 598.4 555.4 583.4 549.4 z\"/></g></g></svg>";

export function PopOSIcon({ size = 24, width, height, variant = "mono", style, ...props }: PopOSIconProps) {
  const html = variant === "original" ? artwork : monoArtwork;
  return (
    <svg
      viewBox="0 0 24 24"
      width={width ?? size}
      height={height ?? size}
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      style={variant === "original" ? { color: "#48B9C7", ...style } : style}
      dangerouslySetInnerHTML={{ __html: html }}
      {...safeIconProps(props)}
    />
  );
}
export default PopOSIcon;
