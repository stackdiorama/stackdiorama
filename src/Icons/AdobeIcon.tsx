import { useId } from "react";
import type { IconProps } from "./types";
import { safeIconProps } from "./SafeIconProps";

export interface AdobeIconProps extends IconProps {
  variant?: "mono" | "original";
}

/* Adobe A mark via Wikimedia Commons Adobe Systems logo; trademark belongs to Adobe. Original keeps the real brand colours; mono is currentColor
   with near-white glyph shapes knocked out so they stay readable. */
const originalArtwork = "<g transform=\"translate(1.000 2.267) scale(0.10604)\"><polygon transform=\"translate(-43.073,-7.771)\" points=\"250.54 191.38 173.84 7.771 250.54 7.771\" fill=\"#ff0000\" /><polygon transform=\"translate(-43.073,-7.771)\" points=\"43.073 191.38 119.81 7.771 43.073 7.771\" fill=\"#ff0000\" /><polygon transform=\"translate(-43.073,-7.771)\" points=\"163.68 191.37 149.07 154.44 113.29 154.44 146.84 75.427 195.7 191.37\" fill=\"#ff0000\" /></g>";
const monoArtwork = "<g transform=\"translate(1.000 2.267) scale(0.10604)\"><polygon transform=\"translate(-43.073,-7.771)\" points=\"250.54 191.38 173.84 7.771 250.54 7.771\" fill=\"currentColor\" fill-opacity=\"0.91\" /><polygon transform=\"translate(-43.073,-7.771)\" points=\"43.073 191.38 119.81 7.771 43.073 7.771\" fill=\"currentColor\" fill-opacity=\"0.91\" /><polygon transform=\"translate(-43.073,-7.771)\" points=\"163.68 191.37 149.07 154.44 113.29 154.44 146.84 75.427 195.7 191.37\" fill=\"currentColor\" fill-opacity=\"0.91\" /></g>";

export function AdobeIcon({ size = 24, width, height, variant = "mono", ...props }: AdobeIconProps) {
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
export default AdobeIcon;
