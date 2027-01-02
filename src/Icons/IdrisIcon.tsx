import { useId } from "react";
import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface IdrisIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Official Idris logo artwork via Devicon 2.18 (MIT); trademark belongs to its owner. Original keeps the real brand colours; mono is currentColor
   with near-white glyph shapes knocked out so they stay readable. */
const originalArtwork = "<g transform=\"translate(0.979 1.000) scale(0.17188)\"><path fill=\"#8a0819\" d=\"M52.047 0c160.34 56.686-35.257 58.058 6.717 123.887L83.947 128C14.271 76.8 238.41 50.286 52.047 0m1.314 18.947c-3.505-.06-7.295.024-11.386.252 30.22 5.03 37.774 9.144 48.687 23.772-2.204-16-12.762-23.599-37.3-24.024m-39.93 12.139c29.382 3.2 47.851 7.772 58.764 28.344 2.518-26.515-24.345-29.26-58.763-28.344M0 47.543c19.308 3.2 41.973 5.943 50.367 26.057C53.725 48.457 31.9 47.086 0 47.543\" /></g>";
const monoArtwork = "<g transform=\"translate(0.979 1.000) scale(0.17188)\"><path fill=\"currentColor\" d=\"M52.047 0c160.34 56.686-35.257 58.058 6.717 123.887L83.947 128C14.271 76.8 238.41 50.286 52.047 0m1.314 18.947c-3.505-.06-7.295.024-11.386.252 30.22 5.03 37.774 9.144 48.687 23.772-2.204-16-12.762-23.599-37.3-24.024m-39.93 12.139c29.382 3.2 47.851 7.772 58.764 28.344 2.518-26.515-24.345-29.26-58.763-28.344M0 47.543c19.308 3.2 41.973 5.943 50.367 26.057C53.725 48.457 31.9 47.086 0 47.543\" fill-opacity=\"0.96\" /></g>";

export function IdrisIcon({ size = 24, width, height, variant = "mono", ...props }: IdrisIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const artwork = (variant === "original" ? originalArtwork : monoArtwork)
    .replace(/id="([^"]+)"/g, `id="${uid}-$1"`)
    .replace(/url\(#([^)]+)\)/g, `url(#${uid}-$1)`);
  return (
    <svg viewBox="0 0 24 24" width={width ?? size} height={height ?? size}
      preserveAspectRatio="xMidYMid meet" aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: artwork }} {...safeIconProps(props)} />
  );
}
export default IdrisIcon;
