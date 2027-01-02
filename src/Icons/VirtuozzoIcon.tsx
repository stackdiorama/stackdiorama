import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface VirtuozzoIconProps extends IconProps {
  variant?: "mono" | "original";
}

export const VirtuozzoIconAliases: readonly string[] = ["virtuozzo"];

/* Virtuozzo official artwork: https://commons.wikimedia.org/wiki/File:Virtuozzo_logo.svg
   License/trademark: Public domain file; Virtuozzo trademark of its owner. Tight viewBox -9 -9 618 126; wide aspect kept.
   Original keeps real brand colors; mono is currentColor with surface knockouts. */
const artwork = "<svg x=\"0\" y=\"0\" width=\"24\" height=\"24\" viewBox=\"-9 -9 618 126\" preserveAspectRatio=\"xMidYMid meet\"><path d=\"M156.45 40.42 H155.8 L154.46 29.22 H143.76 V104.79 H157.79 V56.8 C161.13 47.59 168 42.51 177.65 41.42 V28.97 C167.6 28.57 160.28 33.7 156.45 40.42 Z\" fill=\"black\"/><path d=\"M91.44 0.05 L54.8 83.83 L54.16 85.82 H53.56 L52.91 83.83 L16.03 0.05 H0 L47.34 104.79 H60.38 L107.47 0.05 H91.44 Z\" fill=\"black\"/><path d=\"M297.26 73.92 C297.26 94.28 286.46 107.97 265.7 107.97 C244.95 107.97 234.04 94.28 234.15 73.92 V28.97 H248.58 V72.58 C248.58 88.46 256.3 94.68 265.7 94.68 C275.11 94.68 282.58 88.46 282.83 72.58 V28.97 H297.26 V73.92 Z\" fill=\"black\"/><path d=\"M120.86 28.97 H106.17 V104.79 H120.86 V28.97 Z\" fill=\"black\"/><path d=\"M187.56 77.06 C187.56 94.93 196.12 105.53 214.04 105.53 H218.02 V93.09 C205.23 92.84 201.75 86.87 201.75 72.33 V41.17 H220.26 V28.97 H201.75 V0 H187.56 V77.06 Z\" fill=\"black\"/><path d=\"M451.27 28.92 H403.43 V40.87 H430.06 L401.59 104.74 H453.51 V92.79 H422.44 L451.27 28.92 Z\" fill=\"black\"/><path d=\"M511.15 28.92 H463.31 V40.87 H489.94 L461.47 104.74 H513.54 V92.79 H482.48 L511.15 28.92 Z\" fill=\"black\"/><path d=\"M352.86 25.94 C329.76 25.94 312.24 43.81 312.24 66.95 C312.24 90.05 329.76 107.97 352.86 107.97 C375.96 107.97 393.48 90.1 393.48 66.95 C393.48 43.86 375.96 25.94 352.86 25.94 ZM352.86 94.68 C338.08 94.68 327.28 82.14 327.28 66.95 C327.28 51.82 338.08 39.23 352.86 39.23 C367.64 39.23 378.45 51.77 378.45 66.95 C378.45 82.14 367.64 94.68 352.86 94.68 Z\" fill=\"black\"/><path d=\"M559.38 25.93 C536.29 25.93 518.77 43.81 518.77 66.95 C518.77 90.05 536.29 107.97 559.38 107.97 C582.48 107.97 600 90.1 600 66.95 C600 43.86 582.48 25.93 559.38 25.93 ZM559.38 94.68 C544.6 94.68 533.8 82.14 533.8 66.95 C533.8 51.82 544.6 39.23 559.38 39.23 C574.17 39.23 584.97 51.77 584.97 66.95 C584.97 82.14 574.17 94.68 559.38 94.68 Z\" fill=\"black\"/></svg>";
const monoArtwork = "<svg x=\"0\" y=\"0\" width=\"24\" height=\"24\" viewBox=\"-9 -9 618 126\" preserveAspectRatio=\"xMidYMid meet\" fill=\"currentColor\"><path d=\"M156.45 40.42 H155.8 L154.46 29.22 H143.76 V104.79 H157.79 V56.8 C161.13 47.59 168 42.51 177.65 41.42 V28.97 C167.6 28.57 160.28 33.7 156.45 40.42 Z\" fill=\"currentColor\"/><path d=\"M91.44 0.05 L54.8 83.83 L54.16 85.82 H53.56 L52.91 83.83 L16.03 0.05 H0 L47.34 104.79 H60.38 L107.47 0.05 H91.44 Z\" fill=\"currentColor\"/><path d=\"M297.26 73.92 C297.26 94.28 286.46 107.97 265.7 107.97 C244.95 107.97 234.04 94.28 234.15 73.92 V28.97 H248.58 V72.58 C248.58 88.46 256.3 94.68 265.7 94.68 C275.11 94.68 282.58 88.46 282.83 72.58 V28.97 H297.26 V73.92 Z\" fill=\"currentColor\"/><path d=\"M120.86 28.97 H106.17 V104.79 H120.86 V28.97 Z\" fill=\"currentColor\"/><path d=\"M187.56 77.06 C187.56 94.93 196.12 105.53 214.04 105.53 H218.02 V93.09 C205.23 92.84 201.75 86.87 201.75 72.33 V41.17 H220.26 V28.97 H201.75 V0 H187.56 V77.06 Z\" fill=\"currentColor\"/><path d=\"M451.27 28.92 H403.43 V40.87 H430.06 L401.59 104.74 H453.51 V92.79 H422.44 L451.27 28.92 Z\" fill=\"currentColor\"/><path d=\"M511.15 28.92 H463.31 V40.87 H489.94 L461.47 104.74 H513.54 V92.79 H482.48 L511.15 28.92 Z\" fill=\"currentColor\"/><path d=\"M352.86 25.94 C329.76 25.94 312.24 43.81 312.24 66.95 C312.24 90.05 329.76 107.97 352.86 107.97 C375.96 107.97 393.48 90.1 393.48 66.95 C393.48 43.86 375.96 25.94 352.86 25.94 ZM352.86 94.68 C338.08 94.68 327.28 82.14 327.28 66.95 C327.28 51.82 338.08 39.23 352.86 39.23 C367.64 39.23 378.45 51.77 378.45 66.95 C378.45 82.14 367.64 94.68 352.86 94.68 Z\" fill=\"currentColor\"/><path d=\"M559.38 25.93 C536.29 25.93 518.77 43.81 518.77 66.95 C518.77 90.05 536.29 107.97 559.38 107.97 C582.48 107.97 600 90.1 600 66.95 C600 43.86 582.48 25.93 559.38 25.93 ZM559.38 94.68 C544.6 94.68 533.8 82.14 533.8 66.95 C533.8 51.82 544.6 39.23 559.38 39.23 C574.17 39.23 584.97 51.77 584.97 66.95 C584.97 82.14 574.17 94.68 559.38 94.68 Z\" fill=\"currentColor\"/></svg>";

export function VirtuozzoIcon({ size = 24, width, height, variant = "mono", style, ...props }: VirtuozzoIconProps) {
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
export default VirtuozzoIcon;
