import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface WineIconProps extends IconProps {
  variant?: "mono" | "original";
}

export const WineIconAliases: readonly string[] = ["wine", "winehq"];

/* Wine official artwork: https://commons.wikimedia.org/wiki/File:WINE-Logo.svg
   License/trademark: CC BY-SA 3.0 file; Wine trademark of its owner. Tight viewBox -2.15 -2.56 248.99 402.88; wide aspect kept.
   Original keeps real brand colors; mono is currentColor with surface knockouts. */
const artwork = "<svg x=\"0\" y=\"0\" width=\"24\" height=\"24\" viewBox=\"-2.15 -2.56 248.99 402.88\" preserveAspectRatio=\"xMidYMid meet\"><defs /><g transform=\"translate(-203.391,-9.3299)\" ><path d=\"M 298.56 93.73 L 279.9 192.25 L 301.91 264.28 L 352.3 247.48 L 382.9 214.64 L 423.2 113.88 L 411.26 102.31 L 343.71 124.33 L 298.56 93.73 z\" style=\"fill:#992b2b\" /><path d=\"M 341.25 12.81 C 330.23 12.79 321.75 14.59 318.25 18.47 C 312.69 24.62 299.9 70.52 283.94 140.66 C 272.42 191.13 280.41 220.56 288.28 236.31 C 298.34 256.45 306.19 268.56 290.28 308.75 C 278.76 337.86 267.01 343.43 256.09 344.81 C 229.79 338.49 209.94 338.26 207.34 345.38 C 203.8 355.11 233.81 374.84 274.34 389.44 C 314.88 404.04 350.67 408.01 354.22 398.28 C 356.82 391.14 341.32 378.62 316.91 366.69 C 306.19 355.64 296.58 347.95 305.06 313.75 C 321.67 246.84 346.99 269.84 376.84 228.25 C 402.17 192.97 408.87 165.91 423.53 124.56 C 439.07 80.75 445.89 60.47 443.88 56.47 C 430.33 29.5 374.32 12.89 341.25 12.81 z M 343.53 22 C 355.85 22.11 371.51 24.8 384.22 29.34 C 411.46 39.09 436.04 52.71 434.59 60.88 C 430.95 81.51 422.99 98.37 420.97 104.19 C 394.33 78.43 360.13 155.31 305.28 91.69 C 305.28 91.69 315.77 51.27 323 28.22 C 324.38 23.81 332.66 21.9 343.53 22 z M 303.41 101.94 C 358.9 162.66 397.64 86.78 417.97 113.12 C 411.01 135.99 369.05 274.45 313.12 249.72 C 266.8 229.53 293.63 126.57 303.41 101.94 z\" style=\"fill:#000000\" /></g></svg>";
const monoArtwork = "<svg x=\"0\" y=\"0\" width=\"24\" height=\"24\" viewBox=\"-2.15 -2.56 248.99 402.88\" preserveAspectRatio=\"xMidYMid meet\" fill=\"currentColor\"><defs /><g transform=\"translate(-203.391,-9.3299)\" ><path d=\"M 298.56 93.73 L 279.9 192.25 L 301.91 264.28 L 352.3 247.48 L 382.9 214.64 L 423.2 113.88 L 411.26 102.31 L 343.71 124.33 L 298.56 93.73 z\" style=\"fill:currentColor;fill-opacity:0.45\" /><path d=\"M 341.25 12.81 C 330.23 12.79 321.75 14.59 318.25 18.47 C 312.69 24.62 299.9 70.52 283.94 140.66 C 272.42 191.13 280.41 220.56 288.28 236.31 C 298.34 256.45 306.19 268.56 290.28 308.75 C 278.76 337.86 267.01 343.43 256.09 344.81 C 229.79 338.49 209.94 338.26 207.34 345.38 C 203.8 355.11 233.81 374.84 274.34 389.44 C 314.88 404.04 350.67 408.01 354.22 398.28 C 356.82 391.14 341.32 378.62 316.91 366.69 C 306.19 355.64 296.58 347.95 305.06 313.75 C 321.67 246.84 346.99 269.84 376.84 228.25 C 402.17 192.97 408.87 165.91 423.53 124.56 C 439.07 80.75 445.89 60.47 443.88 56.47 C 430.33 29.5 374.32 12.89 341.25 12.81 z M 343.53 22 C 355.85 22.11 371.51 24.8 384.22 29.34 C 411.46 39.09 436.04 52.71 434.59 60.88 C 430.95 81.51 422.99 98.37 420.97 104.19 C 394.33 78.43 360.13 155.31 305.28 91.69 C 305.28 91.69 315.77 51.27 323 28.22 C 324.38 23.81 332.66 21.9 343.53 22 z M 303.41 101.94 C 358.9 162.66 397.64 86.78 417.97 113.12 C 411.01 135.99 369.05 274.45 313.12 249.72 C 266.8 229.53 293.63 126.57 303.41 101.94 z\" style=\"fill:currentColor;fill-opacity:1.00\" /></g></svg>";

export function WineIcon({ size = 24, width, height, variant = "mono", style, ...props }: WineIconProps) {
  const html = variant === "original" ? artwork : monoArtwork;
  return (
    <svg
      viewBox="0 0 24 24"
      width={width ?? size}
      height={height ?? size}
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      style={variant === "original" ? { color: "#992b2b", ...style } : style}
      dangerouslySetInnerHTML={{ __html: html }}
      {...safeIconProps(props)}
    />
  );
}
export default WineIcon;
