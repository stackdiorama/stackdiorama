import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface AristaEOSIconProps extends IconProps {
  variant?: "mono" | "original";
}

export const AristaEOSIconAliases: readonly string[] = ["arista", "eos", "arista networks"];

/* Arista EOS official artwork: https://commons.wikimedia.org/wiki/File:Arista-networks-logo.svg
   License/trademark: Public domain file; Arista EOS trademark of its owner. Tight viewBox -16.72 -16.72 1148.45 208.45; wide aspect kept.
   Original keeps real brand colors; mono is currentColor with surface knockouts. */
const artwork = "<svg x=\"0\" y=\"0\" width=\"24\" height=\"24\" viewBox=\"-16.72 -16.72 1148.45 208.45\" preserveAspectRatio=\"xMidYMid meet\"><g><g><g><path fill=\"#16325B\" d=\"M391 103.4 c37 0 55.5 -25.7 55.5 -51.4 c0 -25.7 -18.5 -50.4 -57.5 -50.4 c-28.8 -1 -134.6 -1 -134.6 -1 v173.7 h32.9 V28.4 c25.7 0 90.4 0 103.8 0 c18.5 0 27.7 6.2 27.7 23.6 c0 14.4 -9.2 22.6 -26.7 22.6 h-86.3 l102.8 98.6 h40.1 l-74 -71.9 C381.8 103.4 390 103.4 391 103.4 z\"/><rect x=\"480.43\" y=\"0.67\" fill=\"#16325B\" width=\"31.86\" height=\"173.66\"/><polygon fill=\"#16325B\" points=\"916.1 27.4 916.1 0.7 848.3 0.7 816.5 0.7 759.9 0.7 741.4 27.4 816.5 27.4 816.5 174.3 848.3 174.3 848.3 27.4\"/><path fill=\"#16325B\" d=\"M678.8 72.6 c-16.4 0 -57.5 0 -81.2 0 c-16.4 0 -25.7 -7.2 -25.7 -21.6 c0 -16.4 11.3 -23.6 25.7 -23.6 c22.6 0 111 0 111 0 l14.4 -26.7 c0 0 -107.9 0 -126.4 0 c-28.8 0 -52.4 21.6 -52.4 51.4 c0 26.7 22.6 48.3 53.4 48.3 c17.5 0 69.9 0 81.2 0 c18.5 0 28.8 8.2 28.8 23.6 c0 13.4 -11.3 22.6 -28.8 22.6 H566.7 l-16.4 27.7 c0 0 98.6 0 132.6 0 c33.9 0 52.4 -24.7 52.4 -52.4 C735.3 96.2 713.7 72.6 678.8 72.6 z\"/><path fill=\"#16325B\" d=\"M104.3 12 C97.1 23.3 1.6 174.3 1.6 174.3 h33.9 l31.9 -51.4 h67.8 l17.5 -27.7 H84.8 l37 -59.6 l86.3 137.7 h33.9 c0 0 -94.5 -149 -102.8 -162.4 C130 -2.4 113.6 -1.4 104.3 12 z\"/><path fill=\"#16325B\" d=\"M1079.5 174.3 h33.9 c0 0 -94.5 -149 -102.8 -162.4 c-9.2 -15.4 -25.7 -14.4 -34.9 -1 c-7.2 11.3 -102.8 162.4 -102.8 162.4 h33.9 l31.9 -51.4 h68.9 l17.5 -27.7 h-67.8 l37 -59.6 L1079.5 174.3 z\"/></g></g></g></svg>";
const monoArtwork = "<svg x=\"0\" y=\"0\" width=\"24\" height=\"24\" viewBox=\"-16.72 -16.72 1148.45 208.45\" preserveAspectRatio=\"xMidYMid meet\" fill=\"currentColor\"><g><g><g><path fill=\"currentColor\" d=\"M391 103.4 c37 0 55.5 -25.7 55.5 -51.4 c0 -25.7 -18.5 -50.4 -57.5 -50.4 c-28.8 -1 -134.6 -1 -134.6 -1 v173.7 h32.9 V28.4 c25.7 0 90.4 0 103.8 0 c18.5 0 27.7 6.2 27.7 23.6 c0 14.4 -9.2 22.6 -26.7 22.6 h-86.3 l102.8 98.6 h40.1 l-74 -71.9 C381.8 103.4 390 103.4 391 103.4 z\"/><rect x=\"480.43\" y=\"0.67\" fill=\"currentColor\" width=\"31.86\" height=\"173.66\"/><polygon fill=\"currentColor\" points=\"916.1 27.4 916.1 0.7 848.3 0.7 816.5 0.7 759.9 0.7 741.4 27.4 816.5 27.4 816.5 174.3 848.3 174.3 848.3 27.4\"/><path fill=\"currentColor\" d=\"M678.8 72.6 c-16.4 0 -57.5 0 -81.2 0 c-16.4 0 -25.7 -7.2 -25.7 -21.6 c0 -16.4 11.3 -23.6 25.7 -23.6 c22.6 0 111 0 111 0 l14.4 -26.7 c0 0 -107.9 0 -126.4 0 c-28.8 0 -52.4 21.6 -52.4 51.4 c0 26.7 22.6 48.3 53.4 48.3 c17.5 0 69.9 0 81.2 0 c18.5 0 28.8 8.2 28.8 23.6 c0 13.4 -11.3 22.6 -28.8 22.6 H566.7 l-16.4 27.7 c0 0 98.6 0 132.6 0 c33.9 0 52.4 -24.7 52.4 -52.4 C735.3 96.2 713.7 72.6 678.8 72.6 z\"/><path fill=\"currentColor\" d=\"M104.3 12 C97.1 23.3 1.6 174.3 1.6 174.3 h33.9 l31.9 -51.4 h67.8 l17.5 -27.7 H84.8 l37 -59.6 l86.3 137.7 h33.9 c0 0 -94.5 -149 -102.8 -162.4 C130 -2.4 113.6 -1.4 104.3 12 z\"/><path fill=\"currentColor\" d=\"M1079.5 174.3 h33.9 c0 0 -94.5 -149 -102.8 -162.4 c-9.2 -15.4 -25.7 -14.4 -34.9 -1 c-7.2 11.3 -102.8 162.4 -102.8 162.4 h33.9 l31.9 -51.4 h68.9 l17.5 -27.7 h-67.8 l37 -59.6 L1079.5 174.3 z\"/></g></g></g></svg>";

export function AristaEOSIcon({ size = 24, width, height, variant = "mono", style, ...props }: AristaEOSIconProps) {
  const html = variant === "original" ? artwork : monoArtwork;
  return (
    <svg
      viewBox="0 0 24 24"
      width={width ?? size}
      height={height ?? size}
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      style={variant === "original" ? { color: "#16325B", ...style } : style}
      dangerouslySetInnerHTML={{ __html: html }}
      {...safeIconProps(props)}
    />
  );
}
export default AristaEOSIcon;
