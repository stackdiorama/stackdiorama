import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface DifyIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Dify glyph in brand blue from the official favicon; verified on dify.ai.
   Source: https://dify.ai/favicon.svg
   Trademark of its owner; included for identification only, with no
   endorsement implied. Original keeps the real brand colors; Mono
   renders the mark in one currentColor with its gaps preserved. */
const originalArtwork = "<defs><clipPath id=\"stackdiorama-difyicon-a\"><path fill=\"#fff\" d=\"M0 0h64v64H0z\" /></clipPath><clipPath id=\"stackdiorama-difyicon-b\"><path fill=\"#fff\" d=\"M12 15.535h38v32.933H12z\" /></clipPath></defs><g clip-path=\"url(#stackdiorama-difyicon-a)\"><g fill=\"#03F\" clip-path=\"url(#stackdiorama-difyicon-b)\"><path d=\"M23.146 22.63c2.59 0 3.546-1.588 3.546-3.547s-.956-3.548-3.546-3.548-3.546 1.587-3.546 3.546c0 1.96.958 3.547 3.546 3.547v.001Z\" /><path d=\"M35.56 23.389v2.28h-5.827v5.068h5.827v12.667h-9.627V25.668H13.267v5.067h7.094v12.667H12v5.068h38v-5.068h-8.867V30.735H50v-5.067h-8.867V20.6H50v-5.066h-6.587c-4.33 0-7.853 3.523-7.853 7.854Z\" /></g></g>";
const monoArtwork = "<defs><clipPath id=\"stackdiorama-difyicon-a\"><path fill=\"#fff\" d=\"M0 0h64v64H0z\" /></clipPath><clipPath id=\"stackdiorama-difyicon-b\"><path fill=\"#fff\" d=\"M12 15.535h38v32.933H12z\" /></clipPath></defs><g clip-path=\"url(#stackdiorama-difyicon-a)\"><g fill=\"#03F\" clip-path=\"url(#stackdiorama-difyicon-b)\"><path d=\"M23.146 22.63c2.59 0 3.546-1.588 3.546-3.547s-.956-3.548-3.546-3.548-3.546 1.587-3.546 3.546c0 1.96.958 3.547 3.546 3.547v.001Z\" fill=\"currentColor\" /><path d=\"M35.56 23.389v2.28h-5.827v5.068h5.827v12.667h-9.627V25.668H13.267v5.067h7.094v12.667H12v5.068h38v-5.068h-8.867V30.735H50v-5.067h-8.867V20.6H50v-5.066h-6.587c-4.33 0-7.853 3.523-7.853 7.854Z\" fill=\"currentColor\" /></g></g>";

export function DifyIcon({ size = 24, width, height, variant = "mono", ...props }: DifyIconProps) {
  return (
    <svg viewBox="0 0 64 64" width={width ?? size} height={height ?? size}
      preserveAspectRatio="xMidYMid meet" aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: variant === "original" ? originalArtwork : monoArtwork }}
      {...safeIconProps(props)} />
  );
}
export default DifyIcon;
