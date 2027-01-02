import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface LumaIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Luma cube from the official brand asset.
   Source: https://lumalabs.ai/images/brand/luma-ai/logo-black.svg
   Trademark of its owner; included for identification only, with no
   endorsement implied. Original keeps the real brand colors; Mono
   renders the mark in one currentColor with its gaps preserved. */
const originalArtwork = "<defs><clipPath id=\"stackdiorama-lumaicon-clip0_1_13\"><rect width=\"24\" height=\"28\" fill=\"black\" transform=\"translate(4 2)\" /></clipPath></defs><g clip-path=\"url(#stackdiorama-lumaicon-clip0_1_13)\"><path d=\"M4.10649 9.03372L16 2.06872V29.9333L4.10649 22.9668V9.03372Z\" fill=\"black\" fill-opacity=\"0.3\" /><path d=\"M16 29.933L4.10649 22.9665L16 16L27.8935 22.9665L16 29.933Z\" fill=\"black\" fill-opacity=\"0.3\" /><path d=\"M16 29.933L4.10649 22.9665L16 16L27.8935 22.9665L16 29.933Z\" fill=\"black\" fill-opacity=\"0.3\" /><path d=\"M4.10649 9.03372L16 2.06872V29.9333L4.10649 22.9668V9.03372Z\" fill=\"black\" fill-opacity=\"0.3\" /><path d=\"M16 29.933L4.10649 22.9665L16 16L27.8935 22.9665L16 29.933Z\" fill=\"black\" fill-opacity=\"0.3\" /><path d=\"M4.10649 9.03372L16 2.06872V29.9333L4.10649 22.9668V9.03372Z\" fill=\"black\" fill-opacity=\"0.3\" /></g>";
const monoArtwork = "<defs><clipPath id=\"stackdiorama-lumaicon-clip0_1_13\"><rect width=\"24\" height=\"28\" fill=\"black\" transform=\"translate(4 2)\" /></clipPath></defs><g clip-path=\"url(#stackdiorama-lumaicon-clip0_1_13)\"><path d=\"M4.10649 9.03372L16 2.06872V29.9333L4.10649 22.9668V9.03372Z\" fill=\"currentColor\" fill-opacity=\"0.3\" /><path d=\"M16 29.933L4.10649 22.9665L16 16L27.8935 22.9665L16 29.933Z\" fill=\"currentColor\" fill-opacity=\"0.3\" /><path d=\"M16 29.933L4.10649 22.9665L16 16L27.8935 22.9665L16 29.933Z\" fill=\"currentColor\" fill-opacity=\"0.3\" /><path d=\"M4.10649 9.03372L16 2.06872V29.9333L4.10649 22.9668V9.03372Z\" fill=\"currentColor\" fill-opacity=\"0.3\" /><path d=\"M16 29.933L4.10649 22.9665L16 16L27.8935 22.9665L16 29.933Z\" fill=\"currentColor\" fill-opacity=\"0.3\" /><path d=\"M4.10649 9.03372L16 2.06872V29.9333L4.10649 22.9668V9.03372Z\" fill=\"currentColor\" fill-opacity=\"0.3\" /></g>";

export function LumaIcon({ size = 24, width, height, variant = "mono", ...props }: LumaIconProps) {
  return (
    <svg viewBox="0 0 32 32" width={width ?? size} height={height ?? size}
      preserveAspectRatio="xMidYMid meet" aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: variant === "original" ? originalArtwork : monoArtwork }}
      {...safeIconProps(props)} />
  );
}
export default LumaIcon;
