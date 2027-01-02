import { useId } from "react";
import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface EchoIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Official Echo emblem from echo.labstack.com logo SVG; trademark belongs to its owner. Original keeps the real brand colours; mono is currentColor
   with near-white glyph shapes knocked out so they stay readable. */
const originalArtwork = "<g transform=\"translate(2.754 0.827) scale(0.61592)\"><g transform=\"translate(-16,-15.7)\"><polygon points=\"16,16 30,24 30,40 16,32\" fill=\"#00AFD1\" /><polygon points=\"32,24 46,32 46,48 32,40\" fill=\"#4AE1FF\" /><polygon points=\"18,34 32,42 32,52 18,44\" fill=\"#00AFD1\" opacity=\"0.55\" /></g></g>";
const monoArtwork = "<g transform=\"translate(2.754 0.827) scale(0.61592)\"><g transform=\"translate(-16,-15.7)\"><polygon points=\"16,16 30,24 30,40 16,32\" fill=\"currentColor\" fill-opacity=\"0.64\" /><polygon points=\"32,24 46,32 46,48 32,40\" fill=\"currentColor\" fill-opacity=\"0.47\" /><polygon points=\"18,34 32,42 32,52 18,44\" fill=\"currentColor\" opacity=\"0.55\" fill-opacity=\"0.64\" /></g></g>";

export function EchoIcon({ size = 24, width, height, variant = "mono", ...props }: EchoIconProps) {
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
export default EchoIcon;
