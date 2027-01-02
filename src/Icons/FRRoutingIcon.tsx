import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface FRRoutingIconProps extends IconProps {
  variant?: "mono" | "original";
}

export const FRRoutingIconAliases: readonly string[] = ["frrouting", "frr", "quagga"];

/* FRRouting official artwork: https://github.com/FRRouting/frr/blob/master/doc/figures/frr-icon.svg
   License/trademark: GPL-2.0 project artwork; FRRouting trademark of its owner. Tight viewBox -3.97 -3.97 263.09 272.28; wide aspect kept.
   Original keeps real brand colors; mono is currentColor with surface knockouts. */
const artwork = "<svg x=\"0\" y=\"0\" width=\"24\" height=\"24\" viewBox=\"-3.97 -3.97 263.09 272.28\" preserveAspectRatio=\"xMidYMid meet\"><defs /><g transform=\"matrix(1.25,0,0,-1.25,0,264.35)\" ><g transform=\"scale(0.1,0.1)\" ><path style=\"fill:#f36f16;fill-opacity:1;fill-rule:nonzero;stroke:none\" d=\"m 260.98 905.71 c 0 -431.5 345.22 -786.52 788.87 -832.27 l 0 290.46 c -274.8 44.07 -483.91 269.54 -484.48 541.81 0.56 272.25 209.68 497.82 484.48 541.85 l 0 290.5 C 606.21 1692.18 261.06 1337.24 260.98 905.71\" /><path style=\"fill:#f36f16;fill-opacity:1;fill-rule:nonzero;stroke:none\" d=\"m 709.86 908.89 c 0 -197.12 146.3 -362.24 343.65 -408.47 l 0 816.94 C 856.16 1271.14 709.86 1106.06 709.86 908.89\" /><path style=\"fill:#f36f16;fill-opacity:1;fill-rule:nonzero;stroke:none\" d=\"m 748.03 2114.83 1.4 -202.42 C 349.34 1773.27 53.46 1430.82 2.74 1017.01 L 0 994.96 l 133.66 0 2.31 17.32 c 60.75 449.24 447.25 801.35 928.93 838.53 l 19.35 1.55 -336.21 262.47\" /><path style=\"fill:#393536;fill-opacity:1;fill-rule:nonzero;stroke:none\" d=\"m 1395.52 1123.39 c 0 -51.43 -41.66 -93.14 -93.14 -93.14 -51.42 0 -93.17 41.71 -93.17 93.14 0 51.46 41.75 93.19 93.17 93.19 51.48 0 93.14 -41.73 93.14 -93.19\" /><path style=\"fill:#f36f16;fill-opacity:1;fill-rule:nonzero;stroke:none\" d=\"m 1529.56 476.52 49.41 -72.37 c 118.33 73.59 206.07 171.12 264.08 280.27 l -90.08 18.26 C 1701.77 615.23 1627.9 537.19 1529.56 476.52 Z m 338.86 848.67 -95.9 0 c 44.87 -92.73 68.09 -194.02 68.42 -295.5 0 -11.12 -0.48 -22.22 -1.06 -33.31 l 80.2 -75.58 c 5.3 36.1 8.22 72.5 8.14 108.89 0.34 100.55 -20.33 201.15 -59.8 295.5\" /><path style=\"fill:#f36f16;fill-opacity:1;fill-rule:nonzero;stroke:none\" d=\"m 1663.19 790.07 378.12 -76.73 -321 302.64 c 0.23 6.25 0.73 12.42 0.73 18.71 0 284.04 -218.31 520.69 -508.02 574.72 l 0 -127.07 c 215.24 -51.78 373.82 -232.3 374.38 -447.49 -0.56 -215.42 -159.14 -395.9 -374.38 -447.71 l 0 -127.13 C 1214.79 460.29 1537.38 0 1537.38 0 l 164.55 0 -353.76 500.42 c 139.05 58.22 251.25 161.49 315.02 289.65\" /></g></g></svg>";
const monoArtwork = "<svg x=\"0\" y=\"0\" width=\"24\" height=\"24\" viewBox=\"-3.97 -3.97 263.09 272.28\" preserveAspectRatio=\"xMidYMid meet\" fill=\"currentColor\"><defs /><g transform=\"matrix(1.25,0,0,-1.25,0,264.35)\" ><g transform=\"scale(0.1,0.1)\" ><path style=\"fill:currentColor;fill-opacity:0.45;fill-rule:nonzero;stroke:none\" d=\"m 260.98 905.71 c 0 -431.5 345.22 -786.52 788.87 -832.27 l 0 290.46 c -274.8 44.07 -483.91 269.54 -484.48 541.81 0.56 272.25 209.68 497.82 484.48 541.85 l 0 290.5 C 606.21 1692.18 261.06 1337.24 260.98 905.71\" /><path style=\"fill:currentColor;fill-opacity:0.45;fill-rule:nonzero;stroke:none\" d=\"m 709.86 908.89 c 0 -197.12 146.3 -362.24 343.65 -408.47 l 0 816.94 C 856.16 1271.14 709.86 1106.06 709.86 908.89\" /><path style=\"fill:currentColor;fill-opacity:0.45;fill-rule:nonzero;stroke:none\" d=\"m 748.03 2114.83 1.4 -202.42 C 349.34 1773.27 53.46 1430.82 2.74 1017.01 L 0 994.96 l 133.66 0 2.31 17.32 c 60.75 449.24 447.25 801.35 928.93 838.53 l 19.35 1.55 -336.21 262.47\" /><path style=\"fill:currentColor;fill-opacity:1.00;fill-rule:nonzero;stroke:none\" d=\"m 1395.52 1123.39 c 0 -51.43 -41.66 -93.14 -93.14 -93.14 -51.42 0 -93.17 41.71 -93.17 93.14 0 51.46 41.75 93.19 93.17 93.19 51.48 0 93.14 -41.73 93.14 -93.19\" /><path style=\"fill:currentColor;fill-opacity:0.45;fill-rule:nonzero;stroke:none\" d=\"m 1529.56 476.52 49.41 -72.37 c 118.33 73.59 206.07 171.12 264.08 280.27 l -90.08 18.26 C 1701.77 615.23 1627.9 537.19 1529.56 476.52 Z m 338.86 848.67 -95.9 0 c 44.87 -92.73 68.09 -194.02 68.42 -295.5 0 -11.12 -0.48 -22.22 -1.06 -33.31 l 80.2 -75.58 c 5.3 36.1 8.22 72.5 8.14 108.89 0.34 100.55 -20.33 201.15 -59.8 295.5\" /><path style=\"fill:currentColor;fill-opacity:0.45;fill-rule:nonzero;stroke:none\" d=\"m 1663.19 790.07 378.12 -76.73 -321 302.64 c 0.23 6.25 0.73 12.42 0.73 18.71 0 284.04 -218.31 520.69 -508.02 574.72 l 0 -127.07 c 215.24 -51.78 373.82 -232.3 374.38 -447.49 -0.56 -215.42 -159.14 -395.9 -374.38 -447.71 l 0 -127.13 C 1214.79 460.29 1537.38 0 1537.38 0 l 164.55 0 -353.76 500.42 c 139.05 58.22 251.25 161.49 315.02 289.65\" /></g></g></svg>";

export function FRRoutingIcon({ size = 24, width, height, variant = "mono", style, ...props }: FRRoutingIconProps) {
  const html = variant === "original" ? artwork : monoArtwork;
  return (
    <svg
      viewBox="0 0 24 24"
      width={width ?? size}
      height={height ?? size}
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      style={variant === "original" ? { color: "#f36f16", ...style } : style}
      dangerouslySetInnerHTML={{ __html: html }}
      {...safeIconProps(props)}
    />
  );
}
export default FRRoutingIcon;
