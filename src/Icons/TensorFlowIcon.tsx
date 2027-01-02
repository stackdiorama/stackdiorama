import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface TensorFlowIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* TensorFlow T cropped from the vertical lockup.
   Source: https://commons.wikimedia.org/wiki/File:TensorFlow_logo.svg
   Trademark of its owner; included for identification only, with no
   endorsement implied. Original keeps the real brand colors; Mono
   renders the mark in one currentColor with its gaps preserved. */
const originalArtwork = "<defs><clipPath id=\"stackdiorama-tensorflowicon-clip-path\"><polygon points=\"402 112.59 337.47 75.72 337.47 226.84 363.25 211.88 363.25 169.36 382.72 180.63 382.61 151.54 363.25 140.48 363.25 123.59 402.09 146.03 402 112.59\" fill=\"none\" /></clipPath><linearGradient id=\"stackdiorama-tensorflowicon-linear-gradient\" x1=\"261.18\" y1=\"151.1\" x2=\"419.65\" y2=\"151.1\" gradientUnits=\"userSpaceOnUse\"><stop offset=\"0\" stop-color=\"#ff6f00\" /><stop offset=\"1\" stop-color=\"#ffa800\" /></linearGradient><clipPath id=\"stackdiorama-tensorflowicon-clip-path-2\"><polygon points=\"267.14 112.59 331.67 75.72 331.67 226.84 305.89 211.88 305.89 123.59 267.05 146.03 267.14 112.59\" fill=\"none\" /></clipPath><linearGradient id=\"stackdiorama-tensorflowicon-linear-gradient-2\" x1=\"260.11\" y1=\"151.1\" x2=\"418.58\" y2=\"151.1\" href=\"#stackdiorama-tensorflowicon-linear-gradient\" /></defs><g clip-path=\"url(#stackdiorama-tensorflowicon-clip-path)\"><rect x=\"261.18\" y=\"75.17\" width=\"158.47\" height=\"151.86\" fill=\"url(#stackdiorama-tensorflowicon-linear-gradient)\" /></g><g clip-path=\"url(#stackdiorama-tensorflowicon-clip-path-2)\"><rect x=\"260.11\" y=\"75.17\" width=\"158.47\" height=\"151.86\" fill=\"url(#stackdiorama-tensorflowicon-linear-gradient-2)\" /></g>";
const monoArtwork = "<defs><clipPath id=\"stackdiorama-tensorflowicon-clip-path\"><polygon points=\"402 112.59 337.47 75.72 337.47 226.84 363.25 211.88 363.25 169.36 382.72 180.63 382.61 151.54 363.25 140.48 363.25 123.59 402.09 146.03 402 112.59\" fill=\"none\" /></clipPath><clipPath id=\"stackdiorama-tensorflowicon-clip-path-2\"><polygon points=\"267.14 112.59 331.67 75.72 331.67 226.84 305.89 211.88 305.89 123.59 267.05 146.03 267.14 112.59\" fill=\"none\" /></clipPath></defs><g clip-path=\"url(#stackdiorama-tensorflowicon-clip-path)\"><rect x=\"261.18\" y=\"75.17\" width=\"158.47\" height=\"151.86\" fill=\"currentColor\" /></g><g clip-path=\"url(#stackdiorama-tensorflowicon-clip-path-2)\"><rect x=\"260.11\" y=\"75.17\" width=\"158.47\" height=\"151.86\" fill=\"currentColor\" /></g>";

export function TensorFlowIcon({ size = 24, width, height, variant = "mono", ...props }: TensorFlowIconProps) {
  return (
    <svg viewBox="0 0 24 24" width={width ?? size} height={height ?? size}
      preserveAspectRatio="xMidYMid meet" aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: `<g transform="translate(-39 -10.65) scale(0.15)">${variant === "original" ? originalArtwork : monoArtwork}</g>` }}
      {...safeIconProps(props)} />
  );
}
export default TensorFlowIcon;
