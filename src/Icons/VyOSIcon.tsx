import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface VyOSIconProps extends IconProps {
  variant?: "mono" | "original";
}

export const VyOSIconAliases: readonly string[] = ["vyos", "vyatta"];

/* VyOS official artwork: https://commons.wikimedia.org/wiki/File:VyOS_logo.svg
   License/trademark: Public domain file; VyOS trademark of its owner. Tight viewBox -0.96 -0.96 65.92 65.92; wide aspect kept.
   Original keeps real brand colors; mono is currentColor with surface knockouts. */
const artwork = "<svg x=\"0\" y=\"0\" width=\"24\" height=\"24\" viewBox=\"-0.96 -0.96 65.92 65.92\" preserveAspectRatio=\"xMidYMid meet\"><path d=\"M46.72 7.68 H56.32 V39.68 H64 V0 H46.72 V7.68 Z\" fill=\"url(#vyosicon-paint0_linear_23362_31131)\"/><path d=\"M39.68 0 H0 V17.28 H7.68 V7.68 H39.68 V0 Z\" fill=\"url(#vyosicon-paint1_linear_23362_31131)\"/><path d=\"M7.68 24.32 H0 V64 H17.28 V56.32 H7.68 V24.32 Z\" fill=\"url(#vyosicon-paint2_linear_23362_31131)\"/><path d=\"M24.32 56.32 V64 H64 V46.72 H56.32 V56.32 H24.32 Z\" fill=\"url(#vyosicon-paint3_linear_23362_31131)\"/><path d=\"M14.08 14.08 H21.76 L35.84 49.92 H28.16 L14.08 14.08 Z\" fill=\"url(#vyosicon-paint4_linear_23362_31131)\"/><path d=\"M49.92 14.08 H42.24 L28.16 49.92 H35.84 L49.92 14.08 Z\" fill=\"url(#vyosicon-paint5_linear_23362_31131)\"/><defs><linearGradient id=\"vyosicon-paint0_linear_23362_31131\" x1=\"0\" y1=\"0\" x2=\"64\" y2=\"64\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#FFBF12\"/><stop offset=\"1\" stop-color=\"#FF9000\"/></linearGradient><linearGradient id=\"vyosicon-paint1_linear_23362_31131\" x1=\"0\" y1=\"0\" x2=\"64\" y2=\"64\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#FFBF12\"/><stop offset=\"1\" stop-color=\"#FF9000\"/></linearGradient><linearGradient id=\"vyosicon-paint2_linear_23362_31131\" x1=\"0\" y1=\"0\" x2=\"64\" y2=\"64\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#FFBF12\"/><stop offset=\"1\" stop-color=\"#FF9000\"/></linearGradient><linearGradient id=\"vyosicon-paint3_linear_23362_31131\" x1=\"0\" y1=\"0\" x2=\"64\" y2=\"64\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#FFBF12\"/><stop offset=\"1\" stop-color=\"#FF9000\"/></linearGradient><linearGradient id=\"vyosicon-paint4_linear_23362_31131\" x1=\"0\" y1=\"0\" x2=\"64\" y2=\"64\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#FFBF12\"/><stop offset=\"1\" stop-color=\"#FF9000\"/></linearGradient><linearGradient id=\"vyosicon-paint5_linear_23362_31131\" x1=\"0\" y1=\"0\" x2=\"64\" y2=\"64\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#FFBF12\"/><stop offset=\"1\" stop-color=\"#FF9000\"/></linearGradient></defs></svg>";
const monoArtwork = "<svg x=\"0\" y=\"0\" width=\"24\" height=\"24\" viewBox=\"-0.96 -0.96 65.92 65.92\" preserveAspectRatio=\"xMidYMid meet\" fill=\"currentColor\"><path d=\"M46.72 7.68 H56.32 V39.68 H64 V0 H46.72 V7.68 Z\" fill=\"url(#vyosicon-paint0_linear_23362_31131)\"/><path d=\"M39.68 0 H0 V17.28 H7.68 V7.68 H39.68 V0 Z\" fill=\"url(#vyosicon-paint1_linear_23362_31131)\"/><path d=\"M7.68 24.32 H0 V64 H17.28 V56.32 H7.68 V24.32 Z\" fill=\"url(#vyosicon-paint2_linear_23362_31131)\"/><path d=\"M24.32 56.32 V64 H64 V46.72 H56.32 V56.32 H24.32 Z\" fill=\"url(#vyosicon-paint3_linear_23362_31131)\"/><path d=\"M14.08 14.08 H21.76 L35.84 49.92 H28.16 L14.08 14.08 Z\" fill=\"url(#vyosicon-paint4_linear_23362_31131)\"/><path d=\"M49.92 14.08 H42.24 L28.16 49.92 H35.84 L49.92 14.08 Z\" fill=\"url(#vyosicon-paint5_linear_23362_31131)\"/><defs><linearGradient id=\"vyosicon-paint0_linear_23362_31131\" x1=\"0\" y1=\"0\" x2=\"64\" y2=\"64\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"currentColor\" stop-opacity=\"0.45\"/><stop offset=\"1\" stop-color=\"currentColor\" stop-opacity=\"1.00\"/></linearGradient><linearGradient id=\"vyosicon-paint1_linear_23362_31131\" x1=\"0\" y1=\"0\" x2=\"64\" y2=\"64\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"currentColor\" stop-opacity=\"0.45\"/><stop offset=\"1\" stop-color=\"currentColor\" stop-opacity=\"1.00\"/></linearGradient><linearGradient id=\"vyosicon-paint2_linear_23362_31131\" x1=\"0\" y1=\"0\" x2=\"64\" y2=\"64\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"currentColor\" stop-opacity=\"0.45\"/><stop offset=\"1\" stop-color=\"currentColor\" stop-opacity=\"1.00\"/></linearGradient><linearGradient id=\"vyosicon-paint3_linear_23362_31131\" x1=\"0\" y1=\"0\" x2=\"64\" y2=\"64\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"currentColor\" stop-opacity=\"0.45\"/><stop offset=\"1\" stop-color=\"currentColor\" stop-opacity=\"1.00\"/></linearGradient><linearGradient id=\"vyosicon-paint4_linear_23362_31131\" x1=\"0\" y1=\"0\" x2=\"64\" y2=\"64\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"currentColor\" stop-opacity=\"0.45\"/><stop offset=\"1\" stop-color=\"currentColor\" stop-opacity=\"1.00\"/></linearGradient><linearGradient id=\"vyosicon-paint5_linear_23362_31131\" x1=\"0\" y1=\"0\" x2=\"64\" y2=\"64\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"currentColor\" stop-opacity=\"0.45\"/><stop offset=\"1\" stop-color=\"currentColor\" stop-opacity=\"1.00\"/></linearGradient></defs></svg>";

export function VyOSIcon({ size = 24, width, height, variant = "mono", style, ...props }: VyOSIconProps) {
  const html = variant === "original" ? artwork : monoArtwork;
  return (
    <svg
      viewBox="0 0 24 24"
      width={width ?? size}
      height={height ?? size}
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      style={variant === "original" ? { color: "#FFBF12", ...style } : style}
      dangerouslySetInnerHTML={{ __html: html }}
      {...safeIconProps(props)}
    />
  );
}
export default VyOSIcon;
