import { useId } from "react";
import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface BallerinaIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Official Ballerina logo artwork via Devicon 2.18 (MIT); trademark belongs to its owner. Original keeps the real brand colours; mono is currentColor
   with near-white glyph shapes knocked out so they stay readable. */
const originalArtwork = "<g transform=\"translate(0.936 1.000) scale(0.17188)\"><path fill=\"#46C0BC\" d=\"M29 35.9255V0H59.0817V47.4297L29 35.9255ZM29 62.9204L49.5892 55.0465L29 47.1725V62.9204ZM29 74.1674V128H44.4579L59.0817 80.0637V62.6632L29 74.1674ZM99.5874 35.9255V0H69.5057V47.4297L99.5874 35.9255ZM99.5874 47.1725L78.9982 55.0465L99.5874 62.9204V47.1725ZM69.5057 62.6632V80.0637L84.1295 128H99.5874V74.1674L69.5057 62.6632Z\" /></g>";
const monoArtwork = "<g transform=\"translate(0.936 1.000) scale(0.17188)\"><path fill=\"currentColor\" d=\"M29 35.9255V0H59.0817V47.4297L29 35.9255ZM29 62.9204L49.5892 55.0465L29 47.1725V62.9204ZM29 74.1674V128H44.4579L59.0817 80.0637V62.6632L29 74.1674ZM99.5874 35.9255V0H69.5057V47.4297L99.5874 35.9255ZM99.5874 47.1725L78.9982 55.0465L99.5874 62.9204V47.1725ZM69.5057 62.6632V80.0637L84.1295 128H99.5874V74.1674L69.5057 62.6632Z\" fill-opacity=\"0.56\" /></g>";

export function BallerinaIcon({ size = 24, width, height, variant = "mono", ...props }: BallerinaIconProps) {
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
export default BallerinaIcon;
