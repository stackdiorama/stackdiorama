import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface ElementaryOSIconProps extends IconProps {
  variant?: "mono" | "original";
}

export const ElementaryOSIconAliases: readonly string[] = ["elementary", "elementary os", "pantheon"];

/* elementary OS official artwork: https://commons.wikimedia.org/wiki/File:Elementary_logo.svg
   License/trademark: GPL file; elementary OS trademark of its owner. Tight viewBox -4.95 -4.95 617.89 617.89; wide aspect kept.
   Original keeps real brand colors; mono is currentColor with surface knockouts. */
const artwork = "<svg x=\"0\" y=\"0\" width=\"24\" height=\"24\" viewBox=\"-4.95 -4.95 617.89 617.89\" preserveAspectRatio=\"xMidYMid meet\"><g transform=\"translate(-96,-348.362)\"><path style=\"fill:#000000;fill-opacity:1;stroke:none\" d=\"M 400 100 C 234.3 100 100 234.3 100 400 100 565.7 234.3 700 400 700 565.7 700 700 565.7 700 400 700 234.3 565.7 100 400 100 z m 0 25 c 126 0 232.2 84.7 264.7 200.2 -28 57.9 -68 109.9 -116.6 152 -23.3 20.2 -48.8 38.2 -77 50.9 -28.2 12.7 -59.1 19.9 -90 18.1 -23.2 -1.3 -46.1 -7.8 -66.3 -19 53.8 -29.1 102.3 -68 142 -114.5 26.1 -30.5 48.9 -65.2 57.7 -104.4 4.4 -19.6 5.1 -40.1 1 -59.8 -4.1 -19.6 -13.2 -38.4 -26.9 -53 -13.4 -14.3 -31.1 -24.4 -50 -29.6 -18.9 -5.2 -39 -5.6 -58.3 -2.1 -38.6 7.1 -73 29.5 -100.7 57.3 -48.7 49.1 -78.8 118.3 -73.3 187.2 2.8 34.5 14.3 68.3 34.1 96.7 4.4 6.3 9.3 12.4 14.5 18.1 C 226.1 533.3 196.3 540.5 166 544.5 140 502.5 125 453 125 400 125 248.1 248.1 125 400 125 z m 1.8 55.6 c 19.3 0 38.8 5.9 54.2 17.5 13.9 10.5 24.2 25.4 30 41.8 5.8 16.4 7.3 34.2 5.3 51.5 -4 34.6 -21.4 66.3 -42.5 94.1 -37.3 49.1 -87 88.4 -142.2 115.9 -5.7 2.8 -11.4 5.5 -17.2 8.1 -12 -10.5 -22.3 -23 -30.2 -36.9 -16.4 -29 -21.8 -63.5 -18.6 -96.7 3.2 -33.2 14.6 -65.2 29.9 -94.8 17.7 -34.4 41.9 -66.9 75.8 -85.6 16.9 -9.3 36.1 -15 55.4 -14.9 z m 270.8 182.6 C 674.1 375.2 675 387.5 675 400 c 0 151.9 -123.1 275 -275 275 -85.3 0 -161.5 -38.8 -212 -99.8 31.1 -7.1 61.6 -17.2 90.8 -30.2 12.8 9.7 26.9 17.7 41.8 23.4 43.2 16.5 92.1 14.1 135.8 -1 43.7 -15.1 82.4 -42.3 116.2 -73.8 40.2 -37.6 74.1 -81.9 99.9 -130.5 z\" transform=\"translate(0,252.362)\" /></g></svg>";
const monoArtwork = "<svg x=\"0\" y=\"0\" width=\"24\" height=\"24\" viewBox=\"-4.95 -4.95 617.89 617.89\" preserveAspectRatio=\"xMidYMid meet\" fill=\"currentColor\"><g transform=\"translate(-96,-348.362)\"><path style=\"fill:currentColor;stroke:none\" d=\"M 400 100 C 234.3 100 100 234.3 100 400 100 565.7 234.3 700 400 700 565.7 700 700 565.7 700 400 700 234.3 565.7 100 400 100 z m 0 25 c 126 0 232.2 84.7 264.7 200.2 -28 57.9 -68 109.9 -116.6 152 -23.3 20.2 -48.8 38.2 -77 50.9 -28.2 12.7 -59.1 19.9 -90 18.1 -23.2 -1.3 -46.1 -7.8 -66.3 -19 53.8 -29.1 102.3 -68 142 -114.5 26.1 -30.5 48.9 -65.2 57.7 -104.4 4.4 -19.6 5.1 -40.1 1 -59.8 -4.1 -19.6 -13.2 -38.4 -26.9 -53 -13.4 -14.3 -31.1 -24.4 -50 -29.6 -18.9 -5.2 -39 -5.6 -58.3 -2.1 -38.6 7.1 -73 29.5 -100.7 57.3 -48.7 49.1 -78.8 118.3 -73.3 187.2 2.8 34.5 14.3 68.3 34.1 96.7 4.4 6.3 9.3 12.4 14.5 18.1 C 226.1 533.3 196.3 540.5 166 544.5 140 502.5 125 453 125 400 125 248.1 248.1 125 400 125 z m 1.8 55.6 c 19.3 0 38.8 5.9 54.2 17.5 13.9 10.5 24.2 25.4 30 41.8 5.8 16.4 7.3 34.2 5.3 51.5 -4 34.6 -21.4 66.3 -42.5 94.1 -37.3 49.1 -87 88.4 -142.2 115.9 -5.7 2.8 -11.4 5.5 -17.2 8.1 -12 -10.5 -22.3 -23 -30.2 -36.9 -16.4 -29 -21.8 -63.5 -18.6 -96.7 3.2 -33.2 14.6 -65.2 29.9 -94.8 17.7 -34.4 41.9 -66.9 75.8 -85.6 16.9 -9.3 36.1 -15 55.4 -14.9 z m 270.8 182.6 C 674.1 375.2 675 387.5 675 400 c 0 151.9 -123.1 275 -275 275 -85.3 0 -161.5 -38.8 -212 -99.8 31.1 -7.1 61.6 -17.2 90.8 -30.2 12.8 9.7 26.9 17.7 41.8 23.4 43.2 16.5 92.1 14.1 135.8 -1 43.7 -15.1 82.4 -42.3 116.2 -73.8 40.2 -37.6 74.1 -81.9 99.9 -130.5 z\" transform=\"translate(0,252.362)\" /></g></svg>";

export function ElementaryOSIcon({ size = 24, width, height, variant = "mono", style, ...props }: ElementaryOSIconProps) {
  const html = variant === "original" ? artwork : monoArtwork;
  return (
    <svg
      viewBox="0 0 24 24"
      width={width ?? size}
      height={height ?? size}
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      style={variant === "original" ? { color: "#000000", ...style } : style}
      dangerouslySetInnerHTML={{ __html: html }}
      {...safeIconProps(props)}
    />
  );
}
export default ElementaryOSIcon;
