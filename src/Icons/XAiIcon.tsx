import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface XAiIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* xAI mark; black on transparent in the original.
   Source: https://commons.wikimedia.org/wiki/File:XAI-Logo.svg
   Trademark of its owner; included for identification only, with no
   endorsement implied. Original keeps the real brand colors; Mono
   renders the mark in one currentColor with its gaps preserved. */
const originalArtwork = "<polygon points=\"0.12 182.71 234.14 516.92 338.15 516.92 104.13 182.71 0.12 182.71\" fill=\"#000000\" /><polygon points=\"0 516.92 104.08 516.92 156.08 442.67 104.04 368.34 0 516.92\" fill=\"#000000\" /><polygon points=\"466.04 0 361.96 0 182.1 256.86 234.15 331.18 466.04 0\" fill=\"#000000\" /><polygon points=\"380.78 516.92 466.04 516.92 466.04 37.16 380.78 158.92 380.78 516.92\" fill=\"#000000\" />";
const monoArtwork = "<polygon points=\"0.12 182.71 234.14 516.92 338.15 516.92 104.13 182.71 0.12 182.71\" fill=\"currentColor\" /><polygon points=\"0 516.92 104.08 516.92 156.08 442.67 104.04 368.34 0 516.92\" fill=\"currentColor\" /><polygon points=\"466.04 0 361.96 0 182.1 256.86 234.15 331.18 466.04 0\" fill=\"currentColor\" /><polygon points=\"380.78 516.92 466.04 516.92 466.04 37.16 380.78 158.92 380.78 516.92\" fill=\"currentColor\" />";

export function XAiIcon({ size = 24, width, height, variant = "mono", ...props }: XAiIconProps) {
  return (
    <svg viewBox="0 0 466.04 516.93" width={width ?? size} height={height ?? size}
      preserveAspectRatio="xMidYMid meet" aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: variant === "original" ? originalArtwork : monoArtwork }}
      {...safeIconProps(props)} />
  );
}
export const XAIIcon = XAiIcon;
export type XAIIconProps = XAiIconProps;
export default XAiIcon;
