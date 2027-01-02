import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface FlatcarIconProps extends IconProps {
  variant?: "mono" | "original";
}

export const FlatcarIconAliases: readonly string[] = ["flatcar", "flatcar container linux"];

/* Flatcar Container Linux official artwork: https://www.flatcar.org/media/brand-logo.svg
   License/trademark: Flatcar trademark of its owner. Tight viewBox -2.05 -2.05 140.64 88.1; wide aspect kept.
   Original keeps real brand colors; mono is currentColor with surface knockouts. */
const artwork = "<svg x=\"0\" y=\"0\" width=\"24\" height=\"24\" viewBox=\"-2.05 -2.05 140.64 88.1\" preserveAspectRatio=\"xMidYMid meet\"><path d=\"M78.22 12.11 H74.21 V16.11 H78.22 V12.11 Z\" fill=\"#09BAC8\"/><path d=\"M68.26 46.18 H60.23 V50.18 H68.26 V46.18 Z\" fill=\"#09BAC8\"/><path d=\"M104.41 46.18 H96.37 V50.18 H104.41 V46.18 Z\" fill=\"#09BAC8\"/><path d=\"M132.5 72.15 V48.1 H128.5 V72.15 H124.5 V32.07 H116.44 V0 H20.09 V32.07 H12.04 V72.15 H8.04 V48.1 H4 V72.15 H0 V80.01 H8.03 V84 H20.08 V80.01 H24.08 V84 H36.12 V80.01 H100.37 V84 H112.42 V80.01 H116.42 V84 H128.46 V80.01 H136.5 V72.15 H132.5 ZM90.27 4.09 H110.34 V12.11 H104.4 V28.15 H96.37 V12.11 H90.27 V4.09 H90.27 ZM26.02 20.13 V4.09 H42.09 V10.02 H34.06 V14.01 H42.09 V20.12 H34.06 V28.14 H26.02 V20.13 ZM44.18 46.18 V50.17 H32.12 V58.19 H44.17 V70.21 H20.08 V38.16 H44.17 L44.18 46.18 ZM46.11 28.15 V4.09 H54.14 V20.13 H62.17 V28.15 H46.09 H46.11 V28.15 ZM80.31 46.18 V70.23 H68.26 V58.2 H60.23 V70.23 H48.18 V42.17 H52.18 V38.18 H76.27 V42.17 H80.27 L80.31 46.18 ZM78.22 28.15 V20.13 H74.22 V28.15 H66.18 V8.1 H70.18 V4.11 H82.23 V8.1 H86.22 V28.15 H78.22 ZM116.44 46.18 V58.2 H112.45 V62.19 H116.44 V70.21 H104.4 V62.21 H100.4 V58.22 H96.4 V70.24 H84.34 V38.16 H116.44 V46.18 Z\" fill=\"#09BAC8\"/></svg>";
const monoArtwork = "<svg x=\"0\" y=\"0\" width=\"24\" height=\"24\" viewBox=\"-2.05 -2.05 140.64 88.1\" preserveAspectRatio=\"xMidYMid meet\" fill=\"currentColor\"><path d=\"M78.22 12.11 H74.21 V16.11 H78.22 V12.11 Z\" fill=\"currentColor\"/><path d=\"M68.26 46.18 H60.23 V50.18 H68.26 V46.18 Z\" fill=\"currentColor\"/><path d=\"M104.41 46.18 H96.37 V50.18 H104.41 V46.18 Z\" fill=\"currentColor\"/><path d=\"M132.5 72.15 V48.1 H128.5 V72.15 H124.5 V32.07 H116.44 V0 H20.09 V32.07 H12.04 V72.15 H8.04 V48.1 H4 V72.15 H0 V80.01 H8.03 V84 H20.08 V80.01 H24.08 V84 H36.12 V80.01 H100.37 V84 H112.42 V80.01 H116.42 V84 H128.46 V80.01 H136.5 V72.15 H132.5 ZM90.27 4.09 H110.34 V12.11 H104.4 V28.15 H96.37 V12.11 H90.27 V4.09 H90.27 ZM26.02 20.13 V4.09 H42.09 V10.02 H34.06 V14.01 H42.09 V20.12 H34.06 V28.14 H26.02 V20.13 ZM44.18 46.18 V50.17 H32.12 V58.19 H44.17 V70.21 H20.08 V38.16 H44.17 L44.18 46.18 ZM46.11 28.15 V4.09 H54.14 V20.13 H62.17 V28.15 H46.09 H46.11 V28.15 ZM80.31 46.18 V70.23 H68.26 V58.2 H60.23 V70.23 H48.18 V42.17 H52.18 V38.18 H76.27 V42.17 H80.27 L80.31 46.18 ZM78.22 28.15 V20.13 H74.22 V28.15 H66.18 V8.1 H70.18 V4.11 H82.23 V8.1 H86.22 V28.15 H78.22 ZM116.44 46.18 V58.2 H112.45 V62.19 H116.44 V70.21 H104.4 V62.21 H100.4 V58.22 H96.4 V70.24 H84.34 V38.16 H116.44 V46.18 Z\" fill=\"currentColor\"/></svg>";

export function FlatcarIcon({ size = 24, width, height, variant = "mono", style, ...props }: FlatcarIconProps) {
  const html = variant === "original" ? artwork : monoArtwork;
  return (
    <svg
      viewBox="0 0 24 24"
      width={width ?? size}
      height={height ?? size}
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      style={variant === "original" ? { color: "#09BAC8", ...style } : style}
      dangerouslySetInnerHTML={{ __html: html }}
      {...safeIconProps(props)}
    />
  );
}
export default FlatcarIcon;
