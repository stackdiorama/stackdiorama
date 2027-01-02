import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface WangsuIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Wangsu symbol redrawn by tracing the official logo artwork (Wikimedia Commons Wangsu Science and Technology logo.png, fair use; trademark of Wangsu). Symbol cropped from the lockup.
   Mono renders one currentColor with artwork segments kept apart by
   opacity or surface gaps; Original Logo uses the brand colors.
   Per-file tree-shakeable. */
const monoArtwork = "<g transform=\"translate(0.000000 72.000000) scale(0.100000 -0.100000)\"><path fill=\"currentColor\" d=\"M119 676 c-177 -56 -59 -205 251 -316 19 -6 44 -16 55 -20 11 -5 50 -19 88 -31 37 -13 67 -26 67 -30 0 -17 64 -66 128 -98 114 -57 147 -67 402 -127 109 -26 308 -32 316 -10 10 27 -1 30 -134 43 -70 7 -152 17 -182 22 -30 5 -73 12 -95 16 -22 4 -49 10 -60 15 -11 4 -40 13 -65 20 -25 7 -54 16 -65 20 -72 29 -85 36 -85 44 0 11 72 2 255 -34 64 -12 170 -26 275 -37 36 -3 76 -13 90 -23 63 -42 278 -63 342 -33 109 50 118 56 118 80 0 13 -3 22 -7 20 -106 -55 -217 -78 -283 -59 l-35 10 38 1 c55 1 117 36 117 65 0 58 -103 103 -213 94 -51 -4 -55 -3 -46 13 25 48 -14 95 -129 150 -137 66 -269 110 -442 148 -42 9 -73 15 -210 40 -172 32 -419 41 -491 17z m615 -275 l28 -19 -73 -8 c-82 -9 -119 -7 -133 7 -6 5 -16 9 -23 9 -15 0 -83 42 -83 51 -1 34 211 40 235 6 11 -15 33 -36 49 -46z m331 50 c72 -12 135 -28 141 -34 11 -10 -140 -19 -219 -12 -106 8 -121 13 -107 30 8 9 8 15 0 20 -36 23 40 21 185 -4z m151 -200 c46 -5 60 -10 62 -24 4 -21 -50 -20 -173 3 -33 6 -79 13 -102 16 -24 4 -43 10 -43 16 0 9 115 4 256 -11z m360 -18 l39 -17 -50 -7 c-72 -10 -145 -10 -145 0 0 37 94 51 156 24z\"/></g>";
const originalArtwork = "<g transform=\"translate(0.000000 72.000000) scale(0.100000 -0.100000)\"><path fill=\"#005BAC\" d=\"M119 676 c-177 -56 -59 -205 251 -316 19 -6 44 -16 55 -20 11 -5 50 -19 88 -31 37 -13 67 -26 67 -30 0 -17 64 -66 128 -98 114 -57 147 -67 402 -127 109 -26 308 -32 316 -10 10 27 -1 30 -134 43 -70 7 -152 17 -182 22 -30 5 -73 12 -95 16 -22 4 -49 10 -60 15 -11 4 -40 13 -65 20 -25 7 -54 16 -65 20 -72 29 -85 36 -85 44 0 11 72 2 255 -34 64 -12 170 -26 275 -37 36 -3 76 -13 90 -23 63 -42 278 -63 342 -33 109 50 118 56 118 80 0 13 -3 22 -7 20 -106 -55 -217 -78 -283 -59 l-35 10 38 1 c55 1 117 36 117 65 0 58 -103 103 -213 94 -51 -4 -55 -3 -46 13 25 48 -14 95 -129 150 -137 66 -269 110 -442 148 -42 9 -73 15 -210 40 -172 32 -419 41 -491 17z m615 -275 l28 -19 -73 -8 c-82 -9 -119 -7 -133 7 -6 5 -16 9 -23 9 -15 0 -83 42 -83 51 -1 34 211 40 235 6 11 -15 33 -36 49 -46z m331 50 c72 -12 135 -28 141 -34 11 -10 -140 -19 -219 -12 -106 8 -121 13 -107 30 8 9 8 15 0 20 -36 23 40 21 185 -4z m151 -200 c46 -5 60 -10 62 -24 4 -21 -50 -20 -173 3 -33 6 -79 13 -102 16 -24 4 -43 10 -43 16 0 9 115 4 256 -11z m360 -18 l39 -17 -50 -7 c-72 -10 -145 -10 -145 0 0 37 94 51 156 24z\"/></g>";

export function WangsuIcon({ size = 24, width, height, variant = "mono", style, ...props }: WangsuIconProps) {
  return (
    <svg viewBox="0 0 182 72" width={width ?? (typeof size === "number" ? size * 2.5278 : size)} height={height ?? size}
      preserveAspectRatio="xMidYMid meet" aria-hidden="true" style={style}
      dangerouslySetInnerHTML={{ __html: variant === "original" ? originalArtwork : monoArtwork }} {...safeIconProps(props)} />
  );
}

export default WangsuIcon;
